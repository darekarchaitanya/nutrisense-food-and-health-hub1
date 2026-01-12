import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Workaround: Set the Gemini API key manually if not loaded by dotenv
if (!process.env.GEMINI_API_KEY) {
  process.env.GEMINI_API_KEY = "AIzaSyAXMpYm7A6eYV5v-M7jVhjLcjIjg0W3Y7U";
}

// Debug environment loading
console.log('Environment variables loaded:');
console.log('GEMINI_API_KEY:', process.env.GEMINI_API_KEY ? 'EXISTS' : 'NOT FOUND');
console.log('NUTRITIONIX_API_KEY:', process.env.NUTRITIONIX_API_KEY ? 'EXISTS' : 'NOT FOUND');
console.log('NUTRITIONIX_APP_ID:', process.env.NUTRITIONIX_APP_ID ? 'EXISTS' : 'NOT FOUND');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  const server = await registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // ALWAYS serve the app on the port specified in the environment variable PORT
  // Other ports are firewalled. Default to 5000 if not specified.
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = parseInt(process.env.PORT || '5000', 10);
  
  // Try different configurations for better compatibility
  const startServer = () => {
    try {
      // Try with explicit host binding first
      server.listen(port, "0.0.0.0", () => {
        log(`serving on 0.0.0.0:${port}`);
      });
    } catch (error) {
      console.log("Failed to bind to 0.0.0.0, trying localhost...");
      try {
        server.listen(port, "localhost", () => {
          log(`serving on localhost:${port}`);
        });
      } catch (error2) {
        console.log("Failed to bind to localhost, trying without host...");
        try {
          server.listen(port, () => {
            log(`serving on port ${port}`);
          });
        } catch (error3) {
          console.error("Failed to start server on any host:", error3);
          console.log("Trying alternative port...");
          const altPort = port + 1;
          server.listen(altPort, () => {
            log(`serving on port ${altPort}`);
          });
        }
      }
    }
  };
  
  startServer();
})();
