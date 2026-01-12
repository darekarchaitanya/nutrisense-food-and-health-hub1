# Nutrisense Deployment Guide

This guide covers how to deploy Nutrisense to various platforms.

## Replit (Recommended)

Nutrisense is optimized for Replit deployment:

1. **Import to Replit**
   - Go to [Replit](https://replit.com)
   - Click "Create Repl" → "Import from GitHub"
   - Enter your repository URL

2. **Configure Secrets**
   - Go to "Secrets" in the left sidebar
   - Add `GEMINI_API_KEY` with your Google Gemini API key
   - Optionally add Nutritionix API credentials

3. **Deploy**
   - Click the "Run" button
   - Your app will be available at `https://your-repl-name.your-username.repl.co`

## Manual Deployment

### Prerequisites
- Node.js 18 or higher
- npm or yarn package manager

### Steps

1. **Clone and Install**
   ```bash
   git clone <your-repo-url>
   cd nutrisense
   npm install
   ```

2. **Configure Environment**
   ```bash
   cp .env.example .env
   # Edit .env with your API keys
   ```

3. **Build**
   ```bash
   npm run build
   ```

4. **Start Production Server**
   ```bash
   npm start
   ```

## Platform-Specific Deployment

### Vercel

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

3. **Configure Environment Variables**
   - Add `GEMINI_API_KEY` in Vercel dashboard
   - Add other optional environment variables

### Railway

1. **Connect Repository**
   - Go to [Railway](https://railway.app)
   - Click "New Project" → "Deploy from GitHub repo"

2. **Configure Environment Variables**
   - Add `GEMINI_API_KEY` and other variables

3. **Deploy**
   - Railway will automatically build and deploy

### Render

1. **Create Web Service**
   - Go to [Render](https://render.com)
   - Click "New" → "Web Service"
   - Connect your repository

2. **Configure Build Settings**
   - Build Command: `npm run build`
   - Start Command: `npm start`

3. **Add Environment Variables**
   - Add `GEMINI_API_KEY` and other variables

### Heroku

1. **Create Heroku App**
   ```bash
   heroku create nutrisense-app
   ```

2. **Set Environment Variables**
   ```bash
   heroku config:set GEMINI_API_KEY=your_key_here
   ```

3. **Deploy**
   ```bash
   git push heroku main
   ```

## Database Setup (Optional)

### PostgreSQL

If you want to use a real PostgreSQL database instead of in-memory storage:

1. **Create Database**
   - Use a service like Neon, Supabase, or PlanetScale
   - Get the connection string

2. **Configure Environment**
   ```bash
   DATABASE_URL=postgresql://username:password@host:port/database
   ```

3. **Push Schema**
   ```bash
   npm run db:push
   ```

### Neon Database

1. **Create Account**
   - Go to [Neon](https://neon.tech)
   - Create a new project

2. **Get Connection String**
   - Copy the connection string from your dashboard

3. **Configure**
   - Add `DATABASE_URL` to your environment variables

## Production Checklist

- [ ] API keys configured
- [ ] Environment variables set
- [ ] Build completes successfully
- [ ] Database connected (if using PostgreSQL)
- [ ] File uploads working
- [ ] AI analysis functioning
- [ ] Chat feature working
- [ ] Mobile responsive
- [ ] Error handling in place
- [ ] Monitoring set up

## Monitoring

### Error Tracking
Consider adding error tracking services:
- Sentry
- LogRocket
- Rollbar

### Performance Monitoring
- New Relic
- DataDog
- Vercel Analytics

### Health Checks
The app includes basic health check endpoints:
- `GET /health` - Basic health check
- `GET /api/health` - API health check

## Security Considerations

### API Keys
- Never commit API keys to version control
- Use environment variables for all secrets
- Rotate keys regularly

### File Uploads
- Images are temporarily stored and cleaned up
- File size limits are enforced (10MB)
- Only image files are accepted

### CORS
- Configure CORS for your domain
- Update allowed origins in production

## Troubleshooting

### Common Issues

1. **Gemini API Errors**
   - Check API key is valid
   - Verify API quota limits
   - Check network connectivity

2. **File Upload Errors**
   - Ensure uploads directory exists
   - Check file permissions
   - Verify disk space

3. **Build Errors**
   - Clear node_modules and reinstall
   - Check Node.js version compatibility
   - Verify all dependencies are installed

### Logs
Check application logs for detailed error information:
- Replit: Console tab
- Vercel: Functions tab
- Railway: Deployments tab
- Render: Logs tab

## Scaling

### Performance Optimization
- Enable gzip compression
- Use CDN for static assets
- Implement caching strategies
- Optimize images before upload

### Database Scaling
- Connection pooling
- Read replicas
- Query optimization
- Indexing strategies

### Load Balancing
- Multiple server instances
- Session persistence
- Health checks
- Graceful shutdowns

## Backup and Recovery

### Data Backup
- Regular database backups
- File storage backups
- Configuration backups

### Recovery Procedures
- Database restoration
- Application rollback
- Environment restoration

## Support

For deployment issues:
1. Check the logs for specific error messages
2. Verify all environment variables are set
3. Test locally before deploying
4. Open an issue on GitHub with deployment details

---

Happy deploying! 🚀