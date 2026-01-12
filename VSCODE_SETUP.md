# Quick VS Code Setup for Nutrisense

## Required Downloads

### 1. Node.js (MANDATORY)
- **Download**: https://nodejs.org/
- **Choose**: LTS version (recommended)
- **Install**: Run installer with default settings
- **Verify**: Open terminal and type `node --version`

### 2. VS Code
- **Download**: https://code.visualstudio.com/
- **Install**: Download for your OS and install

### 3. Git
- **Download**: https://git-scm.com/downloads
- **Install**: Use default settings during installation

## Quick Start Steps

### 1. Open Project in VS Code
1. Launch VS Code
2. Click "Open Folder" 
3. Select the Nutrisense project folder
4. Click "Select Folder"

### 2. Install Dependencies
1. Open terminal in VS Code: `Terminal > New Terminal`
2. Run this command:
   ```bash
   npm install
   ```
   Wait for installation to complete.

### 3. Set Up API Key
1. Create a new file called `.env` in the root folder
2. Add this line (replace with your actual API key):
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

### 4. Get Your API Key
1. Go to: https://makersuite.google.com/app/apikey
2. Sign in with Google
3. Click "Create API Key"
4. Copy the key and paste it in your `.env` file

### 5. Run the Project
1. In VS Code terminal, run:
   ```bash
   npm run dev
   ```
2. Open browser and go to: `http://localhost:5000`

## That's It!

Your Nutrisense app should now be running. You can:
- Upload food images for analysis
- Chat with the AI nutritionist
- View detailed nutrition history and charts

## If You Get Errors

1. **"npm not found"**: Install Node.js first
2. **"Module not found"**: Run `npm install` again
3. **"Port in use"**: Close other applications using port 5000
4. **API errors**: Check your GEMINI_API_KEY in the .env file

## Recommended VS Code Extensions

Install these for better development experience:
- ES7+ React/Redux/React-Native snippets
- TypeScript Importer
- Tailwind CSS IntelliSense
- Prettier - Code formatter