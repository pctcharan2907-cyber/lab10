# Lighthouse Performance & Accessibility Guide

## What is Lighthouse?

Lighthouse is an open-source, automated tool for improving the quality of web pages. It audits:
- **Performance**: Load time, interactivity, visual stability
- **Accessibility**: WCAG compliance, keyboard navigation, screen reader support
- **Best Practices**: Security, modern standards, deprecations
- **SEO**: Mobile-friendliness, meta tags, structured data

## Running Lighthouse

### Method 1: Chrome DevTools (Easiest)

1. Open your deployed site in Chrome
2. Press **F12** to open Developer Tools
3. Click the **Lighthouse** tab
4. Select what to audit:
   - ✓ Performance
   - ✓ Accessibility
   - ✓ Best Practices
   - ✓ SEO
5. Click **Analyze page load**
6. Wait 1-2 minutes for results

### Method 2: Command Line

```bash
# Install Lighthouse globally
npm install -g lighthouse

# Run audit
lighthouse https://your-deployed-site.com --view

# Save report to file
lighthouse https://your-deployed-site.com --output=html --output-path=./report.html
```

## Understanding the Score

| Score Range | Rating |
|-------------|--------|
| 90-100      | Green (Excellent) |
| 50-89       | Orange (Need Improvement) |
| 0-49        | Red (Poor) |

## Key Performance Metrics

### Largest Contentful Paint (LCP)
- **Measures**: When the largest visible element appears
- **Target**: < 2.5 seconds
- **Optimization**:
  - Optimize images (compress, use modern formats)
  - Use lazy loading for off-screen images
  - Minimize CSS/JavaScript
  - Use CDN for assets

### First Input Delay (FID)
- **Measures**: Time from user interaction to browser response
- **Target**: < 100 milliseconds
- **Optimization**:
  - Break long JavaScript tasks into smaller chunks
  - Defer non-critical JavaScript
  - Use Web Workers for heavy computation

### Cumulative Layout Shift (CLS)
- **Measures**: Visual elements suddenly moving during page load
- **Target**: < 0.1
- **Optimization**:
  - Set dimensions on images/videos
  - Reserve space for ads and embeds
  - Use CSS transform instead of changing layout properties
  - Avoid inserting content without user interaction

### First Contentful Paint (FCP)
- **Measures**: When first text/image appears
- **Target**: < 1.8 seconds
- **Optimization**:
  - Reduce CSS blocking content
  - Inline critical CSS
  - Preload critical fonts

## Accessibility Recommendations

### Common Issues Found by Lighthouse

1. **Missing alt text on images**
   ```jsx
   // ❌ Bad
   <img src="product.jpg" />
   
   // ✅ Good
   <img src="product.jpg" alt="Product image: Blue laptop" />
   ```

2. **Low contrast text**
   - Ensure text and background have sufficient contrast
   - Target: WCAG AA (4.5:1 for normal text)

3. **Missing form labels**
   ```jsx
   // ❌ Bad
   <input type="email" />
   
   // ✅ Good
   <label htmlFor="email">Email:</label>
   <input id="email" type="email" />
   ```

4. **Non-keyboard accessible buttons**
   ```jsx
   // ❌ Bad
   <div onClick={handleClick}>Delete</div>
   
   // ✅ Good
   <button onClick={handleClick}>Delete</button>
   ```

5. **Missing heading hierarchy**
   ```jsx
   // ❌ Bad
   <h1>Products</h1>
   <h3>Product Details</h3>
   
   // ✅ Good
   <h1>Products</h1>
   <h2>Product Details</h2>
   ```

## Best Practices Checklist

- ✅ No deprecated APIs used
- ✅ Uses HTTPS
- ✅ No mixed HTTP/HTTPS content
- ✅ Uses modern JavaScript (ES6+)
- ✅ Avoids inline critical CSS
- ✅ Has `<meta name="viewport">` tag
- ✅ Has valid service worker (if applicable)

## SEO Checklist

- ✅ `<title>` tag present and descriptive
- ✅ Meta description tag present
- ✅ Mobile-friendly viewport tag
- ✅ Open Graph meta tags (social sharing)
- ✅ Structured data (schema.org)
- ✅ All links have descriptive text

## Improving Performance: Step-by-Step

### Step 1: Identify Issues
Run Lighthouse audit and note all failures and warnings.

### Step 2: Prioritize
Fix issues in this order:
1. Red (critical) issues
2. Accessibility issues
3. Performance issues
4. Best practices

### Step 3: Optimize Images
```bash
# Install image optimization tool
npm install -D sharp

# Compress images before deployment
# Use modern formats like WebP
# Set proper dimensions
```

### Step 4: Code Splitting
```jsx
// Lazy load routes for better initial load
const Contact = React.lazy(() => import('./pages/Contact'));
const Products = React.lazy(() => import('./pages/Products'));

// Wrap with Suspense
<Suspense fallback={<div>Loading...</div>}>
  <Outlet />
</Suspense>
```

### Step 5: Minification
Vite automatically minifies:
- JavaScript (Terser)
- CSS (esbuild)
- HTML

Verify in `dist/` folder that files are properly minified.

### Step 6: Caching Strategy
Set in `netlify.toml` or `vercel.json`:
```toml
[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

## Monitoring Performance Over Time

### Create Baseline
1. Run Lighthouse after first deployment
2. Record all scores
3. Set performance targets

### Schedule Regular Audits
- Weekly: Automated audits
- Before each release: Manual Lighthouse check
- After significant changes: Priority audit

### Track Trends
- Use Lighthouse CI for continuous monitoring
- Set up performance budgets
- Alert on regressions

## Tools Integration

### Lighthouse CI
```bash
npm install -g @lhci/cli@*

# Create lighthouse.config.json
# Set performance budgets
# Add to CI/CD pipeline
```

### Performance Budget
```json
{
  "bundle": {
    "main.js": { "size": "100kb" },
    "css": { "size": "50kb" }
  }
}
```

## Resources

- [Lighthouse GitHub](https://github.com/GoogleChrome/lighthouse)
- [Web Vitals Guide](https://web.dev/vitals)
- [Core Web Vitals](https://web.dev/vitals)
- [Accessibility Guide](https://www.w3.org/WAI/fundamentals)
- [SEO Guide](https://moz.com/beginners-guide-to-seo)
