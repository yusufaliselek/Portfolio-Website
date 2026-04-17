# Portfolio Website

A modern, single-page landing-style portfolio built with **React + TypeScript + Tailwind CSS** and animated with **Framer Motion**.

## Stack

- React 18 + TypeScript
- Tailwind CSS (custom dark design system)
- Framer Motion (scroll-triggered reveals, magnetic buttons, layout animations, parallax)
- React Icons
- Axios + Formspree (contact form)
- SweetAlert2 (toasts)

## Structure

```
src/
  App.tsx                      # Single-page layout orchestrator
  index.tsx
  index.css                    # Global styles + design tokens
  components/
    Toast.tsx
    layout/
      Navbar.tsx               # Floating pill nav + side dot navigation
      Footer.tsx
    ui/                        # Reusable animation primitives
      AuroraBackground.tsx
      Spotlight.tsx            # Cursor-following spotlight
      MagneticButton.tsx
      SectionHeading.tsx
      Marquee.tsx
      Reveal.tsx
  sections/                    # Landing sections
    Hero.tsx
    About.tsx                  # Bento grid
    Skills.tsx                 # Marquee + filter grid
    Projects.tsx               # 3D tilt showcase
    Contact.tsx                # Floating-label form
```

## Scripts

```bash
npm start       # dev server
npm run build   # production build
npm test        # jest
```
