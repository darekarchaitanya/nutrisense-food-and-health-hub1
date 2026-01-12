# Troubleshooting Common Issues

## Server Won't Start (ENOTSUP Error)

If you see this error:
```
Error: listen ENOTSUP: operation not supported on socket 127.0.0.1:5000
```

### Solution 1: Try Different Port
```bash
# Stop the current process (Ctrl+C)
# Then run with a different port:
PORT=3000 npm run dev
```

### Solution 2: Check What's Using Port 5000
```bash
# On Windows:
netstat -ano | findstr :5000

# On Mac/Linux:
lsof -i :5000
```

### Solution 3: Use Alternative Start Command
```bash
# Try these commands one by one:
npx tsx server/index.ts
# Or
node -r tsx/register server/index.ts
# Or
npm start
```

### Solution 4: Network Configuration
Some networks/firewalls block certain ports. Try:
1. Disable your firewall temporarily
2. Try a different network (mobile hotspot)
3. Use a different port: `PORT=8080 npm run dev`

### Solution 5: Clean Install
```bash
# Delete node_modules and reinstall:
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## Other Common Issues

### Module Not Found
```bash
npm install
```

### TypeScript Errors
```bash
npm run type-check
```

### API Key Issues
- Make sure `.env` file is in the root directory
- Check that your API key is valid
- Restart the server after adding the key

### Port Already in Use
```bash
# Kill process using port 5000:
# Windows:
taskkill /F /PID <PID_NUMBER>

# Mac/Linux:
kill -9 <PID_NUMBER>
```

## Alternative Run Methods

If `npm run dev` doesn't work, try:

```bash
# Method 1: Direct tsx execution
npx tsx server/index.ts

# Method 2: Using ts-node
npx ts-node server/index.ts

# Method 3: Build and run
npm run build
npm start

# Method 4: Different port
PORT=8080 npm run dev
```

## VS Code Specific Issues

### Terminal Won't Open
- Try `Terminal > New Terminal`
- Or use `Ctrl+`` (backtick)

### Extensions Not Working
- Restart VS Code
- Check if extensions are enabled

### IntelliSense Not Working
- Run `TypeScript: Restart TS Server` in Command Palette
- Make sure you opened the correct folder

## Still Having Issues?

1. Check the exact error message
2. Try running on a different port
3. Verify Node.js is installed correctly
4. Check your firewall/antivirus settings
5. Try running as administrator (Windows)