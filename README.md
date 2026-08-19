# EBN Infra — Premium Real Estate Website

A luxury real estate marketing site built with **React + Vite + Tailwind CSS + Framer Motion**.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  assets/logo.jpg        EBN Infra logo (extracted from the original site)
  data/content.js         All copy, project data, testimonials, FAQ, chatbot
                           knowledge base and image URLs — edit this file to
                           update site content without touching components
  components/
    Navbar.jsx             Sticky glass navigation, mobile menu
    Hero.jsx                Full-screen hero with animated stats
    About.jsx                Company profile, vision & mission
    WhyChoose.jsx            "Why EBN" animated icon grid
    Projects.jsx              Project cards with hover effects
    ConstructionQuality.jsx    Construction excellence section
    Safety.jsx                  Safety & compliance section
    Investment.jsx                Investment benefits list
    Testimonials.jsx               "Our Voices" carousel
    Gallery.jsx                     Masonry gallery + lightbox
    Amenities.jsx                    Amenity cards
    FAQ.jsx                           Animated accordion
    Contact.jsx                       Contact form + map + info
    Footer.jsx                         Site footer
    Chatbot.jsx                        Floating AI-style chat assistant
    BackToTop.jsx                       Back-to-top button
    Reveal.jsx                          Shared scroll-reveal wrapper
```

## Notes

- Imagery is royalty-free photography served from Unsplash via URL parameters
  in `src/data/content.js`. Swap any `img('photo-…')` id there to change a
  photo — no other code needs to change.
- The chatbot is a lightweight keyword-matching assistant (no external AI
  call) — its knowledge base lives in `chatKb` inside `content.js`.
- The contact form and newsletter signup are front-end only; wire them to
  your backend/CRM of choice by replacing the `onSubmit` handlers in
  `Contact.jsx` and `Footer.jsx`.
- Colors, type and spacing tokens are defined in `tailwind.config.js`.
