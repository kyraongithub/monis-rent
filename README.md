# monis.rent - Workspace Designer

A highly interactive and visual Workspace Designer application built for digital nomads and startups renting office equipment in Bali. Instead of scrolling through traditional catalogs, users can visually construct their workspace and rent the entire setup.

## Project Overview

This project provides a modern, responsive, and game-like configurator for renting desks, chairs, and accessories. It emphasizes visual composition, smooth animations, and a polished user experience.

## Short Write-Up

- **Approach**: I focused on creating a highly visual, tactile user experience rather than a standard e-commerce grid. The layout prioritizes the real-time canvas configuration. Components were broken down logically into the canvas preview, the selection catalog, and the checkout summary for maintainability.
- **Tech Choices**: I chose **Next.js** for the robust App Router framework, **Tailwind CSS** for rapid styling, and **Zustand** for lightweight global state management (perfect for cross-component interactions like updating the canvas from the catalog). **Framer Motion** was critical for giving the UI a fluid, polished, and game-like feel through layout animations.
- **What I'd Improve with More Time**: I would implement 3D models (using Three.js/React Three Fiber) or real high-quality asset images instead of CSS-based shapes. I'd also add user authentication to save workspace configurations and integrate a real payment gateway (like Stripe) for the checkout flow.

## Live Demo

The live version of this application will be available at: **[monis-rent.kyraspace.com](https://monis-rent.kyraspace.com)**

## Tech Stack

- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel (Recommended)

## Architecture Explanation

- **`/app`**: Contains the main Next.js pages and layouts, assembling the overall UI.
- **`/components/workspace`**: The core `VisualCanvas` component which uses absolute positioning and Framer Motion to visualize the user's workspace in real-time.
- **`/components/catalog`**: The tabbed interface allowing users to select desks, chairs, and accessories.
- **`/components/checkout`**: The sticky/floating panel calculating total costs and displaying the "Rent Your Setup" CTA.
- **`/store`**: Zustand store (`useWorkspaceStore.ts`) managing application state and providing global actions for selecting items.
- **`/lib`**: Utility functions (`cn` for class merging) and mock inventory data (`data.ts`).

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository_url>
   cd desent-test
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## How to Run Locally

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Future Improvements

- Add 3D models or real product images to the Visual Canvas.
- Implement real backend integration and a checkout process (e.g., Stripe).
- Include dark/light mode toggle.
- Add user accounts and saved workspace configurations.

## IMPORTANT NOTE FOR COLLABORATION

Please make sure to add `desent-bot` as a GitHub collaborator to this repository. The required access level for the bot is **"Read"**.
