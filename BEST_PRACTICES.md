# Production Best Practices & Engineering Guide

## Overview

This guide covers industry best practices for building, deploying, and maintaining production-ready React SPAs.

## 1. Code Quality & Consistency

### ESLint Configuration
The project includes ESLint rules for:
- React best practices
- Hooks rules enforcement
- React Refresh compatibility
- Modern JavaScript standards

### Run Linting
```bash
npm run lint        # Check for issues
npm run lint:fix    # Auto-fix issues
```

### Common ESLint Rules

| Rule | Purpose |
|------|---------|
| `react-hooks/rules-of-hooks` | Ensures hooks are called correctly |
| `react-hooks/exhaustive-deps` | Prevents bug-prone dependency arrays |
| `no-console` | Removes debug logs from production |
| `no-unused-vars` | Identifies dead code |

### Prettier Code Formatting
Enforce consistent code style across team:
```bash
npm run format       # Format all code
npm run format:check # Check without modifying
```

Rules:
- Single quotes (not double)
- 2-space indentation
- 100-character line width
- Trailing commas
- Unix line endings (LF)

---

## 2. Environment Management

### Why Environment Variables?

Different configurations for different stages:
- **Development**: Debug mode, local API
- **Staging**: Production-like, test API
- **Production**: Optimized, real API

### Configuration Strategy

```javascript
// DON'T: Hardcode API URLs
const api = 'https://production-api.com';

// DO: Use environment variables
const api = import.meta.env.VITE_API_BASE_URL;
```

### Environment Files

```
.env.development    # npm run dev
.env.production     # npm run build
```

### Sensitive Variables

**NEVER commit secrets to git:**
```env
# ❌ WRONG - Don't commit this
VITE_API_KEY=sk_live_abc123xyz456

# ✅ RIGHT - Set in platform secrets
VITE_API_KEY=*** (set in Netlify/Vercel UI)
```

### Accessing in Code

```javascript
// For development mode conditional logic
if (import.meta.env.MODE === 'development') {
  console.log('Debug info');
}

// For feature flags
const enableBeta = import.meta.env.VITE_ENABLE_BETA === 'true';

// For API configuration
const apiUrl = import.meta.env.VITE_API_BASE_URL;
```

---

## 3. Performance Optimization

### Bundle Analysis

Identify large dependencies:
```bash
npm run build:analyze
```

### Techniques

#### 1. Tree-Shaking
Remove unused code automatically:
```javascript
// ✅ Named exports (tree-shakeable)
export const useAuth = () => { ... }
export const useUser = () => { ... }

// ❌ Default export (not tree-shakeable)
export default { useAuth, useUser }
```

#### 2. Code Splitting
Break code into smaller chunks:
```javascript
// Lazy load routes
const Contact = React.lazy(() => import('./pages/Contact'));

// Use in routes
<Suspense fallback={<Loading />}>
  <Routes>
    <Route path="/contact" element={<Contact />} />
  </Routes>
</Suspense>
```

#### 3. Image Optimization
```javascript
// Import images (Vite optimizes automatically)
import logo from './logo.png';

// For dynamic images, use CDN with params
<img src={`${cdnUrl}/images/product.jpg?w=400&q=80`} alt="Product" />
```

#### 4. Minification
Automatically handled by Vite:
- JavaScript: Terser
- CSS: esbuild
- HTML: esbuild

### Performance Budget

Monitor bundle size:
```bash
# After each build
npm run build

# Check dist/ folder sizes
# JS: target < 100kb
# CSS: target < 30kb
# Images: target < 200kb per page
```

---

## 4. Deployment Best Practices

### Pre-Deployment Checklist

```bash
# 1. Format code
npm run format

# 2. Lint code
npm run lint:fix

# 3. Build production bundle
npm run build

# 4. Test build locally
npm run preview

# 5. Verify environment variables are set
# In Netlify/Vercel dashboard
```

### Deployment Environments

#### Staging/Preview
- Auto-deploys from feature branches
- Mirrors production setup
- Accessible via permalink

#### Production
- Manual or auto-deploy from main branch
- Customer-facing
- Monitor for errors

### Health Checks

After deployment:
1. ✅ Site loads without errors
2. ✅ Routes work (test navigation)
3. ✅ Forms submit successfully
4. ✅ API calls succeed
5. ✅ Images load
6. ✅ No console errors

### Rollback Plan

If production breaks:
1. Revert to previous commit
2. Re-deploy: `git push origin main`
3. Netlify/Vercel auto-redeploys
4. Typically live within 1-2 minutes

---

## 5. Security Best Practices

### Content Security Policy (CSP)

Set in `netlify.toml` or `vercel.json`:
```toml
[[headers]]
  for = "/*"
  [headers.values]
    Content-Security-Policy = "default-src 'self'; script-src 'self' 'unsafe-inline'"
```

### Security Headers

#### X-Content-Type-Options
Prevents MIME type sniffing:
```
X-Content-Type-Options: nosniff
```

#### X-Frame-Options
Prevents clickjacking:
```
X-Frame-Options: DENY
```

#### X-XSS-Protection
Legacy XSS protection:
```
X-XSS-Protection: 1; mode=block
```

#### Referrer-Policy
Controls referrer information:
```
Referrer-Policy: strict-origin-when-cross-origin
```

### HTTPS Only

- ✅ All URLs must be HTTPS in production
- ✅ Redirect HTTP to HTTPS
- ✅ Netlify/Vercel handle automatically

### Sensitive Data

**NEVER do this:**
```javascript
// ❌ API key exposed in code
const apiKey = 'sk_live_abc123';

// ❌ User data in localStorage without encryption
localStorage.setItem('userPassword', password);
```

**DO this:**
```javascript
// ✅ Keep secrets on server
// Server returns token after authentication

// ✅ Use HttpOnly cookies for auth
document.cookie = 'auth=token; HttpOnly; Secure; SameSite=Strict';
```

---

## 6. Monitoring & Observability

### Error Tracking

Consider Sentry integration:
```javascript
// In production, track errors
if (import.meta.env.MODE === 'production') {
  import('sentry-sdk').then(Sentry => {
    Sentry.init({
      dsn: import.meta.env.VITE_SENTRY_DSN,
      environment: 'production',
    });
  });
}
```

### Performance Monitoring

Monitor Core Web Vitals:
```javascript
// Web Vitals monitoring
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(value => console.log('CLS:', value));
getFID(value => console.log('FID:', value));
getFCP(value => console.log('FCP:', value));
getLCP(value => console.log('LCP:', value));
getTTFB(value => console.log('TTFB:', value));
```

### Analytics

Track user behavior to improve UX:
```javascript
// Log page views
function trackPageView(path) {
  if (window.gtag) {
    window.gtag('config', 'GA_MEASUREMENT_ID', {
      page_path: path,
    });
  }
}
```

---

## 7. Testing Strategy

### Manual Testing (Pre-Deployment)

- [ ] All navigation links work
- [ ] Forms validate correctly
- [ ] Protected routes redirect unauthorized users
- [ ] Error states display correctly
- [ ] Mobile responsiveness (test on actual device)
- [ ] Browser compatibility (Chrome, Firefox, Safari, Edge)

### Automated Testing

Consider adding:
```bash
npm install --save-dev vitest @testing-library/react
```

Example test:
```javascript
import { render, screen } from '@testing-library/react';
import Home from './pages/Home';

test('renders welcome message', () => {
  render(<Home />);
  expect(screen.getByText(/welcome/i)).toBeInTheDocument();
});
```

### Lighthouse P&A Testing

```bash
# Manual audit before each deployment
# 1. npm run build
# 2. npm run preview
# 3. Open in Chrome and run Lighthouse
```

---

## 8. Maintenance & Updates

### Dependencies

Keep dependencies up to date:
```bash
# Check for outdated packages
npm outdated

# Update non-breaking changes
npm update

# Update major versions (manually)
npm install react@latest
```

### Package Audit

```bash
# Check for security vulnerabilities
npm audit

# Auto-fix vulnerabilities
npm audit fix
```

### Semantic Versioning

Understand version numbers:
- `1.2.3`
  - `1` = Major (breaking changes)
  - `2` = Minor (new features, backward compatible)
  - `3` = Patch (bug fixes, backward compatible)

### Update Strategy

1. **Patch updates** (1.2.3 → 1.2.4): Deploy immediately
2. **Minor updates** (1.2.3 → 1.3.0): Test, then deploy
3. **Major updates** (1.2.3 → 2.0.0): Review breaking changes, test thoroughly

---

## 9. Documentation

### Code Comments

```javascript
/**
 * Fetches products from API
 * @async
 * @returns {Promise<Array>} Array of product objects
 * @throws {Error} If API request fails
 */
async function fetchProducts() {
  // Implementation
}
```

### README Best Practices

- ✅ Clear project description
- ✅ Setup instructions
- ✅ How to run locally
- ✅ Deployment steps
- ✅ Environment variables documented
- ✅ Troubleshooting section
- ✅ Links to resources

### Git Commit Messages

```bash
# ✅ Good commit messages
git commit -m "feat: add product filter to products page"
git commit -m "fix: correct auth context state update"
git commit -m "docs: update deployment instructions"

# ❌ Bad commit messages
git commit -m "fix stuff"
git commit -m "updates"
```

### Commit Types

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation
- `style:` Formatting (no code change)
- `refactor:` Refactoring
- `test:` Adding tests
- `perf:` Performance improvement

---

## 10. Scalability Principles

### State Management

For small apps: React Context (current setup)
For larger apps: Redux, Zustand, Jotai

```javascript
// Current: Context API with hooks
const { isLoggedIn } = useContext(AuthContext);
```

### API Layer

Create abstraction for API calls:
```javascript
// api/client.js
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

export const getProducts = () => api.get('/products');
export const getProduct = (id) => api.get(`/products/${id}`);
```

### Component Organization

Scale structure for larger projects:
```
src/
├── components/        # Reusable components
│   ├── common/       # Buttons, inputs, etc.
│   ├── layout/       # Header, footer, etc.
│   └── feature/      # Feature-specific components
├── pages/            # Route components
├── hooks/            # Custom hooks
├── context/          # Context providers
├── services/         # API and utility services
├── utils/            # Helper functions
└── types/            # (if using TypeScript)
```

---

## Checklist: Before Going to Production

- ✅ `npm run lint` passes without errors
- ✅ `npm run format:check` passes
- ✅ `npm run build` completes successfully
- ✅ `npm run preview` loads without errors
- ✅ All routes tested and working
- ✅ Forms validate correctly
- ✅ No `console.log` statements left
- ✅ Environment variables set in deployment platform
- ✅ Security headers configured
- ✅ HTTPS enabled
- ✅ Error handling implemented
- ✅ Lighthouse scores > 90 for Performance & Accessibility
- ✅ Mobile responsive (tested on actual device)
- ✅ Images optimized and loading correctly
- ✅ API endpoints verified
- ✅ Monitoring/error tracking configured
- ✅ Team is aware of deployment
- ✅ Rollback plan documented

---

## Resources

- [React Best Practices](https://react.dev/learn)
- [Web Security Academy](https://portswigger.net/web-security)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [12 Factor App](https://12factor.net/)
- [Google Web Fundamentals](https://developers.google.com/web/fundamentals)
- [MDN Web Docs](https://developer.mozilla.org/)
