#!/bin/bash

# Aegis-Link Zero-Knowledge Consent Bridge Setup Script
# This script sets up the complete development environment

echo "🛡️  Aegis-Link Setup - Zero-Knowledge Consent Bridge"
echo "=================================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if Node.js is installed
echo -e "${BLUE}[1/8]${NC} Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed!${NC}"
    echo "Please install Node.js (v18 or higher) from https://nodejs.org/"
    exit 1
fi
echo -e "${GREEN}✓ Node.js $(node --version) detected${NC}"
echo ""

# Check npm
echo -e "${BLUE}[2/8]${NC} Checking npm installation..."
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed!${NC}"
    exit 1
fi
echo -e "${GREEN}✓ npm $(npm --version) detected${NC}"
echo ""

# Install dependencies
echo -e "${BLUE}[3/8]${NC} Installing project dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Failed to install dependencies${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Dependencies installed successfully${NC}"
echo ""

# Create .env file if it doesn't exist
echo -e "${BLUE}[4/8]${NC} Setting up environment variables..."
if [ ! -f .env.local ]; then
    cat > .env.local << EOL
# Aegis-Link Environment Configuration

# API Configuration (Optional - app works without API key in demo mode)
# For full AI Consent Sentinel features, add your Anthropic API key
# ANTHROPIC_API_KEY=your_api_key_here

# Development Mode
NODE_ENV=development

# Application Settings
NEXT_PUBLIC_APP_NAME=Aegis-Link
NEXT_PUBLIC_APP_VERSION=1.0.0
NEXT_PUBLIC_DEMO_MODE=true

# Network Configuration (for production Polygon ID integration)
# NEXT_PUBLIC_POLYGON_NETWORK=mumbai
# NEXT_PUBLIC_IPFS_GATEWAY=https://ipfs.io/ipfs/

# Security Settings
NEXT_PUBLIC_ENABLE_ANALYTICS=false
EOL
    echo -e "${GREEN}✓ Created .env.local file${NC}"
else
    echo -e "${YELLOW}⚠ .env.local already exists, skipping...${NC}"
fi
echo ""

# Create necessary directories
echo -e "${BLUE}[5/8]${NC} Creating project directories..."
mkdir -p public/assets
mkdir -p public/images
mkdir -p src/lib
mkdir -p src/utils
mkdir -p src/hooks
echo -e "${GREEN}✓ Directories created${NC}"
echo ""

# Build the project
echo -e "${BLUE}[6/8]${NC} Building the application..."
npm run build
if [ $? -ne 0 ]; then
    echo -e "${YELLOW}⚠ Build failed, but you can still run in development mode${NC}"
else
    echo -e "${GREEN}✓ Build successful${NC}"
fi
echo ""

# Generate documentation
echo -e "${BLUE}[7/8]${NC} Generating project documentation..."
cat > QUICKSTART.md << EOL
# Aegis-Link Quick Start Guide

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Modern web browser

### Installation

1. Run the setup script:
\`\`\`bash
chmod +x setup.sh
./setup.sh
\`\`\`

2. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

3. Open your browser to: http://localhost:3000

## 📱 Application Features

### 1. Home Page
- Overview of Zero-Knowledge technology
- Introduction to the Data Copy Paradox
- Call-to-action buttons for demo and information

### 2. Wallet View
- Manage your decentralized identity (DID)
- View stored credentials
- Scan verification requests

### 3. Verification Portal
- Mock service providers (Scholarship, Healthcare)
- Real-time verification requests
- QR code simulation

### 4. AI Consent Sentinel
- Real-time privacy analysis
- Trust score calculation
- Risk assessment
- Smart recommendations

### 5. Zero-Knowledge Proof Generation
- Cryptographic proof creation
- Range proof simulation
- No data transmission

## 🎯 Demo Flow

1. Click "Try Live Demo" on home page
2. Select a verification request (e.g., Scholarship Portal)
3. Wait for AI Sentinel analysis
4. Review trust score and concerns
5. Generate Zero-Knowledge Proof
6. Verify success without revealing actual data

## 🔧 Configuration

### Enable Full AI Features
Edit \`.env.local\` and add your Anthropic API key:
\`\`\`
ANTHROPIC_API_KEY=your_key_here
\`\`\`

Without an API key, the app runs in demo mode with simulated AI responses.

## 📚 Technical Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS
- **Identity**: Polygon ID (Iden3 protocol)
- **ZK Proofs**: Simulated Circom/SnarkJS implementation
- **AI**: Anthropic Claude API
- **Icons**: Lucide React

## 🛠️ Development Commands

\`\`\`bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
\`\`\`

## 📖 Learn More

- [Zero-Knowledge Proofs](https://docs.circom.io/)
- [Polygon ID](https://0xpolygonid.github.io/)
- [Anthropic Claude](https://docs.anthropic.com/)

## 🆘 Troubleshooting

### Port already in use
\`\`\`bash
# Kill process on port 3000
npx kill-port 3000
# Or use a different port
npm run dev -- -p 3001
\`\`\`

### Dependencies issues
\`\`\`bash
rm -rf node_modules package-lock.json
npm install
\`\`\`

## 🤝 Contributing

This is a hackathon demo project. For production use:
1. Integrate real Polygon ID issuer node
2. Implement actual Circom circuits
3. Add proper key management
4. Deploy to decentralized infrastructure

## 📄 License

MIT License - See LICENSE file for details
EOL
echo -e "${GREEN}✓ Documentation generated${NC}"
echo ""

# Final instructions
echo -e "${BLUE}[8/8]${NC} Setup complete!"
echo ""
echo -e "${GREEN}╔════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║                                                ║${NC}"
echo -e "${GREEN}║   🎉 Aegis-Link Setup Successful! 🎉          ║${NC}"
echo -e "${GREEN}║                                                ║${NC}"
echo -e "${GREEN}╚════════════════════════════════════════════════╝${NC}"
echo ""
echo -e "${YELLOW}Next steps:${NC}"
echo ""
echo -e "  1. Start the development server:"
echo -e "     ${BLUE}npm run dev${NC}"
echo ""
echo -e "  2. Open your browser:"
echo -e "     ${BLUE}http://localhost:3000${NC}"
echo ""
echo -e "  3. Read the quick start guide:"
echo -e "     ${BLUE}cat QUICKSTART.md${NC}"
echo ""
echo -e "${YELLOW}Optional:${NC} Add your Anthropic API key to .env.local for full AI features"
echo ""
echo -e "${GREEN}Happy coding! 🚀${NC}"
