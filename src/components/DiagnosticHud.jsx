import React, { useState, useEffect, useRef } from 'react';
import { isAudioEnabled, setAudioEnabled as saveAudioEnabled, playClick } from '../utils/audio';

const THEMES = [
  { id: 'oatmeal', name: 'OAT' },
  { id: 'slate', name: 'SLT' },
  { id: 'matrix', name: 'MTX' },
  { id: 'cyberpunk', name: 'CYB' },
  { id: 'dracula', name: 'DRC' },
  { id: 'steel', name: 'STL' }
];

export default function DiagnosticHud({ activeTheme, setActiveTheme }) {
  const [isMinimized, setIsMinimized] = useState(false);
  const [activeSection, setActiveSection] = useState('HERO');
  const [audioEnabled, setAudioState] = useState(() => isAudioEnabled());

  // High performance DOM Refs to avoid React state re-renders on fast events
  const mouseXRef = useRef(null);
  const mouseYRef = useRef(null);
  const fpsRef = useRef(null);
  const scrollRef = useRef(null);

  // Sync theme to root class
  useEffect(() => {
    document.documentElement.className = `theme-${activeTheme}`;
    document.documentElement.setAttribute('data-theme', activeTheme === 'oatmeal' ? 'light' : 'dark');
    localStorage.setItem('portfolio-theme', activeTheme);
  }, [activeTheme]);

  // Telemetry sensors
  useEffect(() => {
    if (isMinimized) return;

    const handleMouseMove = (e) => {
      if (mouseXRef.current) mouseXRef.current.textContent = `${e.clientX}px`;
      if (mouseYRef.current) mouseYRef.current.textContent = `${e.clientY}px`;
    };

    const handleScroll = () => {
      const scrolled = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.round((scrolled / maxScroll) * 100) : 0;
      if (scrollRef.current) scrollRef.current.textContent = `${pct}%`;
    };

    // FPS computation loop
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

    // Initial run
    handleScroll();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationId);
    };
  }, [isMinimized]);

  // Viewport tracking (Intersection Observer)
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const sections = ['hero', 'about', 'projects', 'chronology', 'sandbox'];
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
        { threshold: 0.2 }
      );
      observer.observe(el);
      observers.push({ observer, el });
    });

    return () => {
      observers.forEach(({ observer, el }) => {
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const toggleAudio = () => {
    const nextVal = !audioEnabled;
    setAudioState(nextVal);
    saveAudioEnabled(nextVal);
    if (nextVal) {
      setTimeout(() => playClick(), 50);
    }
  };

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
        <span ref={fpsRef} className="hud-stat-value">60 FPS</span>
      </div>
      <div className="hud-stat-row">
        <span>ACTIVE VIEWPORT:</span>
        <span className="hud-stat-value">#{activeSection}</span>
      </div>
      <div className="hud-stat-row">
        <span>AUDIO FEEDBACK:</span>
        <button
          onClick={toggleAudio}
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
            onClick={() => {
              setActiveTheme(theme.id);
              playClick();
            }}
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
