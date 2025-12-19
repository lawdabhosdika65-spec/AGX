# 🚀 Aegis-Link Quick Start

Get Aegis-Link running in 5 minutes!

## Prerequisites

- Node.js 18+ ([Download](https://nodejs.org/))
- npm 9+ (comes with Node.js)

## Installation

### Option 1: Automated Setup (Recommended)

```bash
# 1. Make setup script executable
chmod +x setup.sh

# 2. Run setup
./setup.sh

# 3. Start the app
npm run dev
```

### Option 2: Manual Setup

```bash
# 1. Install dependencies
npm install

# 2. Create environment file
cp .env.example .env.local

# 3. Start development server
npm run dev
```

## 🌐 Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## 🎯 Try the Demo

1. Click **"Try Live Demo"** on the homepage
2. Select **"National Scholarship Portal"**
3. Wait for **AI Sentinel** to analyze the request
4. Review the **Trust Score** and privacy concerns
5. Click **"Generate Zero-Knowledge Proof"**
6. See verification success without revealing your data!

## 🔧 Configuration (Optional)

### Enable Full AI Features

1. Get an API key from [Anthropic Console](https://console.anthropic.com/)
2. Edit `.env.local`:
   ```env
   ANTHROPIC_API_KEY=sk-ant-api03-your-key-here
   ```
3. Restart the server

### Without API Key

The app works perfectly in **demo mode** with simulated AI responses!

## 📱 What You Can Do

✅ **Create Identity** - Decentralized wallet with DID  
✅ **Manage Credentials** - Store and view credentials  
✅ **Scan Requests** - Simulate verification requests  
✅ **AI Analysis** - Real-time privacy guardian  
✅ **Generate Proofs** - Zero-knowledge cryptography  
✅ **Verify Eligibility** - Without sharing data

## 🛠️ Development Commands

```bash
npm run dev      # Start development server (port 3000)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run code linting
```

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3000
npx kill-port 3000

# Or use a different port
npm run dev -- -p 3001
```

### Module Not Found

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

## 📚 Next Steps

- Read the [Full README](README.md)
- Check [Technical Documentation](TECHNICAL.md)
- Review [Contributing Guidelines](CONTRIBUTING.md)
- Explore the code in `aegis-link.jsx`

## 🎓 Learn More

- [Zero-Knowledge Proofs](https://docs.circom.io/)
- [Polygon ID](https://0xpolygonid.github.io/)
- [Next.js Documentation](https://nextjs.org/docs)

## 💡 Key Features to Explore

### 1. Home Page
Beautiful landing page explaining the technology

### 2. Wallet View
Manage your decentralized identity and credentials

### 3. Verification Portal
Try different verification scenarios:
- Scholarship eligibility
- Healthcare subsidy
- (More coming soon!)

### 4. AI Consent Sentinel
Watch real-time privacy analysis in action

### 5. Zero-Knowledge Proofs
Experience cryptographic verification without data sharing

## 🆘 Need Help?

- **Issues**: [GitHub Issues](https://github.com/yourusername/aegis-link/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/aegis-link/discussions)
- **Email**: support@aegis-link.dev

## 🎉 Success!

If you see the Aegis-Link homepage, you're all set! 

**Start with "Try Live Demo"** to see zero-knowledge proofs in action.

---

**Built with ❤️ for a privacy-first future**
