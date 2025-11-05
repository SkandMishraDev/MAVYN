# MAVYN Website

Professional website for MAVYN LLC, a UAE-born consulting firm delivering integrated advisory, technology, and managed delivery solutions for banking and corporate sectors.

## 🌟 Key Features

- **5 Core Pages**: Home, Who We Are, Solutions, Insights, Contact
- **3 Interactive Assessments**: Compliance, Technology, Customer Experience
- **Dynamic Banner Images**: Parallax scrolling + hover zoom effects
- **Responsive Design**: Mobile-first approach for all devices
- **Modern Stack**: React 19, Vite, Tailwind CSS 4, shadcn/ui

## Quick Start

### Prerequisites

- Node.js 18+
- pnpm (install with `npm install -g pnpm`)

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open http://localhost:3000 in your browser
```

### Build for Production

```bash
# Build the project
pnpm build

# Preview production build
pnpm preview
```

## Deployment

The website is ready to deploy to Netlify, Vercel, or any static hosting platform.

**See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed deployment instructions.**

### Quick Deploy to Netlify

1. Push to GitHub
2. Connect repository to Netlify
3. Netlify automatically builds and deploys
4. Configure your domain (mavyn.ae)

## Project Structure

- `client/src/pages/` - Page components
- `client/src/components/` - Reusable UI components
- `client/src/contexts/` - React contexts (Router, Theme)
- `client/src/lib/` - Utility functions
- `public/` - Static assets and SPA routing rules
- `netlify.toml` - Netlify deployment configuration

## 📋 Features

### Pages
- ✅ **Home**: Hero section with value proposition and CTAs
- ✅ **Who We Are**: Company overview, founder profiles, values
- ✅ **Solutions**: 4 service pillars with detailed offerings
- ✅ **Insights**: Industry challenges + 3 interactive assessments
- ✅ **Contact**: Web3Forms integration with office details

### Interactive Elements
- ✅ **Self-Assessment Tools**: Compliance, Technology, Customer Experience
- ✅ **Parallax Effects**: Custom useParallax hook for banner images
- ✅ **Hover Animations**: Smooth zoom effects on banners
- ✅ **Responsive Navigation**: Mobile-friendly with dropdown menus
- ✅ **Form Validation**: Real-time validation with toast notifications

## 🛠️ Technologies

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Utility-first styling
- **Vite** - Fast build tool
- **Wouter** - Client-side routing
- **shadcn/ui** - Accessible component library
- **Web3Forms** - Contact form backend
- **Netlify** - Hosting and deployment

## 📚 Documentation

- [DEPLOYMENT.md](./DEPLOYMENT.md) - Complete deployment guide for GitHub and Netlify
- [netlify.toml](./netlify.toml) - Netlify configuration
- [.gitignore](./.gitignore) - Git ignore rules

## 🎨 Design Highlights

- **Typography**: Sora (headings) + Inter (body)
- **Color Palette**: Professional blue (#2563EB) with gray scale
- **Components**: shadcn/ui for consistency and accessibility
- **Animations**: Smooth transitions, parallax scrolling, hover effects

## 👥 Team

**Founders**:
- **Muna Salvi** - Founder | Governance & Transformation Leader
- **Vivek Tiwari** - Co-Founder | Banking & Digital Innovation Specialist

## License

© 2025 Mavyn LLC. All rights reserved.
