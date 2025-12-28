---
name: RGB Color Picker App
overview: Build a mobile-first web app for RGB color selection with a two-dimensional gradient color picker, real-time touch interaction, URL-based color sharing, and Netlify deployment.
todos:
  - id: setup-project
    content: Initialize Vite + React + TypeScript project with Tailwind CSS and configure dark mode support
    status: completed
  - id: setup-shadcn
    content: Set up shadcn/ui components library and install Lucide React icons
    status: completed
    dependencies:
      - setup-project
  - id: color-utils
    content: Create color conversion utilities (HSL to RGB, RGB to HSL, coordinate to color mapping)
    status: completed
    dependencies:
      - setup-project
  - id: color-picker-component
    content: Build ColorPicker component with 2D gradient canvas and touch/drag event handlers
    status: completed
    dependencies:
      - color-utils
  - id: rgb-display-component
    content: Create RGBDisplay component using shadcn/ui to show read-only RGB values
    status: completed
    dependencies:
      - setup-shadcn
  - id: main-app
    content: Implement main App component with RGB state management and URL synchronization (read/write)
    status: completed
    dependencies:
      - color-picker-component
      - rgb-display-component
  - id: styling
    content: Apply mobile-first responsive styling with Tailwind, ensure gradient takes most of screen, RGB values below
    status: completed
    dependencies:
      - main-app
  - id: netlify-config
    content: Create netlify.toml with build settings and SPA redirect rules for deployment
    status: completed
    dependencies:
      - main-app
---

# RGB Color Picker Mobile Web Ap

p

## Overview

Create a mobile-first React web application for selecting RGB colors using a two-dimensional gradient interface. The app will sync selected colors with URL parameters for easy sharing.

## Architecture

```mermaid
flowchart TD
    A[User touches/drags gradient] --> B[Update RGB values]
    B --> C[Update URL params]
    B --> D[Display RGB components]
    E[Page load with URL params] --> F[Read RGB from URL]
    F --> G[Set initial color on gradient]
    G --> D
```



## Implementation Plan

### 1. Project Setup

- Initialize Vite + React + TypeScript project
- Configure Tailwind CSS with dark mode support (system preference)
- Set up shadcn/ui components library
- Install Lucide React for icons

### 2. Core Components

**Main App Component** (`src/App.tsx`)

- Manages RGB state and URL synchronization
- Handles touch/drag events for color selection
- Renders gradient area and RGB display

**Color Picker Gradient** (`src/components/ColorPicker.tsx`)

- Two-dimensional gradient canvas:
- X-axis: Hue (0-360°)
- Y-axis: Saturation/Brightness combination
- Touch and drag event handlers
- Converts touch position to RGB values

**RGB Display** (`src/components/RGBDisplay.tsx`)

- Shows R, G, B values as read-only numbers
- Uses shadcn/ui components for styling
- Responsive mobile layout

### 3. URL Synchronization

- Read RGB from URL query params on mount (e.g., `?r=255&g=128&b=64`)
- Update URL when color changes (using `URLSearchParams` and `history.pushState`)
- Handle browser back/forward navigation

### 4. Styling & Responsive Design

- Mobile-first Tailwind CSS
- Large gradient area taking ~80-90% of viewport height
- RGB values displayed below in clean, readable format
- Dark mode via `prefers-color-scheme` (no toggle needed)

### 5. Netlify Deployment

- Create `netlify.toml` configuration
- Add build script and publish directory
- Ensure proper routing for SPA (redirect rules)

## File Structure

```javascript
rgb-slider/
├── src/
│   ├── App.tsx                 # Main app with state & URL sync
│   ├── components/
│   │   ├── ColorPicker.tsx      # 2D gradient color picker
│   │   └── RGBDisplay.tsx      # RGB values display
│   ├── lib/
│   │   └── utils.ts            # Color conversion utilities (HSL to RGB, etc.)
│   └── main.tsx                # Entry point
├── public/
├── netlify.toml                # Netlify deployment config
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```



## Key Implementation Details

### Color Picker Algorithm

- Use HTML5 Canvas for gradient rendering
- Map touch coordinates to HSL color space:
- X position → Hue (0-360)
- Y position → Saturation (top=100%, bottom=0%) and Brightness (top=100%, bottom=0%)
- Convert HSL to RGB for display and URL

### Touch Interaction

- Support `touchstart`, `touchmove`, `touchend` events
- Also support mouse events for desktop testing
- Prevent default scrolling during drag

### URL Format

- Format: `?r=255&g=128&b=64`
- Default: `?r=128&g=128&b=128` (gray) if no params

## Dependencies

- `react`, `react-dom`
- `vite`
- `tailwindcss`, `autoprefixer`, `postcss`
- `lucide-react`
- `shadcn/ui` components (via `@radix-ui` primitives)
- `clsx`, `tailwind-merge` (for shadcn/ui)

## Testing Considerations

- Test touch interactions on mobile devices