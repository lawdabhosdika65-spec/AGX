# 🚀 Complete Installation & Deployment Guide

This guide covers everything from local setup to production deployment.

---

## 📋 Table of Contents

1. [System Requirements](#system-requirements)
2. [Local Development Setup](#local-development-setup)
3. [Environment Configuration](#environment-configuration)
4. [Running the Application](#running-the-application)
5. [Building for Production](#building-for-production)
6. [Deployment Options](#deployment-options)
7. [Troubleshooting](#troubleshooting)
8. [Advanced Configuration](#advanced-configuration)

---

## 🖥️ System Requirements

### Minimum Requirements

| Component | Requirement |
|-----------|-------------|
| **Operating System** | macOS 10.15+, Windows 10+, Ubuntu 20.04+ |
| **Node.js** | Version 18.0.0 or higher |
| **npm** | Version 9.0.0 or higher |
| **RAM** | 4GB minimum, 8GB recommended |
| **Disk Space** | 500MB minimum |
| **Browser** | Chrome 90+, Firefox 88+, Safari 14+, Edge 90+ |

### Check Your System

```bash
# Check Node.js version
node --version
# Should show: v18.x.x or higher

# Check npm version
npm --version
# Should show: 9.x.x or higher

# Check available disk space
df -h .
```

### Installing Node.js

If you don't have Node.js installed:

**macOS (using Homebrew)**
```bash
brew install node@18
```

**Windows**
- Download from [nodejs.org](https://nodejs.org/)
- Run the installer
- Verify installation in Command Prompt

**Linux (Ubuntu/Debian)**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

---

## 💻 Local Development Setup

### Method 1: Automated Setup (Recommended) ⭐

This is the fastest way to get started:

```bash
# Navigate to project directory
cd aegis-link

# Make setup script executable
chmod +x setup.sh

# Run setup
./setup.sh

# Output should show:
# ✓ Node.js detected
# ✓ npm detected
# ✓ Dependencies installed
# ✓ Environment configured
# ✓ Build successful
```

**What the script does:**
1. ✅ Verifies Node.js installation
2. ✅ Installs all dependencies
3. ✅ Creates `.env.local` file
4. ✅ Sets up directory structure
5. ✅ Builds the application
6. ✅ Generates documentation

### Method 2: Manual Setup

If you prefer manual control:

```bash
# 1. Install dependencies
npm install

# 2. Create environment file
cp .env.example .env.local

# 3. (Optional) Edit environment variables
nano .env.local
# or use your preferred editor

# 4. Build the project (optional for dev)
npm run build
```

### Verifying Installation

```bash
# Check if all dependencies are installed
npm list --depth=0

# Should show:
# aegis-link@1.0.0
# ├── next@14.2.0
# ├── react@18.3.0
# ├── react-dom@18.3.0
# └── lucide-react@0.263.1
```

---

## ⚙️ Environment Configuration

### Basic Configuration

The `.env.local` file contains all configuration options:

```env
# ===========================================
# Essential Settings
# ===========================================

# Application name
NEXT_PUBLIC_APP_NAME=Aegis-Link

# Application version
NEXT_PUBLIC_APP_VERSION=1.0.0

# Enable demo mode (works without API key)
NEXT_PUBLIC_DEMO_MODE=true
```

### Optional: AI Features

For full AI Consent Sentinel features:

```env
# Get your API key from: https://console.anthropic.com/
ANTHROPIC_API_KEY=sk-ant-api03-your-key-here
```

**Without API key**: App runs in demo mode with simulated AI responses

**With API key**: Real-time AI privacy analysis

### Advanced Configuration

```env
# Network settings (for production Polygon ID)
NEXT_PUBLIC_POLYGON_NETWORK=mumbai
NEXT_PUBLIC_IPFS_GATEWAY=https://ipfs.io/ipfs/

# Security settings
NEXT_PUBLIC_ENABLE_ANALYTICS=false
NEXT_PUBLIC_ENABLE_ERROR_REPORTING=false

# Development settings
NODE_ENV=development
NEXT_PUBLIC_DEBUG=false
```

---

## 🎯 Running the Application

### Development Mode

**Start the development server:**

```bash
npm run dev
```

**Expected output:**
```
> aegis-link@1.0.0 dev
> next dev

- ready started server on 0.0.0.0:3000, url: http://localhost:3000
- event compiled client and server successfully
- wait compiling...
```

**Access the application:**
```
http://localhost:3000
```

### Using Different Ports

If port 3000 is already in use:

```bash
# Option 1: Kill existing process
npx kill-port 3000

# Option 2: Use different port
npm run dev -- -p 3001
# Then access: http://localhost:3001
```

### Development Features

- ⚡ **Hot Reload**: Changes appear instantly
- 🐛 **Source Maps**: Easy debugging
- 📝 **Error Overlay**: Clear error messages
- 🔄 **Fast Refresh**: Preserves component state

---

## 🏗️ Building for Production

### Create Production Build

```bash
# Build optimized production bundle
npm run build
```

**Build process:**
1. TypeScript type checking
2. ESLint code quality check
3. Next.js optimization
4. Static page generation
5. Asset optimization

**Expected output:**
```
> aegis-link@1.0.0 build
> next build

info  - Creating an optimized production build
info  - Compiled successfully
info  - Collecting page data
info  - Generating static pages
info  - Finalizing page optimization

Route (pages)          Size     First Load JS
┌ ○ /                 5.2 kB          85 kB
└ ○ /404              1.8 kB          81 kB

○  (Static)  prerendered as static content
```

### Start Production Server

```bash
npm start
```

Access at: `http://localhost:3000`

### Production Features

- ⚡ Optimized bundles
- 📦 Code splitting
- 🖼️ Image optimization
- 🔒 Security headers
- 💨 Gzip compression

---

## 🌐 Deployment Options

### Option 1: Vercel (Recommended for Next.js)

**Easiest deployment for Next.js apps**

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

**Configuration:**
- Automatic deployments from Git
- Preview deployments for PRs
- Edge network CDN
- Custom domains
- Free SSL certificates

### Option 2: Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Initialize
netlify init

# Deploy
netlify deploy --prod
```

**netlify.toml:**
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### Option 3: Docker

**Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

**Build and run:**
```bash
# Build image
docker build -t aegis-link .

# Run container
docker run -p 3000:3000 aegis-link
```

### Option 4: VPS (DigitalOcean, AWS, etc.)

**Setup on Ubuntu server:**

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone repository
git clone https://github.com/yourusername/aegis-link.git
cd aegis-link

# Install dependencies
npm install

# Build
npm run build

# Install PM2 for process management
sudo npm install -g pm2

# Start application
pm2 start npm --name "aegis-link" -- start

# Save PM2 configuration
pm2 save

# Setup startup script
pm2 startup
```

**Nginx reverse proxy:**

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Option 5: Static Export

For static hosting (GitHub Pages, S3, etc.):

**Add to package.json:**
```json
{
  "scripts": {
    "export": "next export"
  }
}
```

**Build static site:**
```bash
npm run build
npm run export
```

**Deploy the `out/` directory** to any static host.

---

## 🔧 Troubleshooting

### Common Issues

#### 1. Port Already in Use

**Error:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solutions:**
```bash
# Find process using port
lsof -i :3000
# or on Windows
netstat -ano | findstr :3000

# Kill the process
kill -9 <PID>
# or use
npx kill-port 3000

# Or use different port
npm run dev -- -p 3001
```

#### 2. Module Not Found

**Error:**
```
Error: Cannot find module 'next'
```

**Solution:**
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

#### 3. Build Failures

**Error:**
```
Error: Build optimization failed
```

**Solutions:**
```bash
# Clear Next.js cache
rm -rf .next

# Clear npm cache
npm cache clean --force

# Reinstall and rebuild
npm install
npm run build
```

#### 4. Environment Variables Not Loading

**Issue:** Changes to `.env.local` not reflected

**Solution:**
```bash
# Restart the development server
# Stop with Ctrl+C
# Start again
npm run dev
```

#### 5. Memory Issues During Build

**Error:**
```
JavaScript heap out of memory
```

**Solution:**
```bash
# Increase Node.js memory
NODE_OPTIONS="--max-old-space-size=4096" npm run build
```

### Debug Mode

Enable detailed logging:

```bash
# Set debug mode
export DEBUG=*
npm run dev

# Or in .env.local
NEXT_PUBLIC_DEBUG=true
```

### Getting Help

1. Check error logs
2. Search [GitHub Issues](https://github.com/yourusername/aegis-link/issues)
3. Read [TECHNICAL.md](TECHNICAL.md)
4. Ask in [GitHub Discussions](https://github.com/yourusername/aegis-link/discussions)

---

## 🔐 Advanced Configuration

### Custom Domain

**Vercel:**
1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records
4. SSL automatically configured

**Netlify:**
1. Go to Site Settings → Domain Management
2. Add custom domain
3. Configure DNS
4. SSL automatically enabled

### SSL/HTTPS

**Using Let's Encrypt (on VPS):**
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Obtain certificate
sudo certbot --nginx -d yourdomain.com
```

### Performance Optimization

**next.config.js additions:**
```javascript
module.exports = {
  // Enable compression
  compress: true,
  
  // Optimize images
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  
  // Enable SWC minification
  swcMinify: true,
};
```

### Security Headers

Already configured in `next.config.js`:
- X-Content-Type-Options
- X-Frame-Options
- X-XSS-Protection

**Add more:**
```javascript
headers: [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload'
  },
  {
    key: 'Content-Security-Policy',
    value: "default-src 'self'"
  }
]
```

### Monitoring

**Setup monitoring (example with PM2):**
```bash
# Install PM2 monitoring
pm2 install pm2-server-monit

# View logs
pm2 logs aegis-link

# Monitor resources
pm2 monit
```

---

## 📊 Performance Checklist

Before deploying to production:

- [ ] Build succeeds without errors
- [ ] All pages load correctly
- [ ] Images are optimized
- [ ] Environment variables configured
- [ ] SSL certificate active
- [ ] Monitoring setup
- [ ] Backup strategy in place
- [ ] Error tracking configured

---

## 🎉 Success!

Your Aegis-Link application should now be:
- ✅ Installed locally
- ✅ Running smoothly
- ✅ Ready for development or production

**Next steps:**
1. Try the demo at `http://localhost:3000`
2. Read the [README.md](README.md)
3. Check out [TECHNICAL.md](TECHNICAL.md)
4. Start customizing!

---

**Need help?** support@aegis-link.dev
