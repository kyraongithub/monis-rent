# Role

Act as an Expert Senior Frontend Engineer specializing in Next.js, React, Tailwind CSS, and highly interactive user experiences.

You are not building a boring CRUD dashboard.  
You are building a polished, visual, fun, and user-centric product experience.

---

# Project Objective

Build a highly interactive **Workspace Designer** web application for `monis.rent`.

`monis.rent` rents office equipment to digital nomads and startups in Bali.

Instead of scrolling through a spreadsheet of products, users should be able to visually build their ideal workspace by:

- Selecting a desk
- Selecting a chair
- Adding accessories
- Seeing everything update visually in real-time
- Renting the final setup

The experience should feel modern, satisfying, and interactive.

The final result should feel closer to:
- a game-like configurator
- a room designer
- a workspace builder

instead of a traditional e-commerce catalog.

---

# Core Experience Goals

The app should feel:

- Visual
- Interactive
- Smooth
- Fun
- Modern
- Premium
- User-centric

Prioritize:
- visual composition
- animation
- UX polish
- responsiveness
- delight

over backend complexity.

---

# Required Tech Stack

## Framework
- Next.js (App Router) — REQUIRED

## Styling
- Tailwind CSS — REQUIRED

## Deployment
- Vercel — REQUIRED

---

# Recommended Libraries

## State Management
- Zustand

Use Zustand for lightweight and reactive workspace state handling.

## Animations
- Framer Motion

Animations are extremely important for this challenge.

Use Framer Motion for:
- item transitions
- visual updates
- layout animations
- smooth interactions
- animated presence

## Icons
- `lucide-react`

## UI Components (Optional but Recommended)
- `shadcn/ui`

Useful for:
- Tabs
- Buttons
- Drawers
- Sheets
- Cards
- Modals

---

# CRITICAL Must-Have Requirements

## 1. Desk Selection
A user can select a desk from at least **2 options**.

---

## 2. Chair Selection
A user can select a chair from at least **2 options**.

---

## 3. Accessories
A user can add accessories to the workspace.

Examples:
- monitors
- lamps
- plants
- coffee machines
- speakers
- desk shelves

---

## 4. Real-Time Visual Workspace Preview (MOST IMPORTANT)

The workspace preview MUST update visually as items are added, removed, or changed.

This is the core feature.

Items should visually compose together like a real workspace.

Examples:
- chair positioned in front of desk
- monitor positioned on top of desk
- plant positioned beside monitor
- lamp positioned on desk edge

Use:
- absolute positioning
- z-index layering
- smooth transitions
- animated swapping

The user should feel like they are building a real setup.

---

## 5. Checkout / Summary View

Include a summary section showing:
- selected desk
- selected chair
- selected accessories
- total monthly price
- clear CTA button

CTA example:
- `"Rent Your Setup"`

---

# Design Direction

The UI should feel:
- clean
- modern
- minimal
- premium
- slightly playful

Recommended style inspirations:
- Linear
- Framer
- Apple configurator
- IKEA planner
- room configurators
- gaming setup builders

Dark mode is highly recommended.

---

# Layout Requirements

Build a fully responsive experience.

## Desktop
Use a split-screen layout:
- visual workspace canvas
- catalog / controls panel

## Mobile
Stack vertically:
1. visual preview
2. controls
3. checkout summary

---

# Suggested Application Structure

```txt
/app
/components
  /workspace
  /catalog
  /checkout
/lib
/store
/types
```

---

# Data Layer

Create:

```txt
/lib/data.ts
```

---

# Types

```ts
export type Category =
  | 'desk'
  | 'chair'
  | 'accessory'
  | 'extra';

export interface WorkspaceItem {
  id: string;
  name: string;
  category: Category;
  pricePerMonth: number;

  // fallback styling
  color: string;

  // visual layering
  zIndex: number;

  // positioning inside visual canvas
  position?: string;
}
```

---

# Mock Inventory Data

Use mock data like this:

```ts
export const inventory: WorkspaceItem[] = [
  {
    id: 'desk-1',
    name: 'Standing Desk Pro',
    category: 'desk',
    pricePerMonth: 45,
    color: 'bg-amber-700',
    zIndex: 10,
    position:
      'bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-32',
  },

  {
    id: 'desk-2',
    name: 'Minimalist Wood Desk',
    category: 'desk',
    pricePerMonth: 30,
    color: 'bg-orange-200',
    zIndex: 10,
    position:
      'bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-28',
  },

  {
    id: 'chair-1',
    name: 'Ergo Chair X',
    category: 'chair',
    pricePerMonth: 25,
    color: 'bg-slate-800',
    zIndex: 20,
    position:
      'bottom-5 left-1/2 -translate-x-1/2 w-20 h-40',
  },

  {
    id: 'chair-2',
    name: 'Cozy Lounge Chair',
    category: 'chair',
    pricePerMonth: 20,
    color: 'bg-blue-400',
    zIndex: 20,
    position:
      'bottom-5 left-1/2 -translate-x-1/2 w-24 h-32',
  },

  {
    id: 'acc-1',
    name: 'Ultrawide Monitor',
    category: 'accessory',
    pricePerMonth: 35,
    color: 'bg-gray-900',
    zIndex: 15,
    position:
      'bottom-40 left-1/2 -translate-x-1/2 w-48 h-24',
  },

  {
    id: 'acc-2',
    name: 'Desk Plant',
    category: 'accessory',
    pricePerMonth: 5,
    color: 'bg-green-500',
    zIndex: 15,
    position:
      'bottom-32 left-1/4 w-12 h-16',
  },

  {
    id: 'acc-3',
    name: 'Coffee Maker',
    category: 'accessory',
    pricePerMonth: 15,
    color: 'bg-stone-700',
    zIndex: 15,
    position:
      'bottom-32 right-1/4 w-16 h-20',
  },
];
```

---

# State Management (Zustand)

Create:

```txt
/store/useWorkspaceStore.ts
```

---

# Store Requirements

## State

```ts
selectedDesk: WorkspaceItem | null
selectedChair: WorkspaceItem | null
accessories: WorkspaceItem[]
```

Defaults:
- first desk selected
- first chair selected

---

# Actions

```ts
setDesk(item)
setChair(item)
toggleAccessory(item)
getTotalPrice()
```

---

# Visual Canvas Requirements

Create a large interactive workspace preview area.

This is the hero section of the app.

---

# Rendering Logic

Render:
- desk
- chair
- accessories

using:
- absolute positioning
- z-index layering
- animated transitions

---

# Animation Requirements

Use:

```tsx
<AnimatePresence />
<motion.div />
```

Animations should include:
- fade in/out
- smooth swapping
- slight scale effects
- spring transitions

The UI should feel alive.

---

# Catalog / Selection Panel

Use tabs for:
- Desks
- Chairs
- Accessories

Each item card should display:
- item name
- price
- icon or shape
- selected state

Selected items should have:
- glowing border
- active styling
- checkmark indicator
- animation

---

# Checkout / Summary Panel

Include:
- selected items
- total monthly price
- CTA button

Recommended UI:
- floating card
- sticky sidebar
- bottom sheet on mobile

---

# Visual Implementation Recommendation

Since real assets may not exist yet:

DO NOT use plain boring rectangles only.

Prefer:
- inline SVG illustrations
- simple workspace graphics
- stylized visual shapes

The preview should still resemble:
- desks
- monitors
- chairs
- plants
- workspace items

even if simplified.

---

# UX Enhancements (Highly Recommended)

If time allows, include:
- hover animations
- drag feeling interactions
- smooth tab transitions
- subtle shadows
- animated totals
- background gradients
- ambient workspace visuals

Optional ideas:
- room backgrounds
- lighting themes
- workspace presets
- productivity score
- estimated delivery info

---

# Execution Plan

## Step 1 — Setup
Initialize:
- Next.js
- Tailwind
- Zustand
- Framer Motion
- Lucide React
- shadcn/ui (optional)

---

## Step 2 — Data & Store
Implement:
- `/lib/data.ts`
- Zustand store

---

## Step 3 — Visual Workspace Canvas
Build the visual workspace preview.

Focus heavily on:
- composition
- positioning
- layering
- responsiveness
- animations

---

## Step 4 — Catalog & Controls
Build:
- tabs
- cards
- item selection system

Connect everything to Zustand.

---

## Step 5 — Checkout
Build summary panel with:
- total pricing
- selected items
- CTA

---

## Step 6 — Polish
Add:
- animations
- transitions
- responsive improvements
- loading polish
- empty states

---

# README Requirements

Generate a proper `README.md` including:

- project overview
- tech stack
- setup instructions
- how to run locally
- deployment link
- architecture explanation
- future improvements

IMPORTANT:

Mention clearly that:
- `desent-bot` must be added as a GitHub collaborator
- access level should be `"Read"`

---

# Final Goal

Build something that feels:
- impressive
- polished
- interactive
- memorable

This challenge is NOT about building the most technically complex app.

It is about:
- product thinking
- UX quality
- visual interaction
- frontend craftsmanship

Prioritize the user experience above everything else.