# 🚀 Quick Start Guide - Hariom Homoeo Clinic

## Prerequisites
- Node.js 18+ installed on your system
- npm (comes with Node.js)

---

## 🎯 Installation & Setup

### Step 1: Install Dependencies
Open terminal in project folder and run:

```bash
npm install
```

This will install all required packages (Next.js, React, Tailwind CSS, etc.)

---

### Step 2: Run Development Server

```bash
npm run dev
```

The website will start at: **http://localhost:3000**

---

### Step 3: Open in Browser

Open your browser and visit:
```
http://localhost:3000
```

---

## 📁 What You'll See

✅ **Home Page** - Complete with hero, expertise sections, testimonials
✅ **About Page** - Clinic story, approach, mission & values
✅ **Treatments Page** - All three specializations detailed
✅ **Appointment Page** - Booking form with validation
✅ **Contact Page** - Location, hours, contact options

---

## 🎨 Customization

### Update Clinic Information

Edit: `src/constants/data.ts`

```typescript
export const SITE_CONFIG = {
  name: "Hariom Homoeo Clinic",
  phone: "+91 98765 43210",  // ← Change this
  email: "contact@hariomhomoeoclinic.com",  // ← Change this
  whatsapp: "+919876543210",  // ← Change this
};
```

### Update Clinic Address & Hours

Same file (`src/constants/data.ts`):

```typescript
export const CONTACT_INFO: ContactInfo = {
  address: "Your clinic address here",  // ← Change this
  hours: {
    weekdays: "9:00 AM - 7:00 PM",  // ← Change this
    saturday: "9:00 AM - 5:00 PM",  // ← Change this
    sunday: "Closed",  // ← Change this
  },
};
```

---

## 🌐 Build for Production

When ready to deploy:

```bash
npm run build
```

Then start production server:

```bash
npm start
```

---

## 📦 Deploy to Vercel (Free & Easy)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Click "Deploy"
5. Done! Your site is live ✨

---

## 🆘 Troubleshooting

### "Port 3000 already in use"
```bash
# Kill process on port 3000 (Windows)
npx kill-port 3000

# Or use different port
PORT=3001 npm run dev
```

### "Module not found" errors
```bash
# Delete and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Type errors
Make sure you're in the project directory:
```bash
cd c:\Users\MiAn755\Desktop\Catalogue\HariomHomoeoClinic
```

---

## 📚 Additional Resources

- **Full Setup Guide**: See `SETUP.md`
- **Project Summary**: See `DELIVERABLES.md`
- **Main README**: See `README.md`

---

## ✨ Features Included

✅ Responsive design (mobile, tablet, desktop)
✅ Smooth animations
✅ Form validation
✅ SEO optimized
✅ Accessibility compliant
✅ Fast performance
✅ Modern UI/UX

---

## 🎉 You're All Set!

Your professional homoeopathic clinic website is ready!

**Happy coding!** 🏥💚
