# Deployment Guide for Week 10 SPA

## Overview
This guide covers packaging, optimizing, and deploying the React SPA to production platforms.

## Prerequisites
- Node.js 16+ and npm 7+
- Git installed
- Accounts on Netlify and/or Vercel
- Basic knowledge of CLI tools

## Building for Production

### Build Command
```bash
npm run build
```

This command:
- Uses Vite to bundle the application
- Enables tree-shaking to remove unused code
- Minifies JavaScript with Terser
- Optimizes CSS and assets
- Generates source maps for debugging
- Creates vendor bundle split for better caching

### Build Output
The `dist/` folder contains:
- `index.html` - Main entry point
- `assets/js/` - Bundled JavaScript chunks with hash names
- `assets/css/` - Minified CSS files
- `assets/images/` - Optimized images
- `assets/fonts/` - Font files

## Code Quality

### Linting
```bash
npm run lint          # Check for issues
npm run lint:fix      # Automatically fix issues
```

### Formatting
```bash
npm run format        # Format all code
npm run format:check  # Check formatting without changes
```

## Environment Configuration

### Development (.env.development)
```
VITE_APP_NAME=SPA Routing Demo
VITE_API_BASE_URL=http://localhost:3000/api
VITE_DEBUG=true
```

### Production (.env.production)
```
VITE_APP_NAME=Professional SPA Application
VITE_API_BASE_URL=https://api.production.example.com
VITE_DEBUG=false
```

Use `import.meta.env.VITE_*` in code to access these variables.

## Deployment to Netlify

### Method 1: GitHub Integration (Recommended)
1. Push code to GitHub
2. Go to [Netlify](https://app.netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Set Build command: `npm run build`
6. Set Publish directory: `dist`
7. Deploy

### Method 2: Netlify CLI
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Configuration
The `netlify.toml` file handles:
- Build command and output directory
- SPA routing (all routes redirect to index.html)
- Security headers
- Cache control rules
- Environment variables

## Deployment to Vercel

### Method 1: GitHub Integration (Recommended)
1. Push code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Project settings auto-detect Vite configuration
6. Deploy

### Method 2: Vercel CLI
```bash
npm install -g vercel
vercel --prod
```

### Configuration
The `vercel.json` file specifies:
- Build command: `npm run build`
- Output directory: `dist`
- SPA routing rules (rewrites all routes to index.html)
- Cache headers for assets and HTML
- Security headers

## Optimization Best Practices

### 1. Tree-Shaking
- Vite automatically removes unused code when `build.rollupOptions` is configured
- Ensure imports use named exports when possible

### 2. Code Splitting
- Large dependencies are split into separate chunks (`react-vendor.js`)
- Routes can be lazy-loaded using React.lazy()
- Improves initial load time

### 3. Asset Optimization
- Images are versioned with hashes for cache busting
- CSS is split and minified
- JavaScript is minified with dead code elimination

### 4. Bundling Strategy
Configuration in `vite.config.js`:
```javascript
rollupOptions: {
  output: {
    manualChunks: {
      'react-vendor': ['react', 'react-dom', 'react-router-dom'],
    },
  },
},
```

## Performance Monitoring

### Lighthouse Audit
1. Open deployed site in Chrome
2. Press F12 to open DevTools
3. Go to "Lighthouse" tab
4. Click "Analyze page load"
5. Review metrics:
   - First Contentful Paint (FCP)
   - Largest Contentful Paint (LCP)
   - Cumulative Layout Shift (CLS)
   - Time to Interactive (TTI)

### Key Metrics to Track
- **FCP**: Should be < 1.8 seconds
- **LCP**: Should be < 2.5 seconds
- **CLS**: Should be < 0.1
- **Performance Score**: Target 90+

## Production Monitoring

### Error Tracking
Consider integrating:
- Sentry for error monitoring
- LogRocket for session replay
- Google Analytics for user behavior

### Set in .env.production:
```
VITE_SENTRY_DSN=https://your-sentry-dsn@sentry.io/project
VITE_ENABLE_ANALYTICS=true
```

## Performance & Accessibility Checklist

- ✅ All pages pass Lighthouse audit with score 90+
- ✅ Images have alt text and are optimized
- ✅ Links are keyboard accessible
- ✅ Color contrast meets WCAG AA standards
- ✅ No console errors in production
- ✅ API endpoints are HTTPS only
- ✅ CSP headers are properly configured
- ✅ Static assets have proper cache headers

## Common Issues & Solutions

### Issue: Routes not working after deployment
**Solution**: Ensure `netlify.toml` or `vercel.json` redirect all routes to `index.html`

### Issue: Build succeeds but site doesn't load
**Solution**: Check that `dist/index.html` exists and environment variables are set

### Issue: Images not loading
**Solution**: Verify image paths use relative paths or import statements

### Issue: Large bundle size
**Solution**: Use build analyzer and consider code splitting or lazy loading routes

## Updating Production

1. Make code changes locally
2. Test with `npm run dev` and `npm run build`
3. Run linting: `npm run lint:fix`
4. Format code: `npm run format`
5. Push to Git: `git push origin main`
6. Platform auto-deploys on push
7. Verify deployment in production

## Resources

- [Vite Documentation](https://vite.dev)
- [React Router Documentation](https://reactrouter.com)
- [Netlify Documentation](https://docs.netlify.com)
- [Vercel Documentation](https://vercel.com/docs)
- [Web Vitals](https://web.dev/vitals)
- [Lighthouse Guide](https://developers.google.com/web/tools/lighthouse)
