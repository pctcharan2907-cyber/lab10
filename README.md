# Week 10: SPA Packaging & Deployment

A production-ready React Single Page Application (SPA) demonstrating routing, protected routes, controlled forms, and deployment best practices. Built with **Vite** for fast bundling and optimized production builds targeting **Netlify** and **Vercel**.

## ✅ Key Features

### Core Functionality
- **SPA Routing** with `react-router-dom` (nested routes, protected routes)
- **Authentication Context** for state management and route protection
- **Controlled Forms** with validation and error handling
- **Multi-Page Navigation** with NavLink active state styling

### Production Optimization
- **Tree-shaking** to eliminate unused code
- **Code Splitting** for vendor and application chunks
- **Minification** with Terser (removes console logs, dead code)
- **Asset Optimization** with content-based hashing for cache busting
- **Source Maps** for production debugging
- **CSS Code Splitting** for smaller CSS bundles

### Developer Experience
- **Environment Configuration** for dev/prod environments
- **ESLint** for code quality enforcement
- **Prettier** for consistent code formatting
- **Multiple Build Targets** for analysis and preview

---

## Project Structure

```
week10/
├── src/
│   ├── pages/              # Page components (routing targets)
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Reviews.jsx
│   │   ├── Contact.jsx
│   │   └── Login.jsx
│   ├── components/         # Reusable components
│   │   └── ProtectedRoute.jsx
│   ├── context/            # React Context for state
│   │   └── AuthContext.jsx
│   ├── App.jsx             # Main app component with routing
│   ├── App.css
│   ├── main.jsx            # Entry point
│   └── index.css
├── public/                 # Static assets
├── dist/                   # Production build (generated)
├── .env.development        # Development environment variables
├── .env.production         # Production environment variables
├── .env.example            # Environment template
├── vite.config.js          # Vite configuration with optimizations
├── eslint.config.js        # ESLint rules
├── .prettierrc              # Prettier formatting rules
├── netlify.toml            # Netlify deployment configuration
├── vercel.json             # Vercel deployment configuration
├── DEPLOYMENT.md           # Detailed deployment guide
├── LIGHTHOUSE_GUIDE.md     # Performance audit guide
└── package.json            # Project metadata and scripts
```

---

## Getting Started

### Prerequisites
- Node.js 16+ and npm 7+
- Git for version control

### Installation

```bash
# Navigate to project
cd week10

# Install dependencies
npm install
```

### Development Mode

```bash
# Start dev server with hot module replacement
npm run dev
```

Open http://localhost:5173 in your browser.

### Build for Production

```bash
# Create optimized production bundle
npm run build
```

Output goes to `dist/` folder.

```bash
# Preview production build locally
npm run preview
```

---

## Available Scripts

### Development & Building
| Command | Purpose |
|---------|---------|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Build optimized production bundle |
| `npm run build:analyze` | Build with size analysis |
| `npm run preview` | Preview production build locally |

### Code Quality
| Command | Purpose |
|---------|---------|
| `npm run lint` | Check code quality with ESLint |
| `npm run lint:fix` | Auto-fix linting issues |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check formatting without changes |

### Testing & Performance
| Command | Purpose |
|---------|---------|
| `npm run type-check` | Validate JSDoc types |
| `npm run test:lighthouse` | Run Lighthouse performance audit |

---

## Environment Variables

### Configuration Files
- `.env.development` - Used when running `npm run dev`
- `.env.production` - Used when running `npm run build`
- `.env.example` - Template showing all available variables

### Available Variables

```env
# App branding
VITE_APP_NAME=SPA Routing Demo

# API configuration
VITE_API_BASE_URL=http://localhost:3000/api

# Environment mode (auto-set by Vite)
VITE_ENV_MODE=development|production

# Debugging
VITE_DEBUG=true|false

# Analytics and monitoring
VITE_ENABLE_ANALYTICS=false
VITE_SENTRY_DSN=https://your-sentry-dsn@sentry.io/project
```

### Usage in Code

```javascript
// Access via import.meta.env
const apiUrl = import.meta.env.VITE_API_BASE_URL;
const isDebug = import.meta.env.VITE_DEBUG === 'true';

// Check environment
if (import.meta.env.MODE === 'production') {
  // Production-only code
}
```

---

## Code Quality

### ESLint

```bash
# Check for issues
npm run lint

# Auto-fix fixable issues
npm run lint:fix
```

Configuration: `eslint.config.js`

### Prettier

```bash
# Format all source files
npm run format

# Check without modifying
npm run format:check
```

Configuration: `.prettierrc`

Prettier enforces:
- 2-space indentation
- Single quotes
- Trailing commas
- 100-character line width

---

## Building & Bundling

### Build Optimizations

The `vite.config.js` includes:

1. **Tree-Shaking**
   - Removes unused imports
   - Configured in rollupOptions

2. **Minification**
   - JavaScript: Terser with dead code elimination
   - CSS: Built-in esbuild minification
   - Removes console logs in production

3. **Code Splitting**
   - Vendor chunk: React, ReactDOM, React Router
   - Prevents re-downloading of node_modules

4. **Asset Hashing**
   - Images: `[name]-[hash][extname]`
   - CSS: `[name]-[hash][extname]`
   - JS: `[name]-[hash].js`
   - Ensures cache busting on updates

### Build Output

```
dist/
├── index.html              # Main entry point
├── assets/
│   ├── js/
│   │   ├── main-abc123.js           # Main app bundle
│   │   └── react-vendor-def456.js   # React dependencies
│   ├── css/
│   │   └── main-ghi789.css          # Minified App CSS
│   └── images/
│       └── hero-jkl012.png          # Optimized images
```

---

## Deployment

### Deploying to Netlify

**Recommended approach:**

1. Push code to GitHub/GitLab/Bitbucket
2. Connect repository to Netlify
3. Netlify auto-detects `netlify.toml`
4. Automatic deploys on push to main branch

**Or via CLI:**

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

**Configuration:** `netlify.toml`
- Build command: `npm run build`
- Publish directory: `dist`
- SPA routing: All routes redirect to index.html
- Security headers: CSP, X-Frame-Options, etc.
- Cache control: Static assets cached 1 year, HTML not cached

### Deploying to Vercel

**Recommended approach:**

1. Push code to GitHub
2. Import project in Vercel dashboard
3. Auto-configures from `vercel.json`
4. Automatic deploys on push

**Or via CLI:**

```bash
npm install -g vercel
vercel --prod
```

**Configuration:** `vercel.json`
- Build command: `npm run build`
- Output directory: `dist`
- SPA routing with rewrite rules
- Cache headers for assets
- Security headers

### Deployment Checklist

- ✅ All environment variables set in production platform
- ✅ Build completes without errors: `npm run build`
- ✅ Linting passes: `npm run lint`
- ✅ Code is formatted: `npm run format`
- ✅ No console errors/warnings
- ✅ All routes working correctly
- ✅ API endpoints verified
- ✅ Images loading properly

---

## Performance & Accessibility

### Lighthouse Audits

Use Chrome DevTools to run Lighthouse audits:
1. Open DevTools (F12)
2. Go to Lighthouse tab
3. Run audit for Performance, Accessibility, Best Practices, SEO

**Targets:**
- Performance: > 90
- Accessibility: > 90
- Best Practices: > 90
- SEO: > 90

See [LIGHTHOUSE_GUIDE.md](./LIGHTHOUSE_GUIDE.md) for detailed optimization strategies.

### Key Performance Metrics

| Metric | Target | Description |
|--------|--------|-------------|
| FCP | < 1.8s | First Contentful Paint |
| LCP | < 2.5s | Largest Contentful Paint |
| CLS | < 0.1 | Cumulative Layout Shift |
| TTI | < 3.8s | Time to Interactive |

### Accessibility Best Practices

- ✅ Semantic HTML (nav, section, main, etc.)
- ✅ Alt text on all images
- ✅ Proper heading hierarchy (h1 → h2 → h3)
- ✅ Form labels with `htmlFor`
- ✅ Button elements instead of divs
- ✅ Color contrast ratio ≥ 4.5:1
- ✅ Keyboard navigation support

---

## Troubleshooting

### Common Issues

**Q: Build succeeds but functions don't work after deployment**
- A: Check that `/api` calls have correct VITE_API_BASE_URL in production env vars

**Q: Routes not working (404 errors)**
- A: Ensure `netlify.toml` or `vercel.json` redirects are configured for SPA

**Q: Large bundle size**
- A: Run `npm run build:analyze` to identify large dependencies; consider lazy loading

**Q: Environment variables not available**
- A: Must prefix with `VITE_` and access via `import.meta.env.VITE_*`

**Q: Images not loading**
- A: Use relative paths or import statements, not absolute URLs

---

## Resources

- [Vite Documentation](https://vitejs.dev)
- [React Router Documentation](https://reactrouter.com)
- [Netlify Deployment Guide](https://docs.netlify.com)
- [Vercel Documentation](https://vercel.com/docs)
- [Web Vitals](https://web.dev/vitals)
- [WCAG Accessibility Guide](https://www.w3.org/WAI/WCAG21/quickref)

---

## Next Steps

1. **Deploy to Production**: Follow [DEPLOYMENT.md](./DEPLOYMENT.md)
2. **Optimize Performance**: Review [LIGHTHOUSE_GUIDE.md](./LIGHTHOUSE_GUIDE.md)
3. **Monitor Production**: Set up error tracking and analytics
4. **Iterate**: Collect user feedback and deploy continuously
