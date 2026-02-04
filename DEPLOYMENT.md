# 🚀 Deployment Guide - GitHub Pages

This guide shows you how to deploy the Hariom Homoeo Clinic website to GitHub Pages for free hosting.

---

## 📋 Prerequisites

1. Git installed on your computer
2. GitHub account created
3. Project configured for static export (already done!)

---

## 🔧 Step-by-Step Deployment

### Step 1: Initialize Git Repository

Open terminal in project folder:

```bash
git init
git add .
git commit -m "Initial commit: Hariom Homoeo Clinic website"
```

### Step 2: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and login
2. Click the **"+"** icon → **"New repository"**
3. Repository name: `HariomHomoeoClinic`
4. Description: `Professional homoeopathic clinic website`
5. Set to **Public**
6. **DO NOT** initialize with README (we already have files)
7. Click **"Create repository"**

### Step 3: Connect Local to GitHub

Copy the commands from GitHub (they'll look like this):

```bash
git remote add origin https://github.com/YOUR-USERNAME/HariomHomoeoClinic.git
git branch -M main
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username.

### Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Click **Pages** in left sidebar
4. Under **"Build and deployment"**:
   - Source: **GitHub Actions**
5. The workflow will automatically run!

### Step 5: Wait for Deployment

1. Go to **Actions** tab in your repository
2. You'll see the deployment workflow running
3. Wait 2-3 minutes for it to complete (green checkmark ✅)
4. Your site will be live at: `https://YOUR-USERNAME.github.io/HariomHomoeoClinic/`

---

## 🔄 Updating the Website

After making changes to your code:

```bash
git add .
git commit -m "Description of your changes"
git push
```

The website will automatically rebuild and redeploy in 2-3 minutes!

---

## ⚙️ Configuration Details

### What's Already Configured:

✅ **next.config.mjs** - Static export enabled
✅ **GitHub Actions workflow** - Auto-deployment on push
✅ **Base path** - Handles subfolder routing
✅ **Image optimization** - Disabled for static export

### Important Notes:

- **Base Path**: The site is configured to work at `/HariomHomoeoClinic/` path
- **Custom Domain**: You can add a custom domain in GitHub Pages settings
- **HTTPS**: GitHub Pages automatically provides free SSL certificate
- **Free Hosting**: 100% free with unlimited bandwidth

---

## 🌐 Using Custom Domain (Optional)

If you want to use your own domain (e.g., `hariomhomoeoclinic.com`):

### Step 1: Update Configuration

Edit `next.config.mjs`:

```javascript
const nextConfig = {
  output: 'export',
  basePath: '', // Remove basePath for custom domain
  images: {
    unoptimized: true,
  },
};
```

### Step 2: Add CNAME File

Create `public/CNAME` file with your domain:

```
hariomhomoeoclinic.com
```

### Step 3: Configure DNS

At your domain registrar, add these DNS records:

**For apex domain (hariomhomoeoclinic.com):**
```
A Record: 185.199.108.153
A Record: 185.199.109.153
A Record: 185.199.110.153
A Record: 185.199.111.153
```

**For www subdomain:**
```
CNAME Record: YOUR-USERNAME.github.io
```

### Step 4: Enable in GitHub

1. Go to repository **Settings** → **Pages**
2. Enter your custom domain
3. Check **"Enforce HTTPS"**
4. Wait 24 hours for DNS propagation

---

## 🆘 Troubleshooting

### Issue: 404 Page Not Found

**Solution**: Make sure GitHub Pages is set to use **GitHub Actions** as source, not branch.

### Issue: Styles Not Loading

**Solution**: Clear browser cache or try incognito mode.

### Issue: Build Failed

**Solution**: 
```bash
# Test build locally first
npm run build

# Check for errors
# Fix them, then push again
```

### Issue: Changes Not Showing

**Solution**: 
- Wait 2-3 minutes for deployment
- Hard refresh browser (Ctrl + Shift + R)
- Check Actions tab for build status

---

## 📊 Performance Tips

✅ GitHub Pages is served via CDN (fast worldwide)
✅ Images are optimized during build
✅ Gzip compression enabled automatically
✅ HTTP/2 enabled by default

---

## 🎉 Success!

Your website is now live and accessible worldwide for free!

**Next Steps:**
1. Share your website URL
2. Test on mobile devices
3. Update clinic information in `src/constants/data.ts`
4. Add Google Analytics (optional)

---

## 📱 Alternative Deployment Options

If you prefer other platforms:

### Vercel (Recommended for Next.js):
```bash
npm i -g vercel
vercel
```

### Netlify:
```bash
npm i -g netlify-cli
netlify deploy --prod
```

Both offer:
- One-click deployment
- Automatic HTTPS
- Global CDN
- Free tier available

---

## 📞 Need Help?

- **GitHub Pages Docs**: https://docs.github.com/en/pages
- **Next.js Static Export**: https://nextjs.org/docs/app/building-your-application/deploying/static-exports

---

**Happy Deploying! 🚀**
