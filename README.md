# Hanzla Ali - Graphic Design Portfolio

A modern, professional portfolio website for graphic designer Hanzla Ali. Built with Next.js 15, Tailwind CSS, and Framer Motion.

## Features

- 🎨 **Modern Design System** - Minimal, premium aesthetic aligned with current design trends
- 🌙 **Dark Mode Toggle** - Featured theme switcher (light/dark mode)
- 📱 **Fully Responsive** - Mobile-first design, works perfectly on all devices
- ⚡ **Fast Performance** - Optimized images, code splitting, edge caching ready
- ♿ **Accessibility** - WCAG AA standards, proper contrast, focus states
- 🎭 **Smooth Animations** - Subtle Framer Motion transitions
- 🔍 **SEO Ready** - Proper metadata, Open Graph images
- 📊 **Type Safe** - Full TypeScript implementation

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS + CSS Variables
- **Animations**: Framer Motion
- **Language**: TypeScript
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## Project Structure

```
src/
├── app/                 # Next.js pages and routes
├── components/
│   ├── layout/         # Header, Footer, Navigation
│   ├── sections/       # Hero, Services, Portfolio, etc.
│   ├── ui/            # Reusable UI components
│   └── common/        # SEO, Error boundaries
├── hooks/             # Custom React hooks
├── lib/               # Utilities and constants
├── styles/            # Global CSS and design tokens
└── types/             # TypeScript definitions
```

## Color System

### Light Mode
- Primary Background: `#F7F7F5`
- Secondary Background: `#FFFFFF`
- Primary Text: `#1C1C1C`
- Accent: `#2563EB`

### Dark Mode
- Primary Background: `#0F1115`
- Secondary Background: `#161A22`
- Primary Text: `#E5E7EB`
- Accent: `#2563EB` (same)

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Run development server:**
```bash
npm run dev
```

3. **Open in browser:**
Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm start
```

## Pages

- `/` - Homepage with hero, stats, featured work, about, services, testimonials
- `/about` - Full about page with design philosophy
- `/portfolio` - Portfolio grid with category filters
- `/portfolio/[slug]` - Individual project case study
- `/services` - Services overview
- `/blog` - Blog listing (ready for content)
- `/blog/[slug]` - Individual blog post
- `/contact` - Contact form and information

## Customization

### Change Designer Name
Edit in `src/lib/constants.ts`:
```typescript
export const SITE_METADATA = {
  title: 'Your Name - Graphic Designer',
  // ...
}
```

### Update Colors
Edit CSS variables in `src/styles/globals.css`:
```css
:root {
  --accent: #2563EB; /* Change accent color */
  /* ... */
}
```

### Add Projects
Add project data in `src/components/sections/FeaturedProjectsSection.tsx`:
```typescript
const FEATURED_PROJECTS = [
  // Add your projects here
]
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Vercel auto-deploys on push

### Environment Variables

Create `.env.local`:
```
# Add your environment variables here
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

## SEO Optimization

- Meta tags properly configured
- Open Graph images
- Structured data ready
- Mobile-friendly
- Fast page load times

## Accessibility

- Semantic HTML
- WCAG AA contrast compliance
- Focus states on all interactive elements
- Alt text for images
- Keyboard navigation support

## Performance

- Image optimization with Next.js Image component
- Code splitting and lazy loading
- CSS-in-JS for minimal bundle
- CSS variables for efficient theme switching

## Future Enhancements

- [ ] CMS Integration (Sanity/Contentful)
- [ ] Blog with tags and categories
- [ ] Case study animations
- [ ] Testimonial carousel
- [ ] Newsletter signup
- [ ] Analytics integration
- [ ] Form submission backend

## License

All rights reserved © 2026 Hanzla Ali

## Support

For issues or questions, please reach out at contact hanzlaasahfaque@gmail.com

---

**Built with ❤️ by Hanzla Ali**
