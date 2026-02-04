# 🎯 Command Cheatsheet - Hariom Homoeo Clinic

Quick reference for common commands.

---

## 🚀 Essential Commands

### Install Dependencies
```bash
npm install
```

### Start Development Server
```bash
npm run dev
```
Open: http://localhost:3000

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Run Linter
```bash
npm run lint
```

---

## 🛠️ Development Workflow

### 1. First Time Setup
```bash
cd c:\Users\MiAn755\Desktop\Catalogue\HariomHomoeoClinic
npm install
npm run dev
```

### 2. Daily Development
```bash
npm run dev
# Make changes
# Save files (auto-reload)
```

### 3. Before Deployment
```bash
npm run lint     # Check for errors
npm run build    # Test production build
npm start        # Test production locally
```

---

## 🔧 Troubleshooting Commands

### Port Already in Use
```bash
# Windows
npx kill-port 3000

# Or use different port
set PORT=3001 && npm run dev
```

### Clear Cache & Reinstall
```bash
rm -rf node_modules .next
npm install
```

### Fix Package Issues
```bash
npm cache clean --force
npm install
```

### Check Node Version
```bash
node --version    # Should be 18+
npm --version
```

---

## 📁 File Navigation

### Open Important Files
```bash
# Windows Command Prompt
notepad src\constants\data.ts          # Edit clinic info
notepad tailwind.config.ts             # Edit colors
notepad src\app\page.tsx               # Edit home page
notepad src\components\layout\header.tsx  # Edit header
```

### Open Project in VS Code
```bash
code .
```

---

## 🌐 Deployment Commands

### Deploy to Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel
```

### Build & Export Static
```bash
npm run build
# Files in .next/ folder
```

---

## 📦 Package Management

### Add New Package
```bash
npm install package-name
```

### Remove Package
```bash
npm uninstall package-name
```

### Update All Packages
```bash
npm update
```

### Check Outdated Packages
```bash
npm outdated
```

---

## 🐛 Debug Commands

### Check TypeScript Errors
```bash
npx tsc --noEmit
```

### Analyze Bundle Size
```bash
npm run build
# Check .next/build-manifest.json
```

### Clear Next.js Cache
```bash
rm -rf .next
npm run dev
```

---

## 📊 Information Commands

### List All Scripts
```bash
npm run
```

### View Package Info
```bash
npm list
```

### Check Project Size
```bash
# Windows
dir /s
```

---

## 🎨 Customization Workflow

### 1. Change Clinic Info
```bash
# Edit src/constants/data.ts
code src\constants\data.ts
# Update SITE_CONFIG and CONTACT_INFO
```

### 2. Change Colors
```bash
# Edit tailwind.config.ts
code tailwind.config.ts
# Update healing and nature colors
```

### 3. Add New Page
```bash
# Create folder
mkdir src\app\new-page
# Create page file
code src\app\new-page\page.tsx
```

---

## 🚦 Git Commands (Optional)

### Initialize Git
```bash
git init
git add .
git commit -m "Initial commit"
```

### Push to GitHub
```bash
git remote add origin YOUR_GITHUB_URL
git branch -M main
git push -u origin main
```

### Commit Changes
```bash
git add .
git commit -m "Your message"
git push
```

---

## 📝 Quick Edits

### Update Phone Number
```bash
# Edit: src/constants/data.ts
# Find: phone: "+91 98765 43210"
# Change to your number
```

### Update Clinic Address
```bash
# Edit: src/constants/data.ts
# Find: address: "123 Wellness Street..."
# Change to your address
```

### Change Primary Color
```bash
# Edit: tailwind.config.ts
# Find: healing colors
# Change hex values
```

---

## 🎯 Testing Commands

### Test Different Devices
```bash
npm run dev
# Open in browser DevTools
# Toggle device toolbar (Ctrl+Shift+M)
```

### Test Form Validation
```bash
npm run dev
# Go to /appointment
# Try submitting empty form
# Check validation messages
```

---

## 📱 Mobile Testing

### Test on Local Network
```bash
npm run dev
# Access from phone using:
# http://YOUR_COMPUTER_IP:3000
```

### Find Your IP (Windows)
```bash
ipconfig
# Look for IPv4 Address
```

---

## 🔍 Search Commands

### Find Text in Files
```bash
# Windows PowerShell
Select-String -Path .\src\**\*.tsx -Pattern "search-term"
```

### Find File by Name
```bash
# Windows
dir /s /b *filename*
```

---

## ⚡ Quick Actions

### Open Project Folder
```bash
cd c:\Users\MiAn755\Desktop\Catalogue\HariomHomoeoClinic
```

### Open in Browser
```bash
start http://localhost:3000
```

### View Running Processes
```bash
netstat -ano | findstr :3000
```

---

## 📚 Documentation Commands

### View README
```bash
type README.md
```

### View All Docs
```bash
dir *.md
```

---

## 🎉 Quick Reference

| Task | Command |
|------|---------|
| Install | `npm install` |
| Dev Server | `npm run dev` |
| Build | `npm run build` |
| Production | `npm start` |
| Lint | `npm run lint` |
| Clean | `rm -rf node_modules .next` |

---

## 💡 Pro Tips

1. **Always run `npm install` first**
2. **Use `npm run dev` for development**
3. **Test with `npm run build` before deploying**
4. **Keep Node.js updated (18+)**
5. **Use Git for version control**

---

## 🆘 Help Commands

### Get Help for npm
```bash
npm help
```

### Get Help for Next.js
```bash
npx next --help
```

### Check Next.js Docs
```bash
start https://nextjs.org/docs
```

---

**Save this file for quick reference! 📌**

For detailed instructions, see:
- `QUICKSTART.md` - Quick start guide
- `SETUP.md` - Detailed setup
- `README.md` - Project overview
