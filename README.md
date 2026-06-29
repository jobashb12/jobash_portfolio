# Jobash Ali - Professional Portfolio

A modern, fully responsive, and production-ready portfolio website for Jobash Ali, a Full Stack Software Engineer. Built with Next.js 16, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Responsive Design**: Fully responsive across all devices (mobile, tablet, desktop)
- **Dark/Light Mode**: Theme toggle with persistent storage
- **Smooth Animations**: Premium animations with Framer Motion
- **SEO Optimized**: Complete SEO setup with metadata, sitemap, and robots.txt
- **Performance Focused**: Optimized for Core Web Vitals (LCP < 2.5s, CLS = 0, INP < 200ms)
- **Accessibility**: Semantic HTML, ARIA labels, and keyboard navigation
- **Production Ready**: TypeScript strict mode, proper error handling, and best practices

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Geist (variable font)

## Project Structure

```
├── app/
│   ├── layout.tsx                 # Root layout with metadata
│   ├── page.tsx                   # Main page
│   ├── globals.css                # Global styles and theme
│   └── sitemap.ts                 # Dynamic sitemap for SEO
├── components/
│   ├── Navbar.tsx                 # Navigation bar with theme toggle
│   ├── Hero.tsx                   # Hero section with CTA
│   ├── About.tsx                  # About section with stats
│   ├── Skills.tsx                 # Skills and proficiency
│   ├── Experience.tsx             # Experience timeline
│   ├── Projects.tsx               # Featured projects
│   ├── Contact.tsx                # Contact methods and form
│   ├── Footer.tsx                 # Footer with links
│   └── ScrollToTop.tsx            # Scroll-to-top button
├── lib/
│   ├── data.ts                    # Centralized portfolio data
│   └── utils.ts                   # Utility functions
├── hooks/
│   ├── useTheme.ts               # Theme management hook
│   └── useScrollDirection.ts      # Scroll direction detection
├── public/
│   ├── og-image.png              # Open Graph image
│   ├── robots.txt                # SEO robots file
│   └── projects/                 # Project preview images
└── tailwind.config.ts            # Tailwind configuration
```

## Getting Started

### Prerequisites

- Node.js 18+ (pnpm, npm, or yarn)
- Git

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio
```

2. Install dependencies:
```bash
pnpm install
# or
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Start the development server:
```bash
pnpm dev
# or
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

### Update Personal Information

Edit `lib/data.ts` to update:
- Personal details (name, title, location, email, WhatsApp)
- Social media links
- About section
- Skills and experience
- Projects and their details
- Contact information

### Update Styling

The portfolio uses Tailwind CSS with custom theme tokens in `app/globals.css`:
- Primary colors: Blue accent (#3b82f6) and dark backgrounds (#0f172a)
- Responsive typography
- Custom animation utilities

### Add Your Resume

1. Place your resume PDF in `public/` folder (e.g., `public/Jobash_Resume.pdf`)
2. The download button in the Hero section will automatically use it

### Deploy

#### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

#### Other Platforms
- **Netlify**: Connect your GitHub repo and deploy with one click
- **Traditional Hosting**: Run `npm run build` and deploy the `.next` folder

## Performance

Current Web Vitals (measured on localhost):
- **TTFB**: 108.7ms
- **FCP**: 432ms
- **LCP**: 1576ms (Good - under 2.5s)
- **CLS**: 0.0 (Perfect)
- **INP**: Not applicable in this measurement

Optimizations implemented:
- Server-side rendering
- Code splitting
- Image optimization
- CSS-in-JS only where necessary
- Lazy loading for components
- Minified production builds

## Accessibility

- Semantic HTML5 structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus management
- Color contrast compliance
- Screen reader friendly

## SEO

- Meta tags and Open Graph configuration
- Dynamic sitemap generation
- robots.txt for search engine crawlers
- Structured data ready
- Mobile-friendly responsive design
- Fast performance metrics

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Development

### Scripts

```bash
pnpm dev        # Start development server
pnpm build      # Build for production
pnpm start      # Start production server
pnpm lint       # Run ESLint
```

### Code Quality

- TypeScript strict mode enabled
- ESLint configured for code standards
- Prettier for code formatting
- Tailwind CSS for consistent styling

## Contributing

This is a personal portfolio project. For suggestions or improvements, feel free to open an issue or pull request.

## License

MIT License - feel free to use this as a template for your own portfolio.

## Author

**Jobash Ali** - Full Stack Software Engineer
- Email: jobash@example.com
- WhatsApp: +92-XXX-XXXXXXX

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
