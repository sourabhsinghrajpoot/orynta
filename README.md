# Orynta

Orynta is a digital studio website presenting web development, SaaS, and automation services. The homepage is composed from reusable sections for services, selected work, process, pricing, FAQs, testimonials, and contact.

## Built with

- Next.js App Router
- React 19 and TypeScript
- Tailwind CSS
- Framer Motion and GSAP for animation
- Lenis for smooth scrolling
- Three.js and React Three Fiber for 3D experiences
- Lucide React icons

## Getting started

### Requirements

- Node.js 20 or later
- npm

### Install and run

```bash
git clone https://github.com/sourabhsinghrajpoot/orynta.git
cd orynta
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

```bash
npm run dev    # Start the local development server
npm run lint   # Run ESLint
npm run build  # Create a production build
npm run start  # Serve the production build
```

## Project structure

```text
src/
  app/
    page.tsx                 # Composes the homepage sections
  components/
    sections/                # Navigation, hero, services, portfolio,
                             # process, pricing, FAQ, contact, and more
    site/                    # Shared page behaviour and transitions
    three/                   # 3D scene components
    ui/                      # Reusable interface components
```

## Homepage composition

The homepage currently brings together these sections:

1. Navigation and hero
2. Trusted-by content and services
3. Portfolio and process timeline
4. Why choose Orynta and testimonials
5. Pricing, FAQ, and contact
6. Footer

Shared site components provide smooth scrolling, cursor glow, and page transitions.

## Development notes

- Keep reusable page sections in `src/components/sections`.
- Keep shared site behaviour in `src/components/site`.
- Keep 3D scene work isolated in `src/components/three`.
- Run `npm run lint` and `npm run build` before merging changes.
- Do not commit local environment files, credentials, or private client information.

## License

No license has been added yet. All rights remain with the repository owner unless a license is added.
