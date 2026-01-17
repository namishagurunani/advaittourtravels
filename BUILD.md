# Build and Deployment Guide - Advait Tour and Travels

## Performance-Optimized Build Process

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation
```bash
npm install
```

### Development Build
```bash
npm start
```
Runs the app in development mode at http://localhost:3000

### Production Build
```bash
npm run build
```

This command:
1. ✅ Minifies JavaScript with Terser (removes console.log in production)
2. ✅ Splits code into optimized chunks (React, UI, Forms, Charts)
3. ✅ Compresses images with vite-plugin-imagemin
4. ✅ Enables Gzip/Brotli compression
5. ✅ Generates source maps for debugging
6. ✅ Creates bundle analysis report (stats.html)
7. ✅ Optimizes CSS with code splitting
8. ✅ Inlines small assets as base64

### Preview Production Build
```bash
npm run serve
```
Serves the production build at http://localhost:3000

## Build Output

After running `npm run build`, you'll find:

```
dist/
├── index.html (minified)
├── assets/
│   ├── js/
│   │   ├── react-vendor-[hash].js (React core)
│   │   ├── ui-vendor-[hash].js (UI libraries)
│   │   ├── form-vendor-[hash].js (Form libraries)
│   │   ├── chart-vendor-[hash].js (Chart libraries)
│   │   ├── homepage-[hash].js (Homepage chunk)
│   │   ├── booking-[hash].js (Booking chunks)
│   │   └── [route]-[hash].js (Other route chunks)
│   ├── css/
│   │   └── [name]-[hash].css (Split CSS files)
│   ├── images/
│   │   └── [name]-[hash].[ext] (Optimized images)
│   └── fonts/
│       └── [name]-[hash].[ext] (Font files)
├── service-worker.js (Caching service worker)
├── manifest.json (PWA manifest)
├── robots.txt (SEO crawling rules)
└── sitemap.xml (SEO sitemap)
```

## Deployment

### Option 1: Static Hosting (Netlify, Vercel, etc.)

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder

**Netlify:**
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

**Vercel:**
```bash
npm install -g vercel
vercel --prod
```

### Option 2: Apache Server

1. Build the project:
```bash
npm run build
```

2. Copy contents of `dist` folder to your web root:
```bash
cp -r dist/* /var/www/html/
```

3. Ensure `.htaccess` is in place for:
   - URL rewriting (React Router)
   - Gzip compression
   - Browser caching
   - Security headers

### Option 3: Nginx Server

1. Build the project:
```bash
npm run build
```

2. Copy to web root:
```bash
cp -r dist/* /usr/share/nginx/html/
```

3. Configure Nginx:
```nginx
server {
    listen 80;
    server_name advaittourandtravels.com;
    root /usr/share/nginx/html;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;

    # Browser caching
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # React Router support
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
}
```

## Performance Verification

### 1. Bundle Analysis
After build, open `dist/stats.html` in browser to analyze bundle sizes

### 2. Lighthouse Audit
```bash
npm install -g lighthouse
lighthouse https://advaittourandtravels.com --view
```

### 3. PageSpeed Insights
Visit: https://pagespeed.web.dev/
Enter: https://advaittourandtravels.com

### Expected Scores:
- **Performance**: 90+
- **Accessibility**: 95+
- **Best Practices**: 95+
- **SEO**: 100

## Optimization Checklist

✅ Code Splitting (React.lazy)
✅ Image Lazy Loading
✅ Minification (JS, CSS)
✅ Compression (Gzip/Brotli)
✅ Browser Caching
✅ Service Worker
✅ Resource Hints (preconnect, dns-prefetch)
✅ SEO Meta Tags
✅ Structured Data
✅ Sitemap & Robots.txt
✅ PWA Manifest
✅ Web Vitals Monitoring

## Troubleshooting

### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Large Bundle Size
- Check `stats.html` for large dependencies
- Consider lazy loading more components
- Remove unused dependencies

### Slow Performance
- Run Lighthouse audit
- Check Network tab in DevTools
- Verify caching headers
- Test on slow 3G connection

## Monitoring

### Production Monitoring Tools:
1. **Google Analytics** - Track user behavior
2. **Google Search Console** - Monitor SEO
3. **Sentry** - Error tracking
4. **New Relic** - Performance monitoring

## Support

For deployment issues:
- Email: support@advaittourandtravels.com
- Phone: +91-79986-66660

## Version History

### v1.0.0 (2026-01-17)
- Initial release with full performance optimizations
- Code splitting implemented
- Service worker for offline support
- Comprehensive SEO enhancements
- Image optimization
- Caching strategies