# API Key Setup Guide

## The Problem
You're getting a 403 PERMISSION_DENIED error because the Gemini API key is not properly configured or is invalid.

## Quick Fix Steps

### 1. Verify Your .env File
Check that your `.env` file is in the **root directory** (same level as package.json):

```
NutriScanAI/
├── .env                 ← Should be here
├── package.json
├── server/
└── client/
```

### 2. Check .env File Content
Your `.env` file should contain ONLY this line (no extra spaces or quotes):
```
GEMINI_API_KEY=AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**Important**: 
- No spaces around the `=` 
- No quotes around the key
- Make sure it starts with `AIzaSy`

### 3. Get a New API Key
If your key isn't working, get a fresh one:

1. Go to: https://makersuite.google.com/app/apikey
2. **Sign in** with your Google account
3. Click **"Create API Key"**
4. Copy the ENTIRE key (starts with `AIzaSy`)
5. Replace the key in your `.env` file

### 4. Restart the Server
After updating the .env file:
1. **Stop the server** (Ctrl+C in terminal)
2. **Restart it**: `npm run dev`

### 5. Test the API Key
You can test if your API key works by running this command in your terminal:
```bash
curl -H "Content-Type: application/json" \
-d '{"contents":[{"parts":[{"text":"Hello"}]}]}' \
-X POST "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=YOUR_API_KEY_HERE"
```

Replace `YOUR_API_KEY_HERE` with your actual API key.

## Common Issues

### Issue 1: API Key Not Found
**Error**: `GEMINI_API_KEY not found in environment variables`
**Solution**: Make sure your `.env` file is in the root directory and contains the API key.

### Issue 2: Permission Denied
**Error**: `Method doesn't allow unregistered callers`
**Solution**: Your API key is invalid or expired. Get a new one from Google AI Studio.

### Issue 3: Wrong API Key Format
**Error**: Various authentication errors
**Solution**: Make sure your key starts with `AIzaSy` and is from Google AI Studio, not Vertex AI.

### Issue 4: Quota Exceeded
**Error**: `Quota exceeded`
**Solution**: You've hit the free tier limit. Either wait or upgrade your account.

## Alternative Solutions

### Option 1: Use Different API Key Name
If you have the key in a different variable name, update the code:
```javascript
// In server/services/gemini.ts, change this line:
const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_AI_API_KEY;
```

### Option 2: Hardcode for Testing (NOT RECOMMENDED)
For testing only, you can temporarily hardcode the key:
```javascript
const apiKey = "AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"; // Your actual key
```

**Remember to remove this before sharing your code!**

## Verification Steps

1. **Check if .env file exists**: `ls -la` (Mac/Linux) or `dir` (Windows)
2. **Check file content**: `cat .env` (Mac/Linux) or `type .env` (Windows)
3. **Verify server restart**: Look for "serving on port 5000" message
4. **Check server logs**: Look for any error messages when starting

## Still Not Working?

If you're still having issues:

1. **Delete and recreate** your API key on Google AI Studio
2. **Try a different Google account** if available
3. **Check if Google AI Studio is available** in your region
4. **Use the troubleshooting commands** above to verify your setup

## Quick Test
After setting up your API key, try uploading a food image in the app. If it works, you should see nutrition analysis results instead of the 403 error.