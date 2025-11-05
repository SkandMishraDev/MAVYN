# MAVYN Website Deployment Guide

This guide provides step-by-step instructions for deploying the MAVYN website to Netlify using GitHub.

## Prerequisites

Before you begin, ensure you have:
- A GitHub account
- A Netlify account (free tier is sufficient)
- Git installed on your local machine
- Node.js 22.x and pnpm installed locally (for local testing)

## Project Overview

The MAVYN website is a static React application built with:
- **Frontend Framework**: React 19 + Vite
- **Styling**: Tailwind CSS 4 + shadcn/ui components
- **Routing**: Wouter (client-side routing)
- **Features**: Interactive assessments, contact forms, parallax effects, responsive design

## Deployment Steps

### Step 1: Push Code to GitHub

1. **Create a new GitHub repository**
   - Go to [GitHub](https://github.com) and create a new repository
   - Name it `mavyn-website` (or your preferred name)
   - Do NOT initialize with README, .gitignore, or license (we already have these)

2. **Initialize Git and push code**
   ```bash
   cd mavyn-website
   git init
   git add .
   git commit -m "Initial commit: MAVYN website with all features"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/mavyn-website.git
   git push -u origin main
   ```

### Step 2: Deploy to Netlify

#### Option A: Deploy via Netlify Dashboard (Recommended)

1. **Log in to Netlify**
   - Go to [Netlify](https://app.netlify.com)
   - Sign in with your GitHub account

2. **Create a new site**
   - Click "Add new site" → "Import an existing project"
   - Choose "GitHub" as your Git provider
   - Authorize Netlify to access your GitHub repositories
   - Select the `mavyn-website` repository

3. **Configure build settings**
   - Netlify will automatically detect the `netlify.toml` configuration
   - Verify the settings:
     - **Build command**: `pnpm run build:static`
     - **Publish directory**: `dist/public`
     - **Node version**: 22
   
4. **Deploy**
   - Click "Deploy site"
   - Netlify will build and deploy your site
   - Wait for the deployment to complete (usually 2-3 minutes)

5. **Configure custom domain (Optional)**
   - Once deployed, go to "Domain settings"
   - Click "Add custom domain"
   - Enter `mavyn.ae` (or your domain)
   - Follow Netlify's instructions to configure DNS records

#### Option B: Deploy via Netlify CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**
   ```bash
   netlify login
   ```

3. **Initialize and deploy**
   ```bash
   cd mavyn-website
   netlify init
   netlify deploy --prod
   ```

### Step 3: Configure Environment Variables (If Needed)

If you need to add environment variables:

1. Go to your site in Netlify Dashboard
2. Navigate to "Site settings" → "Environment variables"
3. Add any required variables (e.g., API keys, form endpoints)

**Note**: The Web3Forms contact form integration uses a public access key embedded in the code, so no additional environment variables are required for basic functionality.

### Step 4: Set Up Continuous Deployment

Netlify automatically sets up continuous deployment when you connect via GitHub. Any push to the `main` branch will trigger a new deployment.

To deploy changes:
```bash
git add .
git commit -m "Your commit message"
git push origin main
```

Netlify will automatically build and deploy the changes.

## Build Commands Reference

- **Development server**: `pnpm run dev` (runs on http://localhost:3000)
- **Production build**: `pnpm run build:static` (outputs to `dist/public`)
- **Preview build**: `pnpm run preview` (preview production build locally)

## Post-Deployment Checklist

After deployment, verify the following:

- [ ] All pages load correctly (Home, Who We Are, Solutions, Insights, Contact)
- [ ] Navigation works properly
- [ ] Interactive assessments function correctly
- [ ] Contact form submits successfully
- [ ] Banner images display with parallax and hover effects
- [ ] Responsive design works on mobile, tablet, and desktop
- [ ] All images and assets load correctly
- [ ] Custom domain is configured (if applicable)
- [ ] SSL certificate is active (Netlify provides this automatically)

## Custom Domain Configuration

To use the `mavyn.ae` domain:

1. **In Netlify Dashboard**:
   - Go to "Domain settings"
   - Click "Add custom domain"
   - Enter `mavyn.ae` and `www.mavyn.ae`

2. **In your domain registrar (e.g., GoDaddy, Namecheap)**:
   - Add an A record pointing to Netlify's load balancer IP: `75.2.60.5`
   - Add a CNAME record for `www` pointing to your Netlify site URL (e.g., `mavyn-website.netlify.app`)

3. **Wait for DNS propagation** (can take up to 48 hours, usually much faster)

4. **Enable HTTPS** (automatic in Netlify once DNS is configured)

## Troubleshooting

### Build Fails

**Issue**: Build fails with dependency errors
**Solution**: Ensure `netlify.toml` specifies Node version 22 and uses pnpm

**Issue**: Build fails with "command not found"
**Solution**: Check that build command in `netlify.toml` matches package.json scripts

### Routing Issues

**Issue**: Direct URLs (e.g., `/about-us`) return 404
**Solution**: Verify the redirect rule in `netlify.toml` is present:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Assets Not Loading

**Issue**: Images or CSS not loading
**Solution**: 
- Check that assets are in `client/public` directory
- Verify build outputs to `dist/public`
- Check browser console for 404 errors

### Contact Form Not Working

**Issue**: Form submissions not received
**Solution**:
- Verify Web3Forms access key is correct in `Contact.tsx`
- Check browser console for API errors
- Test form submission and check Web3Forms dashboard

## Performance Optimization

The website is already optimized for production with:
- Vite's automatic code splitting
- Tailwind CSS purging unused styles
- Asset caching via Netlify headers
- Lazy loading for images
- Minified JavaScript and CSS

## Monitoring and Analytics

To add analytics:

1. **Google Analytics**:
   - Add tracking code to `client/index.html`
   - Or use Netlify Analytics (paid feature)

2. **Netlify Analytics** (Optional):
   - Enable in Netlify Dashboard under "Analytics"
   - Provides server-side analytics without client-side scripts

## Support

For deployment issues:
- **Netlify Documentation**: https://docs.netlify.com
- **GitHub Documentation**: https://docs.github.com
- **Project Issues**: Contact the development team

## Version Information

- **Node.js**: 22.13.0
- **pnpm**: Latest
- **React**: 19
- **Vite**: Latest
- **Tailwind CSS**: 4

## Additional Resources

- [Netlify Deployment Documentation](https://docs.netlify.com/site-deploys/overview/)
- [Custom Domain Setup](https://docs.netlify.com/domains-https/custom-domains/)
- [Environment Variables](https://docs.netlify.com/environment-variables/overview/)
- [Build Configuration](https://docs.netlify.com/configure-builds/file-based-configuration/)
