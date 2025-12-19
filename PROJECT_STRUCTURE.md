# 📁 Aegis-Link Project Structure

Complete guide to all files and directories in the project.

## 📊 Overview

```
aegis-link/
├── 📄 Configuration Files
├── 📝 Documentation
├── 💻 Source Code
├── 🎨 Styles
├── 🖼️ Assets
└── 🔧 Scripts
```

---

## 📄 Root Configuration Files

### **setup.sh** ⭐
**Purpose**: Automated setup script  
**Usage**: `chmod +x setup.sh && ./setup.sh`  
**What it does**:
- Checks Node.js installation
- Installs dependencies
- Creates `.env.local`
- Builds the project
- Generates documentation

### **package.json** ⭐
**Purpose**: Project dependencies and scripts  
**Key scripts**:
```bash
npm run dev      # Development server
npm run build    # Production build
npm start        # Production server
npm run lint     # Code linting
```

### **next.config.js**
**Purpose**: Next.js configuration  
**Contains**:
- App settings
- Image optimization
- Webpack config
- Security headers

### **tailwind.config.js**
**Purpose**: Tailwind CSS configuration  
**Includes**:
- Custom colors (aegis-purple, aegis-cyan)
- Custom animations
- Extended theme

### **postcss.config.js**
**Purpose**: PostCSS configuration for Tailwind

### **tsconfig.json**
**Purpose**: TypeScript configuration  
**Note**: Supports both `.js` and `.ts` files

### **.eslintrc.json**
**Purpose**: ESLint rules for code quality

### **.gitignore**
**Purpose**: Files to ignore in Git

### **.env.example**
**Purpose**: Environment variables template  
**Action**: Copy to `.env.local` and configure

---

## 📝 Documentation Files

### **README.md** ⭐
**Purpose**: Main project documentation  
**Contains**:
- Project overview
- Features
- Installation guide
- Usage instructions
- Technical stack
- Roadmap

### **QUICKSTART.md** ⭐
**Purpose**: Fast setup guide  
**Best for**: Quick 5-minute setup

### **TECHNICAL.md**
**Purpose**: Deep technical documentation  
**Covers**:
- Architecture details
- ZK proof implementation
- API integration
- Security considerations
- Performance optimization

### **CONTRIBUTING.md**
**Purpose**: Contribution guidelines  
**For**: Developers wanting to contribute

### **LICENSE**
**Purpose**: MIT License terms

---

## 💻 Source Code

### **aegis-link.jsx** ⭐⭐⭐
**Purpose**: Main React application component  
**Size**: ~1,500 lines  
**Contains**:
- All views (Home, Wallet, Demo, Verification, Success)
- Zero-knowledge proof simulation
- AI Consent Sentinel integration
- State management
- UI components

**Key Functions**:
```javascript
generateZKProof()        // ZK proof generation
analyzeConsent()         // AI privacy analysis
handleScanRequest()      // Process verification requests
handleGenerateProof()    // Initiate proof generation
```

**Views**:
- `HomeView()` - Landing page
- `WalletView()` - Credential management
- `DemoView()` - Verification portal
- `VerificationView()` - Proof generation
- `SuccessView()` - Verification success
- `HowItWorksView()` - Educational content

### **pages/** Directory

#### **pages/index.js** ⭐
**Purpose**: Main entry point  
**Content**:
```javascript
import AegisLink from '../aegis-link';
export default function Home() {
  return <AegisLink />;
}
```

#### **pages/_app.js**
**Purpose**: Next.js App wrapper  
**Imports**: Global CSS

#### **pages/_document.js**
**Purpose**: HTML document structure  
**Contains**:
- Meta tags
- Fonts
- Favicon
- Open Graph tags

---

## 🎨 Styles

### **styles/globals.css**
**Purpose**: Global CSS styles  
**Includes**:
- Tailwind imports
- Custom scrollbar
- Animations
- Glassmorphism effects
- Gradient utilities
- Button effects

**Key classes**:
- `.glass` - Glassmorphism effect
- `.gradient-text` - Gradient text color
- `.btn-glow` - Button glow effect
- `.animate-fadeIn` - Fade in animation

---

## 🖼️ Assets

### **public/** Directory

#### **public/favicon.svg**
**Purpose**: Application favicon  
**Design**: Shield icon with purple-cyan gradient

**Future additions**:
- Logo variants (PNG, SVG)
- Social media images
- Documentation images

---

## 🗂️ Directory Structure Details

```
aegis-link/
│
├── 📄 Root Files
│   ├── setup.sh                 # Automated setup script
│   ├── package.json             # Dependencies & scripts
│   ├── next.config.js          # Next.js config
│   ├── tailwind.config.js      # Tailwind config
│   ├── postcss.config.js       # PostCSS config
│   ├── tsconfig.json           # TypeScript config
│   ├── .eslintrc.json         # ESLint rules
│   ├── .gitignore             # Git ignore rules
│   └── .env.example           # Environment template
│
├── 📝 Documentation
│   ├── README.md               # Main documentation
│   ├── QUICKSTART.md           # Quick setup guide
│   ├── TECHNICAL.md            # Technical deep dive
│   ├── CONTRIBUTING.md         # Contribution guide
│   └── LICENSE                 # MIT License
│
├── 💻 Source Code
│   ├── aegis-link.jsx         # Main application
│   └── pages/
│       ├── index.js           # Entry point
│       ├── _app.js            # App wrapper
│       └── _document.js       # HTML structure
│
├── 🎨 Styles
│   └── styles/
│       └── globals.css        # Global styles
│
└── 🖼️ Assets
    └── public/
        └── favicon.svg        # Favicon
```

---

## 🔍 File Relationships

### Startup Flow
```
setup.sh
  ↓
Installs dependencies (package.json)
  ↓
Creates .env.local (from .env.example)
  ↓
Builds project (next.config.js)
  ↓
Ready to run!
```

### Runtime Flow
```
npm run dev
  ↓
Next.js starts (next.config.js)
  ↓
Loads _app.js
  ↓
Loads _document.js (HTML structure)
  ↓
Renders pages/index.js
  ↓
Mounts aegis-link.jsx
  ↓
Application running!
```

### Build Flow
```
npm run build
  ↓
TypeScript check (tsconfig.json)
  ↓
ESLint check (.eslintrc.json)
  ↓
Tailwind process (tailwind.config.js, postcss.config.js)
  ↓
Next.js optimization
  ↓
Static generation
  ↓
Build complete!
```

---

## 📦 Dependencies

### Production Dependencies
```json
{
  "next": "^14.2.0",           // React framework
  "react": "^18.3.0",          // UI library
  "react-dom": "^18.3.0",      // React DOM
  "lucide-react": "^0.263.1"   // Icon library
}
```

### Development Dependencies
```json
{
  "@types/node": "^20.11.0",
  "@types/react": "^18.3.0",
  "@types/react-dom": "^18.3.0",
  "autoprefixer": "^10.4.17",
  "eslint": "^8.56.0",
  "eslint-config-next": "^14.2.0",
  "postcss": "^8.4.33",
  "tailwindcss": "^3.4.1",
  "typescript": "^5.3.3"
}
```

---

## 🎯 Key Files for Different Tasks

### **Want to modify UI?**
→ Edit `aegis-link.jsx`

### **Need to add pages?**
→ Create files in `pages/` directory

### **Changing styles?**
→ Edit `styles/globals.css` or use Tailwind classes

### **Adding dependencies?**
→ Edit `package.json` and run `npm install`

### **Configuring the app?**
→ Edit `next.config.js`

### **Setting up for first time?**
→ Run `./setup.sh`

### **Understanding the tech?**
→ Read `TECHNICAL.md`

### **Want to contribute?**
→ Read `CONTRIBUTING.md`

---

## 🚀 Quick Commands Reference

```bash
# Setup
chmod +x setup.sh && ./setup.sh

# Development
npm run dev                 # Start dev server
npm run build              # Build for production
npm start                  # Start production

# Utilities
npm run lint               # Check code quality
npx kill-port 3000        # Kill port 3000
rm -rf .next node_modules # Clean build
```

---

## 📊 File Sizes (Approximate)

| File | Size | Purpose |
|------|------|---------|
| aegis-link.jsx | 42KB | Main application |
| README.md | 13KB | Documentation |
| TECHNICAL.md | 9KB | Technical docs |
| CONTRIBUTING.md | 7KB | Contribution guide |
| setup.sh | 7KB | Setup script |
| styles/globals.css | 2KB | Global styles |
| package.json | 1KB | Dependencies |
| Other configs | <1KB each | Configuration |

**Total Project Size**: ~100KB (without node_modules)  
**With Dependencies**: ~300MB (after npm install)

---

## 🔧 Customization Points

### Branding
- Edit logo in `public/`
- Change colors in `tailwind.config.js`
- Update title in `pages/_document.js`

### Features
- Add components in `aegis-link.jsx`
- Create new pages in `pages/`
- Add utilities in new `lib/` directory

### Styling
- Modify `tailwind.config.js` for theme
- Edit `styles/globals.css` for global styles
- Use Tailwind classes inline

---

## 📞 Questions?

- **Setup issues**: Check `QUICKSTART.md`
- **Technical questions**: Read `TECHNICAL.md`
- **Want to contribute**: See `CONTRIBUTING.md`
- **General info**: Start with `README.md`

---

**Last Updated**: December 2024  
**Project Version**: 1.0.0
