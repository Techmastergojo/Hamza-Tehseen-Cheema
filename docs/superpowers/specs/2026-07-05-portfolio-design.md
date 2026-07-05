# Design Document: Editorial Developer Portfolio & Resume

A premium, highly animated editorial-style portfolio and resume website designed for software houses. The site highlights full-stack web, mobile, and desktop capabilities, with a dedicated interactive DSA and Chess AI sandbox.

## 1. Design Tokens & Visual Theme

We use an **Editorial/Creative Dev** theme that feels like a premium print magazine (high contrast typography, clean borders, generous spacing, and rich micro-animations).

### 1.1 Typography
*   **Headings / Display:** `DM Serif Display` (Google Font)
*   **Body / UI:** `Inter` (Google Font)
*   **Code / Technical:** `JetBrains Mono` (Google Font)

### 1.2 Color Palette (Light & Dark Modes)

We implement a CSS variable theme toggle:

```css
:root {
  /* Light Mode (Oatmeal & Terracotta) */
  --bg-primary: #F4F0E8;        /* Warm canvas paper */
  --bg-secondary: #EBE6DC;      /* Slightly darker oatmeal */
  --text-primary: #1A1A1A;      /* Deep charcoal */
  --text-muted: #6E685E;        /* Warm slate-grey */
  --accent: #C2593F;            /* Burnt terracotta */
  --accent-hover: #A54B34;      /* Deep terracotta */
  --border: #D8D2C4;            /* Soft border rule */
  --shadow: rgba(0, 0, 0, 0.05) 0 4px 12px;
  
  --font-serif: 'DM Serif Display', serif;
  --font-sans: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

[data-theme="dark"] {
  /* Dark Mode (Obsidian & Soft Copper) */
  --bg-primary: #121212;        /* Deep obsidian */
  --bg-secondary: #1A1A1A;      /* Dark charcoal */
  --text-primary: #F4F0E8;      /* Paper-white */
  --text-muted: #9A958C;        /* Muted gold-grey */
  --accent: #D4AF37;            /* Soft copper/gold */
  --accent-hover: #BCA02C;      /* Darker copper/gold */
  --border: #2A2A2A;            /* Sharp charcoal border */
  --shadow: rgba(0, 0, 0, 0.3) 0 4px 12px;
}
```

## 2. Layout Structure

1.  **Header:** Minimal logo/branding ("Hamza") and a theme toggle button.
2.  **Hero:** Elegant serif headings, the **Multilingual Greeting Widget**, and links to projects/sandbox.
3.  **Developer Manifesto / Bio:** A double-column editorial layout sharing Hamza's journey: 16 years old, 9th grade, from Gujranwala, Pakistan, with hobbies in chess, coding, gaming, Japanese, and cycling.
4.  **DSA Sandbox:** Tabs for:
    *   **Sorting visualizer:** Bubble/Merge/Quick Sort with step controls and code highlighting.
    *   **Chess AI:** Mini-chess game with Minimax AI search diagnostics.
5.  **Projects & Timeline:** Interactive project showcases and interactive timeline of experience.
6.  **Footer:** Contact details and links.