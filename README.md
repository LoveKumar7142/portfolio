# From Code to Intelligence

**Love Kumar · Software Engineer | Full Stack | Generative AI**

An interactive developer portfolio that follows the path from a neural network to an intelligent software system. Explore the architecture, try the simulations, or jump straight to the case studies and résumé.

![Desktop homepage in dark mode with the orange neural field beside Love Kumar’s name](docs/screenshots/hero.webp)

## Explore the portfolio

| Experience | What you can do |
| --- | --- |
| **Neural field** | Move the pointer to shift the 3D scene. Scroll to see the sphere resolve into four connected layers. |
| **Selected work** | Explore Stock Intelligence, the AI-Powered Consent Chatbot, and the Consent & Breach Management System through dedicated case studies. |
| **Engineering lab** | Run or step through RAG and MCP simulations to follow documents, context, and tool results. |
| **Technology map** | Select a skill category, inspect individual tools, and follow their links to related projects. |
| **Recruiter view** | Browse the career timeline, search verified experience and project details, and download the résumé. |

The engineering lab and enterprise workflows are simulations. The recruiter FAQ searches local portfolio content.

## Screenshots

**Engineering lab**  
![RAG simulation with vector search selected and the current stage output displayed](docs/screenshots/engineering-lab.webp)

**Mobile layout · Light theme**  
<img src="docs/screenshots/mobile-light.webp" alt="Mobile portfolio homepage in warm ivory light mode" width="300">

## Run locally

Use Node.js 22 and npm.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To test a production build locally, run:

```bash
npm run build
npm start
```

## Stack and structure

- **Next.js App Router, React, TypeScript, and Tailwind CSS** for the site and case study routes.
- **Three.js and React Three Fiber** for the neural scene, with a static fallback on mobile and when reduced motion is enabled.
- **GSAP ScrollTrigger, Lenis, and Motion** for scroll-driven transitions and interface motion.
- **`app/`** contains routes and metadata, **`components/`** contains interactive views, and **`lib/`** contains the verified content and simulation data.

## Deploy on Vercel

Import the GitHub repository as a Next.js project and deploy with the default build settings. The current site requires no database or API credentials. For a custom production domain, set `PORTFOLIO_SITE_URL` to its full HTTPS URL so social preview metadata uses the right origin. [Vercel’s Next.js deployment guide](https://vercel.com/docs/frameworks/full-stack/nextjs)

## Connect

[GitHub](https://github.com/LoveKumar7142) · [LinkedIn](https://in.linkedin.com/in/lovekumar912) · [LeetCode](https://leetcode.com/u/Love_Kumar2244)
