# Installation Instructions

## Quick Install

Run this command in the project directory:

```bash
npm install
```

This will install all dependencies listed in package.json:

### Core Dependencies (21 packages)
- next ^14.2.0
- react ^18.3.0
- react-dom ^18.3.0
- react-hook-form ^7.51.0
- zod ^3.23.0
- @hookform/resolvers ^3.3.4
- framer-motion ^11.0.0
- lucide-react ^0.424.0
- class-variance-authority ^0.7.0
- clsx ^2.1.0
- tailwind-merge ^2.3.0

### Dev Dependencies (10 packages)
- @types/node ^20.11.0
- @types/react ^18.3.0
- @types/react-dom ^18.3.0
- typescript ^5.4.0
- tailwindcss ^3.4.0
- postcss ^8.4.0
- autoprefixer ^10.4.0
- eslint ^8.57.0
- eslint-config-next ^14.2.0

### Total: 31 direct dependencies

## Verify Installation

After running `npm install`, check that node_modules folder exists:

```bash
dir node_modules     # Windows
ls node_modules      # Mac/Linux
```

## If Installation Fails

### Clear npm cache
```bash
npm cache clean --force
```

### Delete and reinstall
```bash
rm -rf node_modules package-lock.json
npm install
```

### Update npm
```bash
npm install -g npm@latest
```

## Installation Time

Expected installation time:
- Fast internet: 2-3 minutes
- Normal internet: 5-7 minutes
- Slow internet: 10-15 minutes

## Disk Space Required

- node_modules: ~500 MB
- .next (after build): ~100 MB
- Total: ~600 MB

## After Installation

Run development server:
```bash
npm run dev
```

Visit: http://localhost:3000

---

**If you see any errors during installation, check:**
1. Node.js version is 18 or higher (`node --version`)
2. Internet connection is stable
3. No antivirus blocking npm
4. Sufficient disk space available
