# Nike Sneaker Showcase

A premium, animated sneaker showcase website built with `React`, `Vite`, `Tailwind CSS`, and `GSAP`.

This project is designed as a **freelancing portfolio piece** to demonstrate modern frontend skills: responsive layouts, motion design, accessibility, and conversion-focused UI.

## Live Experience

- Animated hero section with product carousel
- Feature storytelling sections with high-impact visuals
- New drops cards with add-to-cart actions
- Interactive FAQ accordion
- Fully responsive navbar + mobile menu
- Functional cart drawer with quantity management and subtotal

## Production-Ready Highlights

- Responsive mobile-first behavior across core sections
- Accessibility improvements (`aria-*`, focus-visible states, semantic controls)
- SEO and social preview metadata (`description`, OG tags, Twitter tags)
- Smooth section-based navigation (`#home`, `#features`, `#drops`, `#faq`, `#contact`)
- Cart persistence via `localStorage`
- Loader seen-once behavior via `sessionStorage`
- Build verified with `npm run build`

## Tech Stack

- `React 19`
- `Vite 8`
- `Tailwind CSS 4`
- `GSAP` + `@gsap/react`
- `Remix Icon`

## Project Structure

```txt
src/
  components/
    Navbar.jsx
    HeroSection.jsx
    ShoesDetails.jsx
    NewDrops.jsx
    FaqSection.jsx
    CartDrawer.jsx
    Footer.jsx
    Loader.jsx
  App.jsx
  main.jsx
  index.css
public/
  images/
```

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Run development server

```bash
npm run dev
```

### 3) Create production build

```bash
npm run build
```

### 4) Preview production build locally

```bash
npm run preview
```

## Deployment

This app is ready to deploy on:

- Vercel
- Netlify
- Cloudflare Pages

Use the default settings:

- Build command: `npm run build`
- Output directory: `dist`

## Freelancing Showcase Notes

If you are presenting this to clients, focus on:

- Motion-driven storytelling with performance-conscious structure
- Strong responsive behavior and touch UX
- Accessible interactions and keyboard support
- Real micro-commerce behavior (cart updates + persistence)
- Clean, maintainable component architecture

## License

This project is for educational and portfolio showcase purposes.
