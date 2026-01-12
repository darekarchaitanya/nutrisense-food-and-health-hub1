# Nutrisense Setup Guide for VS Code

## Prerequisites (Required Downloads)

### 1. Node.js (Required)
- **Download**: https://nodejs.org/
- **Version**: Download the LTS version (Long Term Support)
- **Installation**: Run the installer and follow the setup wizard
- **Verification**: Open terminal and run:
  ```bash
  node --version
  npm --version
  ```

### 2. VS Code (Required)
- **Download**: https://code.visualstudio.com/
- **Installation**: Download and install for your operating system

### 3. Git (Required)
- **Download**: https://git-scm.com/downloads
- **Installation**: Install Git for your operating system
- **Verification**: Open terminal and run:
  ```bash
  git --version
  ```

## VS Code Extensions (Recommended)

Install these extensions in VS Code for the best development experience:

1. **ES7+ React/Redux/React-Native snippets**
2. **TypeScript Importer**
3. **Auto Rename Tag**
4. **Prettier - Code formatter**
5. **ESLint**
6. **Tailwind CSS IntelliSense**
7. **npm Intellisense**
8. **Thunder Client** (for API testing)

## Project Setup Steps

### Step 1: Clone or Download the Project

**Option A: If you have the project as a ZIP file:**
1. Extract the ZIP file to your desired location
2. Open VS Code
3. Go to `File > Open Folder` and select the extracted project folder

**Option B: If you have a Git repository:**
1. Open terminal in your desired directory
2. Run: `git clone <repository-url>`
3. Open VS Code and select the cloned folder

### Step 2: Install Dependencies

1. Open VS Code terminal (`Terminal > New Terminal` or `Ctrl+`` )
2. Make sure you're in the project root directory
3. Install all project dependencies:
   ```bash
   npm install
   ```

### Step 3: Set Up Environment Variables

1. Create a `.env` file in the root directory
2. Add the following variables:
   ```env
   # Required: Google Gemini API Key for food analysis
   GEMINI_API_KEY=your_gemini_api_key_here
   
   # Optional: Nutritionix API credentials (backup nutrition data)
   NUTRITIONIX_APP_ID=your_nutritionix_app_id
   NUTRITIONIX_API_KEY=your_nutritionix_api_key
   
   # Optional: Database URL (if using PostgreSQL)
   DATABASE_URL=your_database_url
   ```

### Step 4: Get API Keys

#### Google Gemini API Key (Required)
1. Go to: https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and paste it in your `.env` file

#### Nutritionix API (Optional)
1. Go to: https://www.nutritionix.com/business/api
2. Sign up for a free account
3. Get your App ID and API Key
4. Add them to your `.env` file

## Running the Project

### Method 1: Using VS Code Terminal
1. Open VS Code terminal
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Open your browser and go to: `http://localhost:5000`

### Method 2: Using VS Code Tasks
1. Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
2. Type "Tasks: Run Task"
3. Select "npm: dev"

## Project Structure

```
nutrisense/
├── client/                 # Frontend React app
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/         # App pages
│   │   ├── hooks/         # Custom React hooks
│   │   └── lib/           # Utility functions
├── server/                # Backend Node.js app
│   ├── services/          # API services
│   ├── routes.ts          # API routes
│   └── storage.ts         # Data storage
├── shared/                # Shared types and schemas
├── package.json           # Dependencies and scripts
└── .env                   # Environment variables
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run type-check` - Check TypeScript types

## Troubleshooting

### Common Issues

1. **Port already in use**
   - Change the port in `server/index.ts` or kill the process using port 5000

2. **Module not found errors**
   - Delete `node_modules` and `package-lock.json`
   - Run `npm install` again

3. **API key not working**
   - Make sure your `.env` file is in the root directory
   - Restart the development server after adding environment variables

4. **TypeScript errors**
   - Run `npm run type-check` to see detailed type errors
   - Make sure all dependencies are installed

### VS Code Settings (Optional)

Create a `.vscode/settings.json` file for project-specific settings:

```json
{
  "typescript.preferences.importModuleSpecifier": "relative",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "files.associations": {
    "*.css": "tailwindcss"
  }
}
```

## Development Tips

1. **Auto-save**: Enable auto-save in VS Code (`File > Auto Save`)
2. **Live reload**: The development server automatically reloads when you make changes
3. **Debugging**: Use VS Code's built-in debugger for Node.js
4. **Extensions**: Install the recommended extensions for better development experience

## Next Steps

Once you have the project running:

1. Test the food analysis by uploading an image
2. Try the AI chat feature
3. Explore the history tab with charts and analytics
4. Check the browser developer tools for any console errors

## Support

If you encounter issues:
1. Check the terminal for error messages
2. Verify all prerequisites are installed
3. Ensure your API keys are correct
4. Check the browser console for frontend errors

The project uses modern web technologies and should work on any system with Node.js installed.