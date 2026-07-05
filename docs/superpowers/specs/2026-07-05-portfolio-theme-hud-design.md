# Design Spec: Multi-Theme Engine & Diagnostic HUD

**Date**: 2026-07-05
**Status**: APPROVED

## 1. Overview
The goal of this sub-project is to introduce a high-performance theme system (5 custom theme choices) and a real-time Diagnostic HUD overlay that displays live scroll, cursor, active viewport section, and rendering FPS telemetry.

---

## 2. Core Components

### A. Theme Engine (`src/index.css` & Global Hooks)
- Adds CSS variable blocks for 5 visual style themes:
  - `slate` (Default Slate/Blue dark mode)
  - `matrix` (Cathode-ray terminal green/black)
  - `cyberpunk` (Cyberpunk neon pink/amber/black)
  - `dracula` (High-contrast purple/pink/grey)
  - `steel` (Industrial steel blue/slate/coral)
- Theme activation is handled by changing the `className` of the main HTML wrapper (`document.documentElement.className = 'theme-...'`).
- Theme state is persisted in local storage.

### B. Diagnostic HUD (`src/components/DiagnosticHud.jsx`)
- Positioned floating at the bottom right corner of the screen.
- Collects:
  - Cursor X/Y position inside the viewport (updated via direct DOM ref manipulation on `mousemove` to prevent React re-render overhead).
  - Window Scroll progress percentage.
  - Live frame-rate calculation (calculated via `requestAnimationFrame` delta intervals).
  - Active Section matching (monitored via `IntersectionObserver` on major page anchors).
- Houses the Theme Selection buttons and a Sound Toggle button.
- Includes a toggle to collapse/minimize the panel.

---

## 3. Verification Plan
- **Build Verification**: Run `npm run build` to confirm zero compilation errors.
- **Unit Tests**: Add tests verifying:
  - Hud renders properly in expanded and minimized states.
  - Clicking theme selection buttons updates the document element's class name.
  - Section tracking registers updates appropriately.
