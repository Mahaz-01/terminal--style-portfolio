# 🚀 Deployment Guide

This guide will help you deploy your terminal portfolio to various platforms.

## Prerequisites

- Node.js 16+ installed
- npm or yarn package manager
- Git installed
- Account on your chosen deployment platform

## Build the Project

Before deploying, always test the production build locally:

```bash
# Install dependencies
npm install

# Create production build
npm run build

# Preview the build
npm run preview
```

The build will be created in the `dist` folder.

## Deployment Options

### 1. Vercel (Recommended) ⚡

Vercel offers the fastest and easiest deployment with automatic HTTPS and global CDN.

#### Method A: Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

#### Method B: GitHub Integration

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Vite and deploy
6. Your site will be live in seconds!

**Custom Domain:**
- Go to Project Settings → Domains
- Add your custom domain
- Update DNS records as instructed

### 2. Netlify 🌐

Netlify provides excellent performance and easy deployment.

#### Method A: Drag & Drop

```bash
# Build the project
npm run build

# Go to netlify.com/drop
# Drag the 'dist' folder
# Your site is live!
```

#### Method B: Netlify CLI

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login
netlify login

# Initialize
netlify init

# Deploy
netlify deploy --prod
```

#### Method C: GitHub Integration

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Connect your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Deploy!

### 3. GitHub Pages 📄

Free hosting directly from your GitHub repository.

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"

# Update vite.config.js:
export default defineConfig({
  base: '/your-repo-name/',
  // ... rest of config
})

# Deploy
npm run deploy
```

Your site will be at: `https://yourusername.github.io/your-repo-name/`

### 4. AWS Amplify ☁️

Enterprise-grade hosting with AWS infrastructure.

1. Push code to GitHub
2. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
3. Click "New app" → "Host web app"
4. Connect your repository
5. Build settings:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: dist
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```
6. Deploy!

### 5. Firebase Hosting 🔥

Google's hosting solution with excellent performance.

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting

# Select options:
# - Public directory: dist
# - Single-page app: Yes
# - GitHub integration: Optional

# Build and deploy
npm run build
firebase deploy
```

### 6. Railway 🚂

Modern deployment platform with great developer experience.

1. Go to [railway.app](https://railway.app)
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Connect your repository
5. Railway auto-detects and deploys
6. Your site is live!

### 7. Render 🎨

Free tier with automatic deployments.

1. Push code to GitHub
2. Go to [render.com](https://render.com)
3. Click "New Static Site"
4. Connect your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Deploy!

## Environment Variables

If you need environment variables:

### Vercel
```bash
vercel env add VARIABLE_NAME
```

### Netlify
Add in: Site settings → Build & deploy → Environment

### Others
Create `.env` file (don't commit it!):
```
VITE_API_KEY=your_key_here
```

Access in code:
```javascript
const apiKey = import.meta.env.VITE_API_KEY
```

## Custom Domain Setup

### DNS Configuration

For most providers, add these DNS records:

**A Record:**
```
Type: A
Name: @
Value: [Provider's IP]
```

**CNAME Record:**
```
Type: CNAME
Name: www
Value: [Your deployment URL]
```

### SSL Certificate

All recommended platforms provide free SSL certificates automatically!

## Performance Optimization

### Before Deployment

1. **Optimize Images**: Use WebP format, compress images
2. **Code Splitting**: Already handled by Vite
3. **Lazy Loading**: Implement for heavy components
4. **Bundle Analysis**: 
   ```bash
   npm run build -- --mode analyze
   ```

### After Deployment

1. **Enable Compression**: Most platforms do this automatically
2. **CDN**: Vercel, Netlify, and others include global CDN
3. **Caching**: Configure in `vercel.json` or `netlify.toml`

## Monitoring

### Analytics

Add Google Analytics or Plausible:

```html
<!-- In index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
```

### Error Tracking

Consider adding Sentry for error monitoring:

```bash
npm install @sentry/react
```

## Troubleshooting

### Build Fails

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### 404 on Refresh

Add to `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

Or `netlify.toml`:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Slow Build Times

```bash
# Use pnpm instead of npm
npm install -g pnpm
pnpm install
pnpm run build
```

## Continuous Deployment

All platforms support automatic deployments:

1. Push to `main` branch → Auto deploy to production
2. Push to `dev` branch → Auto deploy to preview
3. Pull requests → Auto deploy preview URLs

## Cost Comparison

| Platform | Free Tier | Bandwidth | Build Minutes |
|----------|-----------|-----------|---------------|
| Vercel | ✅ | 100GB | Unlimited |
| Netlify | ✅ | 100GB | 300 min |
| GitHub Pages | ✅ | 100GB | Unlimited |
| Firebase | ✅ | 10GB | N/A |
| Railway | ✅ | Limited | 500 hours |
| Render | ✅ | 100GB | 400 hours |

## Recommended Setup

For best results:

1. **Development**: Local with `npm run dev`
2. **Staging**: Vercel preview deployments
3. **Production**: Vercel with custom domain
4. **Monitoring**: Vercel Analytics
5. **Backups**: GitHub repository

## Need Help?

- Check platform documentation
- Review build logs
- Test locally first
- Contact support if needed

---

Happy Deploying! 🚀
