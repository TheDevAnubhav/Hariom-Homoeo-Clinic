# Hariom Homoeo Clinic - Setup & Installation Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation Steps

1. **Install Dependencies**
```bash
npm install
```

2. **Run Development Server**
```bash
npm run dev
```

3. **Open in Browser**
Visit [http://localhost:3000](http://localhost:3000)

---

## 📂 Project Structure

```
HariomHomoeoClinic/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx         # Root layout with Header/Footer
│   │   ├── page.tsx           # Home page
│   │   ├── about/             # About page
│   │   ├── treatments/        # Treatments page
│   │   ├── appointment/       # Appointment booking
│   │   ├── contact/           # Contact page
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── ui/                # Reusable UI components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── textarea.tsx
│   │   │   ├── label.tsx
│   │   │   ├── section.tsx
│   │   │   └── container.tsx
│   │   └── layout/            # Layout components
│   │       ├── header.tsx     # Responsive header with navigation
│   │       └── footer.tsx     # Footer with links
│   ├── lib/                   # Utility functions
│   │   ├── utils.ts           # cn() helper for Tailwind
│   │   └── slot.tsx           # Slot implementation
│   ├── types/                 # TypeScript type definitions
│   │   └── index.ts
│   └── constants/             # Static data
│       └── data.ts            # Site config, treatments, testimonials
├── tailwind.config.ts         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
├── next.config.mjs            # Next.js configuration
├── package.json               # Dependencies
└── README.md                  # This file
```

---

## 🎨 Design System

### Color Palette

- **Healing Green** (Primary): Represents natural healing and wellness
  - `healing-50` to `healing-900`
- **Nature Beige** (Secondary): Calming, organic feel
  - `nature-50` to `nature-900`

### Typography

- **Headings**: Poppins (display font)
- **Body**: Inter (sans-serif)

### Components

All components follow atomic design principles:
- **Atoms**: Button, Input, Label
- **Molecules**: Card, Section, Container
- **Organisms**: Header, Footer
- **Templates**: Page layouts

---

## 🛠️ Key Features Implemented

### ✅ Home Page
- Hero section with CTA buttons
- Clinic introduction with statistics
- Expertise areas showcase
- Why choose us section
- Patient testimonials
- Call-to-action banner

### ✅ About Us Page
- Clinic story and history
- Statistics cards
- Treatment approach
- Mission and values

### ✅ Treatments Page
- Three specializations:
  - Women's Health
  - Skin & Hair Care
  - Veterinary Homoeopathy
- Benefits and conditions treated

### ✅ Appointment Booking
- Form with validation (React Hook Form + Zod)
- Fields: Name, Age, Email, Phone, Issue, Date, Time
- Success feedback
- Clinic hours sidebar
- Quick contact options

### ✅ Contact Page
- Contact information cards
- Google Maps embed
- Working hours
- Quick action buttons (Call, WhatsApp, Email)
- FAQ section

### ✅ Header & Navigation
- Sticky header with scroll effect
- Desktop navigation menu
- Mobile hamburger menu
- Active page indicator
- CTA buttons

### ✅ Footer
- Multiple columns with links
- Contact information
- Social media links
- Copyright notice

---

## 🎭 Animations

All sections use Framer Motion for smooth animations:
- Fade in on scroll
- Slide animations
- Hover effects
- Stagger animations for lists

---

## 📱 Responsive Design

The website is fully responsive:
- Mobile: Single column layouts
- Tablet: 2-column grids
- Desktop: 3-4 column grids
- Mobile-first approach

---

## ♿ Accessibility

- WCAG-compliant color contrast
- Keyboard navigation support
- Semantic HTML
- ARIA labels where needed
- Focus indicators

---

## 🔍 SEO Optimization

- Metadata for all pages
- Open Graph tags
- Semantic HTML structure
- Descriptive alt texts
- Structured headings (h1, h2, h3)

---

## 🚀 Production Deployment

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Deploy to Vercel (Recommended)

1. Push to GitHub
2. Connect to Vercel
3. Auto-deploy on push

### Deploy to Other Platforms

Compatible with:
- Vercel
- Netlify
- AWS Amplify
- Google Cloud Run
- Any Node.js hosting

---

## 📝 Customization Guide

### Update Clinic Information

Edit `src/constants/data.ts`:

```typescript
export const SITE_CONFIG = {
  name: "Your Clinic Name",
  phone: "+91 YOUR_PHONE",
  email: "your@email.com",
  // ...
};
```

### Update Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  healing: {
    500: "#your-primary-color",
    // ...
  }
}
```

### Add New Pages

1. Create folder in `src/app/your-page/`
2. Add `page.tsx` and optional `layout.tsx`
3. Add route to navigation in `src/constants/data.ts`

---

## 🧪 Testing

### Run Linter

```bash
npm run lint
```

### Type Checking

TypeScript will check types during build:

```bash
npm run build
```

---

## 📦 Dependencies

### Core
- Next.js 14+
- React 18+
- TypeScript

### UI & Styling
- Tailwind CSS
- Framer Motion
- Lucide React (icons)

### Forms
- React Hook Form
- Zod (validation)

### Utilities
- class-variance-authority
- clsx
- tailwind-merge

---

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Use different port
PORT=3001 npm run dev
```

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
```

### Type Errors

Check `tsconfig.json` paths are correct.

---

## 📞 Support

For issues or questions:
- Check documentation
- Review code comments
- Check Next.js documentation

---

## 📄 License

© 2026 Hariom Homoeo Clinic. All rights reserved.

This is a proprietary project built for Hariom Homoeo Clinic.

---

## 🎯 Performance Targets

- Lighthouse Score: 90+
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Mobile-friendly: 100/100

---

## 🔄 Future Enhancements

Potential additions:
- Blog section
- Patient portal
- Online payment
- Appointment management system
- Testimonial submission form
- Newsletter signup
- Multi-language support

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
