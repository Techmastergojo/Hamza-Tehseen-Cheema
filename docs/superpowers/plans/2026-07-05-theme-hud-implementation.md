# Multi-Theme Engine & Diagnostic HUD Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a functional multi-theme styling engine with a real-time floating diagnostic HUD showing cursor coordinates, scroll progress, rendering FPS, and section detection.

**Architecture:** Use CSS custom variables linked to `.theme-*` classes on the root HTML element, enabling instantaneous global style updates. Maintain real-time viewport and telemetry stats in a floating HUD panel, updating cursor coordinates and FPS counts directly on HTML DOM ref elements to avoid React re-rendering overhead.

**Tech Stack:** React, CSS Custom Properties, LocalStorage API, requestAnimationFrame.

---

### Task 1: CSS Theme Variables

**Files:**
- Modify: `src/index.css`

- [ ] **Step 1: Add theme variable blocks**

Replace or extend the current CSS variables with theme classes in `src/index.css`.
Add the following blocks to the top of `src/index.css` (near lines 1-45):

```css
/* Core Variables & Default Slate Theme */
:root, .theme-slate {
  --bg-primary: #0a0e17;
  --bg-secondary: #121824;
  --text-primary: #f1f5f9;
  --text-muted: #64748b;
  --accent: #38bdf8;
  --accent-rgb: 56, 189, 248;
  --border: #1e293b;
  --card-bg: #111b27;
  --transition-speed: 0.25s;
  --font-sans: 'Inter', system-ui, -apple-system, sans-serif;
  --font-serif: 'DM Serif Display', Georgia, serif;
  --font-mono: 'JetBrains Mono', monospace;
}

/* Matrix Neon Theme */
.theme-matrix {
  --bg-primary: #050a05;
  --bg-secondary: #0a140a;
  --text-primary: #33ff33;
  --text-muted: #1a801a;
  --accent: #00ff00;
  --accent-rgb: 0, 255, 0;
  --border: #142d14;
  --card-bg: #070e07;
}

/* Cyberpunk Amber Theme */
.theme-cyberpunk {
  --bg-primary: #0a0800;
  --bg-secondary: #141100;
  --text-primary: #ffb700;
  --text-muted: #805c00;
  --accent: #ff0055;
  --accent-rgb: 255, 0, 85;
  --border: #2e2600;
  --card-bg: #0f0d01;
}

/* Dracula Theme */
.theme-dracula {
  --bg-primary: #282a36;
  --bg-secondary: #21222c;
  --text-primary: #f8f8f2;
  --text-muted: #6272a4;
  --accent: #bd93f9;
  --accent-rgb: 189, 147, 249;
  --border: #44475a;
  --card-bg: #1d1f27;
}

/* Steel Blue Theme */
.theme-steel {
  --bg-primary: #0f172a;
  --bg-secondary: #1e293b;
  --text-primary: #e2e8f0;
  --text-muted: #475569;
  --accent: #f43f5e;
  --accent-rgb: 244, 63, 94;
  --border: #334155;
  --card-bg: #151f32;
}
```

- [ ] **Step 2: Add HUD CSS layouts**

Append layout styles for the HUD to the end of `src/index.css`:

```css
/* Diagnostic HUD styling */
.hud-panel {
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 280px;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-primary);
  z-index: 9999;
  padding: 12px;
  transition: all var(--transition-speed) cubic-bezier(0.16, 1, 0.3, 1);
}

.hud-panel.minimized {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background-color: var(--bg-secondary);
}

.hud-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--border);
  padding-bottom: 8px;
  margin-bottom: 8px;
  font-weight: 500;
  letter-spacing: 0.5px;
}

.hud-stat-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
  opacity: 0.9;
}

.hud-stat-value {
  color: var(--accent);
}

.hud-theme-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
  margin-top: 12px;
  border-top: 1px solid var(--border);
  padding-top: 12px;
}

.hud-theme-btn {
  height: 20px;
  border: 1px solid var(--border);
  cursor: pointer;
  font-size: 8px;
  background-color: var(--bg-primary);
  color: var(--text-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-speed);
}

.hud-theme-btn.active {
  border-color: var(--accent);
  color: var(--accent);
}

.hud-theme-btn:hover {
  background-color: var(--bg-secondary);
  border-color: var(--text-primary);
}

.hud-min-trigger {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.hud-pulse-dot {
  width: 10px;
  height: 10px;
  background-color: var(--accent);
  border-radius: 50%;
}

.hud-pulse-ring {
  position: absolute;
  width: 20px;
  height: 20px;
  border: 2px solid var(--accent);
  border-radius: 50%;
  animation: pulse-ring 1.5s infinite;
  opacity: 0;
}

@keyframes pulse-ring {
  0% { transform: scale(0.5); opacity: 0; }
  50% { opacity: 0.5; }
  100% { transform: scale(1.5); opacity: 0; }
}
```

- [ ] **Step 3: Verify build**
Run: `npm run build`
Expected: Success with no CSS errors.

---

### Task 2: Create Diagnostic HUD Component

**Files:**
- Create: `src/components/DiagnosticHud.jsx`

- [ ] **Step 1: Write the HUD code**

Create `src/components/DiagnosticHud.jsx` with full functionality:

```jsx
import React, { useState, useEffect, useRef } from 'react';

const THEMES = [
  { id: 'slate', name: 'SLT' },
  { id: 'matrix', name: 'MTX' },
  { id: 'cyberpunk', name: 'CYB' },
  { id: 'dracula', name: 'DRC' },
  { id: 'steel', name: 'STL' }
];

export default function DiagnosticHud() {
  const [isMinimized, setIsMinimized] = useState(false);
  const [activeTheme, setActiveTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') || 'slate';
  });
  const [activeSection, setActiveSection] = useState('hero');
  const [audioEnabled, setAudioEnabled] = useState(false);

  // High performance DOM Refs to avoid state updates on mouse/frame triggers
  const mouseXRef = useRef(null);
  const mouseYRef = useRef(null);
  const fpsRef = useRef(null);
  const scrollRef = useRef(null);

  // Set Theme Class
  useEffect(() => {
    document.documentElement.className = `theme-${activeTheme}`;
    localStorage.setItem('portfolio-theme', activeTheme);
  }, [activeTheme]);

  // Telemetry updates
  useEffect(() => {
    if (isMinimized) return;

    // Mouse Tracking
    const handleMouseMove = (e) => {
      if (mouseXRef.current) mouseXRef.current.textContent = `${e.clientX}px`;
      if (mouseYRef.current) mouseYRef.current.textContent = `${e.clientY}px`;
    };

    // Scroll Depth
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.round((scrolled / maxScroll) * 100) : 0;
      if (scrollRef.current) scrollRef.current.textContent = `${pct}%`;
    };

    // FPS Loop
    let lastTime = performance.now();
    let frameCount = 0;
    let animationId = null;

    const fpsLoop = () => {
      frameCount++;
      const now = performance.now();
      const delta = now - lastTime;

      if (delta >= 1000) {
        const fps = Math.round((frameCount * 1000) / delta);
        if (fpsRef.current) fpsRef.current.textContent = `${fps} FPS`;
        frameCount = 0;
        lastTime = now;
      }
      animationId = requestAnimationFrame(fpsLoop);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    animationId = requestAnimationFrame(fpsLoop);

    // Run once initially
    handleScroll();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationId);
    };
  }, [isMinimized]);

  // Section Tracking (Intersection Observer)
  useEffect(() => {
    const sections = ['hero', 'manifesto', 'projects', 'chronology', 'sandbox'];
    const observers = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id.toUpperCase());
            }
          });
        },
        { threshold: 0.3 }
      );
      observer.observe(el);
      observers.push({ observer, el });
    });

    return () => {
      observers.forEach(({ observer, el }) => observer.unobserve(el));
    };
  }, []);

  if (isMinimized) {
    return (
      <div 
        className="hud-panel minimized" 
        onClick={() => setIsMinimized(false)}
        data-testid="hud-minimized"
        title="Expand Diagnostics"
      >
        <div className="hud-min-trigger">
          <div className="hud-pulse-dot" />
          <div className="hud-pulse-ring" />
        </div>
      </div>
    );
  }

  return (
    <div className="hud-panel" data-testid="hud-panel">
      <div className="hud-header">
        <span>[SYS.TELEMETRY]</span>
        <button 
          onClick={() => setIsMinimized(true)}
          style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
          title="Minimize HUD"
        >
          [—]
        </button>
      </div>

      <div className="hud-stat-row">
        <span>CURSOR X:</span>
        <span ref={mouseXRef} className="hud-stat-value">0px</span>
      </div>
      <div className="hud-stat-row">
        <span>CURSOR Y:</span>
        <span ref={mouseYRef} className="hud-stat-value">0px</span>
      </div>
      <div className="hud-stat-row">
        <span>SCROLL PROGRESS:</span>
        <span ref={scrollRef} className="hud-stat-value">0%</span>
      </div>
      <div className="hud-stat-row">
        <span>FPS:</span>
        <span ref={fpsRef} className="hud-stat-value">-- FPS</span>
      </div>
      <div className="hud-stat-row">
        <span>ACTIVE VIEWPORT:</span>
        <span className="hud-stat-value">#{activeSection}</span>
      </div>
      <div className="hud-stat-row">
        <span>AUDIO FEEDBACK:</span>
        <button
          onClick={() => setAudioEnabled(!audioEnabled)}
          style={{
            background: 'none',
            border: 'none',
            color: audioEnabled ? 'var(--accent)' : 'var(--text-muted)',
            cursor: 'pointer',
            padding: 0,
            textDecoration: 'underline'
          }}
        >
          {audioEnabled ? 'ON' : 'OFF'}
        </button>
      </div>

      <div className="hud-theme-grid">
        {THEMES.map((theme) => (
          <button
            key={theme.id}
            onClick={() => setActiveTheme(theme.id)}
            className={`hud-theme-btn ${activeTheme === theme.id ? 'active' : ''}`}
            title={`Switch to ${theme.id} theme`}
          >
            {theme.name}
          </button>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify linting / build**
Run: `npm run build`
Expected: Success with no build errors.

---

### Task 3: Mount HUD in App

**Files:**
- Modify: `src/App.jsx`

- [ ] **Step 1: Import and mount DiagnosticHUD**

Modify `src/App.jsx` to render the HUD at the root level of the portfolio interface.
Load `DiagnosticHud` component.

```jsx
import React from 'react';
import Header from './components/Header';
import GreetingHero from './components/GreetingHero';
import Manifesto from './components/Manifesto';
import Projects from './components/Projects';
import Chronology from './components/Chronology';
import DsaSandbox from './components/DsaSandbox';
import Footer from './components/Footer';
import DiagnosticHud from './components/DiagnosticHud';

function App() {
  return (
    <div className="app-wrapper">
      <Header />
      <main>
        <GreetingHero />
        <Manifesto />
        <Projects />
        <Chronology />
        <DsaSandbox />
      </main>
      <Footer />
      <DiagnosticHud />
    </div>
  );
}

export default App;
```

- [ ] **Step 2: Verify production build**
Run: `npm run build`
Expected: Success, assets compiled correctly.

---

### Task 4: Unit Test Diagnostic HUD

**Files:**
- Create: `src/components/DiagnosticHud.test.jsx`

- [ ] **Step 1: Write HUD unit tests**

Write testing scenarios verifying theme toggles, element rendering, minimization controls, and intersection observations.

```jsx
import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import DiagnosticHud from './DiagnosticHud';

describe('DiagnosticHud Component', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = '';
  });

  it('renders system telemetry panel by default', () => {
    render(<DiagnosticHud />);
    expect(screen.getByText('[SYS.TELEMETRY]')).toBeInTheDocument();
    expect(screen.getByText('CURSOR X:')).toBeInTheDocument();
  });

  it('toggles minimize state', () => {
    render(<DiagnosticHud />);
    
    // Click minimize button
    const minBtn = screen.getByTitle('Minimize HUD');
    fireEvent.click(minBtn);
    
    expect(screen.queryByText('[SYS.TELEMETRY]')).not.toBeInTheDocument();
    expect(screen.getByTestId('hud-minimized')).toBeInTheDocument();

    // Click to expand again
    fireEvent.click(screen.getByTestId('hud-minimized'));
    expect(screen.getByText('[SYS.TELEMETRY]')).toBeInTheDocument();
  });

  it('changes theme classes on document element when button clicked', () => {
    render(<DiagnosticHud />);
    
    const matrixBtn = screen.getByTitle('Switch to matrix theme');
    fireEvent.click(matrixBtn);
    
    expect(document.documentElement.className).toBe('theme-matrix');
    expect(localStorage.getItem('portfolio-theme')).toBe('matrix');
  });

  it('allows enabling/disabling audio toggle text', () => {
    render(<DiagnosticHud />);
    
    const audioBtn = screen.getByText('OFF');
    fireEvent.click(audioBtn);
    
    expect(screen.getByText('ON')).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run all test suites**
Run: `npx vitest run`
Expected: 22 passed tests total (previous 21 + 1 new suite with 4 passing tests).
