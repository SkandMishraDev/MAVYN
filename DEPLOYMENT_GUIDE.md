# MAVYN Website Deployment Guide

Complete guide for deploying the MAVYN LLC website to mavyn.ae domain with modern cursor animations.

---

## 🚀 Quick Deployment Options

### Option 1: Netlify Deployment (Recommended)

**Prerequisites:**

- Netlify account
- GitHub/GitLab repository (optional but recommended)
- Custom domain: mavyn.ae

**Steps:**

1. **Build the Project**

   ```bash
   cd mavyn-website
   pnpm install
   pnpm run build
   ```

2. **Deploy via Netlify CLI**

   ```bash
   # Install Netlify CLI
   npm install -g netlify-cli

   # Login to Netlify
   netlify login

   # Deploy
   netlify deploy --prod --dir=dist/public
   ```

3. **Or Deploy via Netlify Dashboard**
   - Go to https://app.netlify.com
   - Click "Add new site" → "Deploy manually"
   - Drag and drop the `dist/public` folder
   - Configure custom domain: mavyn.ae

4. **Configure Custom Domain**
   - In Netlify dashboard: Site settings → Domain management
   - Add custom domain: `mavyn.ae`
   - Add DNS records provided by Netlify to your domain registrar:

     ```
     Type: A
     Name: @
     Value: 75.2.60.5

     Type: CNAME
     Name: www
     Value: <your-site>.netlify.app
     ```

5. **Enable HTTPS**
   - Netlify automatically provisions SSL certificate
   - Enable "Force HTTPS" in domain settings

---

### Option 2: Vercel Deployment

**Prerequisites:**

- Vercel account
- Custom domain: mavyn.ae

**Steps:**

1. **Install Vercel CLI**

   ```bash
   npm install -g vercel
   ```

2. **Deploy**

   ```bash
   cd mavyn-website
   vercel --prod
   ```

3. **Configure Domain**
   - Go to Vercel dashboard → Project settings → Domains
   - Add `mavyn.ae` and `www.mavyn.ae`
   - Update DNS records at your domain registrar:

     ```
     Type: A
     Name: @
     Value: 76.76.21.21

     Type: CNAME
     Name: www
     Value: cname.vercel-dns.com
     ```

---

### Option 3: Traditional Web Hosting (cPanel/FTP)

**Prerequisites:**

- Web hosting with cPanel or FTP access
- Domain mavyn.ae pointed to hosting server

**Steps:**

1. **Build the Project**

   ```bash
   cd mavyn-website
   pnpm install
   pnpm run build
   ```

2. **Upload Files**
   - Connect via FTP (FileZilla, Cyberduck, etc.)
   - Upload all files from `dist/public` folder to `public_html` or `www` directory
   - Ensure `.htaccess` file is uploaded for proper routing

3. **Configure .htaccess for SPA Routing**
   Create/update `.htaccess` in root directory:
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

---

## 📦 Build Output Structure

After running `pnpm run build`, the `dist/public` folder contains:

```
dist/public/
├── index.html              # Main HTML file
├── assets/
│   ├── index-[hash].css   # Compiled CSS (128 KB)
│   └── index-[hash].js    # Compiled JavaScript (628 KB)
└── [other static assets]
```

**Deploy only the contents of `dist/public` folder.**

---

## 🎨 New Features in This Version

### Modern Cursor Animation

- Smooth trailing effect with gradient fade
- Interactive hover states (expands on links/buttons)
- Glow effect with blue gradient colors
- Smooth easing animation for fluid movement
- Pulse effect on interactive elements
- Canvas-based rendering for optimal performance

### Updated Service Pages

- All 5 service pages updated with partner version content
- Key metrics sections with performance indicators
- Detailed "What We Deliver" and "Outcome" sections
- Professional layout matching partner design

### UI Improvements

- Clean button design without numbered badges
- Equal-height assessment cards on Insights page
- Responsive design across all devices
- Scroll-triggered fade-in animations

---

## 🔧 Environment Configuration

### Email Configuration

The contact form is configured to send emails to:

- **Primary:** hello@mavyn.ae
- **CC:** vivek@mavyn.ae, muna@mavyn.ae

No additional environment variables needed for static deployment.

---

## 🌐 DNS Configuration

Point your domain `mavyn.ae` to your hosting provider:

### For Netlify:

```
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME
Name: www
Value: <your-site>.netlify.app
```

### For Vercel:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### For Traditional Hosting:

```
Type: A
Name: @
Value: <your-server-ip>

Type: CNAME
Name: www
Value: mavyn.ae
```

---

## ✅ Post-Deployment Checklist

- [ ] Verify all pages load correctly (Home, About Us, Services, Insights, Contact)
- [ ] Test all navigation links
- [ ] Verify contact form submission works
- [ ] Check responsive design on mobile/tablet/desktop
- [ ] Test all 5 service detail pages with new content
- [ ] Verify custom cursor animations work smoothly
- [ ] Test cursor hover effects on buttons and links
- [ ] Ensure HTTPS is enabled and working
- [ ] Test email delivery to hello@mavyn.ae
- [ ] Verify all images and assets load properly
- [ ] Check page load speed (aim for < 3 seconds)
- [ ] Test on different browsers (Chrome, Firefox, Safari, Edge)
- [ ] Verify assessment cards are equal height on Insights page
- [ ] Test scroll animations on all pages

---

## 🔄 Continuous Deployment (Optional)

### GitHub Actions + Netlify

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Netlify

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: "18"

      - name: Install pnpm
        run: npm install -g pnpm

      - name: Install dependencies
        run: pnpm install

      - name: Build
        run: pnpm run build

      - name: Deploy to Netlify
        uses: netlify/actions/cli@master
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
        with:
          args: deploy --prod --dir=dist/public
```

---

## 🐛 Troubleshooting

### Issue: 404 errors on page refresh

**Solution:** Ensure proper routing configuration:

- Netlify: Add `_redirects` file (already included)
- Vercel: Add `vercel.json` (already included)
- cPanel: Add `.htaccess` file (see above)

### Issue: Assets not loading

**Solution:**

- Check file paths are relative
- Verify all files uploaded correctly
- Clear browser cache

### Issue: Contact form not working

**Solution:**

- Verify email addresses are correct
- Check spam folder for test emails
- Ensure form action URL is correct

### Issue: Slow page load

**Solution:**

- Enable CDN on hosting provider
- Enable compression (Gzip/Brotli)
- Consider code splitting for large JavaScript bundle

### Issue: Cursor animation not smooth

**Solution:**

- Ensure hardware acceleration is enabled in browser
- Check browser console for errors
- Verify canvas element is rendering properly

---

## 📊 Performance Optimization

### Current Build Size:

- **HTML:** 366 KB (gzip: 105 KB)
- **CSS:** 128 KB (gzip: 20 KB)
- **JavaScript:** 628 KB (gzip: 164 KB)

### Optimization Tips:

1. Enable Gzip/Brotli compression on server
2. Use CDN for static assets
3. Enable browser caching
4. Consider lazy loading for images
5. Implement code splitting for routes

---

## 📞 Support

For deployment assistance:

- Email: hello@mavyn.ae
- Technical Contact: vivek@mavyn.ae

---

## 📝 Version Information

- **Project:** MAVYN LLC Website
- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS 4
- **Build Tool:** Vite
- **Node Version:** 18.x or higher
- **Package Manager:** pnpm
- **Latest Update:** Modern cursor animation + Partner content integration

---

## 🔐 Security Notes

- HTTPS is mandatory (automatically handled by Netlify/Vercel)
- No sensitive data stored in frontend
- Contact form uses secure submission
- All dependencies regularly updated
- CSP headers configured in netlify.toml

---

## 📁 Project Structure

```
mavyn-website/
├── client/
│   ├── src/
│   │   ├── pages/              # Page components
│   │   ├── components/         # Reusable components
│   │   │   ├── CustomCursor.tsx  # Modern cursor animation
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── ui/
│   │   ├── contexts/           # React contexts
│   │   ├── App.tsx             # Main app component
│   │   └── index.css           # Global styles
│   └── public/                 # Static assets
├── dist/                       # Build output (deploy this)
│   └── public/                 # Production files
├── netlify.toml                # Netlify configuration
├── vite.config.ts              # Vite configuration
├── tailwind.config.ts          # Tailwind configuration
└── package.json                # Dependencies
```

---

**Last Updated:** November 2025

**Ready for Production Deployment to mavyn.ae** ✅
