# Ace9 — Premium Landing Page

A **modern, high-converting SaaS-style landing page** for Ace9, a digital education brand selling Class 9 exam-ready PDF notes (CBSE & Assam Board).

## Features

### 🎨 Premium Design
- **Tailwind CSS** for fast, responsive styling
- Subtle gradient backgrounds and soft shadows
- Clean, professional typography (Inter font)
- Color palette: Deep Navy (#0A1F44), Vibrant Yellow (#FFC107), Soft off-white (#F8FAFC)

### 📱 Fully Responsive
- Mobile-first design with Tailwind breakpoints
- Sticky header with smooth scrolling
- Mobile navigation toggle
- Sticky bottom "Buy Now" button on mobile (appears when scrolled past pricing)

### ✨ Interactive Features
- **Collapsible FAQ accordion** with smooth toggle animation
- **Sample modal** for preview (click "Download Free Sample")
- **Feature card hover animations** (scale + shadow effects)
- **Smooth scrolling** navigation links
- **Modern button hover effects** (lift effect, color change)

### 📊 High-Converting Sections
1. **Hero Section** — Gradient background, floating trust badge, large CTA buttons, trust line
2. **Social Proof** — Stats bar (500+ downloads, 4.8/5 rating, 2026 syllabus)
3. **Features** — 4 cards with hover animations (Short & Structured, Exam-Focused, NCERT Aligned, Quick Revision)
4. **Comparison Table** — Ace9 vs. Regular Notes (side-by-side feature comparison)
5. **Testimonials** — 3 cards with 5-star ratings and student quotes
6. **Pricing** — 3 tiers: Single Subject (₹199), Full Bundle (₹499 - highlighted as Most Popular), Free Sample
7. **FAQ** — 5 collapsible questions (typed vs handwritten, syllabus updates, PDF delivery, refunds, lifetime access)
8. **Footer** — Brand info, quick links, support, social links, copyright

## Files

- `index.html` — Semantic HTML with Tailwind CSS classes + inline configuration
- `styles.css` — Minimal custom CSS (accessibility, smooth scrolling, print styles)
- `script.js` — Enhanced JavaScript (mobile nav, FAQ accordion, modal, sticky button, year)
- `assets/logo.svg` — SVG logo placeholder

## How to View Locally

### Quick Start (Double-click)
```bash
# Simply open index.html in your default browser
open /Users/tawhid_laskar/Desktop/opensource/Ace9/index.html
```

### Using Live Server (Recommended)
```bash
# From VS Code: Install "Live Server" extension, then right-click index.html → "Open with Live Server"
# Or start a local Python server:
cd /Users/tawhid_laskar/Desktop/opensource/Ace9
python3 -m http.server 8000
# Visit: http://localhost:8000
```

## Customization

### Update Colors
Edit the Tailwind config in `<script>` tag in `index.html`:
```javascript
tailwind.config = {
  theme: {
    colors: {
      navy: '#0A1F44',      // Change deep blue
      yellow: '#FFC107',    // Change accent
      bg: '#F8FAFC',        // Change background
      // ...
    }
  }
}
```

### Replace Logo
- Update `assets/logo.svg` with your brand logo

### Wire Up Payments
- Replace `href="#"` in pricing buttons with actual payment URLs (Razorpay, Stripe, etc.)

### Add Real Testimonials
- Update student names, quotes, ratings in the testimonials section

### Customize FAQ
- Edit FAQ questions and answers in the `#faq` section

## Performance & Accessibility

✅ **Fast Loading** — Tailwind CSS CDN (minimal overhead)
✅ **Accessible** — Semantic HTML, ARIA labels, keyboard navigation
✅ **Mobile-Optimized** — Responsive breakpoints, touch-friendly buttons
✅ **Modern** — CSS Grid/Flexbox, no unnecessary animations
✅ **SEO-Ready** — Meta tags, semantic structure, proper heading hierarchy

## Browser Support

Works on all modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Notes

- The sample modal is a placeholder. Wire it up to real PDF or use `<iframe>` for PDF.js embed.
- Sticky mobile button automatically shows/hides based on scroll position.
- FAQ accordion opens/closes smoothly with icon toggle (+ to −).
- All hover effects use Tailwind's `transition` utilities.

## Next Steps

1. **Wire payments** — Connect "Buy Now" buttons to payment gateway
2. **Add analytics** — Track CTA clicks, conversion rate
3. **Optimize images** — Replace placeholder boxes with actual product/feature images
4. **Add email signup** — Newsletter form in hero or footer
5. **A/B test CTAs** — Test different button colors, copy, positions
