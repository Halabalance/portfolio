# Halabalance

A personal portfolio website built with React and Vite. It showcases who I am, my
accomplishments, the projects I'm working on, my interests, and how to get in touch —
wrapped in a set of custom-built animated components (an interactive WebGL shape grid,
scroll-reveal animations, count-up stats, and animated progress bars).

## Tech Stack

- **[React 19](https://react.dev/)** — UI library
- **[Vite 8](https://vite.dev/)** — dev server and build tooling
- **[React Router 7](https://reactrouter.com/)** — client-side routing
- **[GSAP](https://gsap.com/)** & **[motion](https://motion.dev/)** — animation
- **[OGL](https://github.com/oframe/ogl)** — lightweight WebGL (powers the interactive shape grid on the home page)
- **ESLint** — linting

## Pages

| Route              | Page             | What's there                                                              |
| ------------------ | ---------------- | ------------------------------------------------------------------------- |
| `/`                | Home             | Hero with an interactive WebGL shape grid and an intro card              |
| `/accomplishments` | Accomplishments  | Animated GPA/stat counters and skill progress bars                       |
| `/Projects`        | Projects         | Thumbnails for projects like DoorEye, Mukis, freelance work, and more    |
| `/interests`       | Interests        | Interest cards (OS, networking, homelabs, AI, security) and testimonials |
| `/contact`         | Contact          | Email and GitHub links                                                    |

## Project Structure

```
src/
├── main.jsx              # App entry point
├── App.jsx              # Router + layout (Navbar + routed pages)
├── pages/               # One folder per route (Home, Accomplishments, Projects, Interests, Contact)
└── components/          # Reusable, mostly custom-built components
    ├── AnimatedContent/ # Scroll-triggered reveal/slide animations
    ├── Card/            # Intro card on the home page
    ├── CountUp/         # Animated number counter
    ├── Footer/
    ├── Navbar/
    ├── ProgressBar/     # Animated skill progress bars
    ├── ShapeGrid/       # Interactive WebGL grid (OGL) on the hero
    └── Thumbnail/       # Project showcase card
public/                  # Static assets (project images, favicon, profile pictures)
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (18+ recommended)

### Install

```bash
npm install
```

### Development

Start the Vite dev server with hot module replacement:

```bash
npm run dev
```

### Other scripts

```bash
npm run build     # Production build into dist/
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint
```

## Deployment

The production build is a static bundle (`dist/`), so it can be served from any static
host. This site is self-hosted on a home server.
