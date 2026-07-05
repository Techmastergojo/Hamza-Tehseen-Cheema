import React, { useState, useEffect } from 'react';
import GreetingHero from './components/GreetingHero';
import InteractiveTerminal from './components/InteractiveTerminal';
import Manifesto from './components/Manifesto';
import Projects from './components/Projects';
import Chronology from './components/Chronology';
import DsaSandbox from './components/DsaSandbox';
import DiagnosticHud from './components/DiagnosticHud';
import { playClick } from './utils/audio';

function App() {
  const [theme, setTheme] = useState(() => {
    const savedPortfolioTheme = localStorage.getItem('portfolio-theme');
    if (savedPortfolioTheme) return savedPortfolioTheme;
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') return 'oatmeal';
    return 'slate';
  });

  useEffect(() => {
    document.documentElement.className = `theme-${theme}`;
    const mappedTheme = theme === 'oatmeal' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', mappedTheme);
    localStorage.setItem('theme', mappedTheme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    playClick();
    setTheme((prev) => (prev === 'oatmeal' ? 'slate' : 'oatmeal'));
  };

  return (
    <div className="portfolio-app">
      {/* Editorial Navigation */}
      <header className="global-header">
        <div className="container header-container">
          <div className="logo font-serif">
            HAMZA <span className="logo-accent">// 16</span>
          </div>
          <nav className="nav-links font-mono">
            <a href="#terminal">TERMINAL</a>
            <a href="#about">BIO</a>
            <a href="#projects">PROJECTS</a>
            <a href="#chronology">CHRONOLOGY</a>
            <a href="#sandbox">SANDBOX</a>
          </nav>
          <button
            onClick={toggleTheme}
            className="theme-switcher font-mono"
            aria-label="Toggle visual theme"
            data-testid="theme-toggle"
          >
            {theme === 'oatmeal' ? 'NIGHT' : 'DAY'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <GreetingHero theme={theme} setTheme={setTheme} />
        <InteractiveTerminal theme={theme} setTheme={setTheme} />
        <Manifesto />
        <Projects />
        <Chronology />
        <DsaSandbox />
      </main>

      {/* Editorial Footer */}
      <footer className="global-footer">
        <div className="container footer-container">
          <div className="footer-meta font-mono">
            <span>LOC: GUJRANWALA, PAKISTAN</span>
            <span>GRADE: 9TH STANDARD</span>
          </div>
          <div className="footer-center font-serif">
            Hamza &copy; {new Date().getFullYear()}
          </div>
          <div className="footer-links font-mono">
            <a href="https://github.com/hamza" target="_blank" rel="noopener noreferrer">GITHUB</a>
            <span>/</span>
            <a href="mailto:hamza@example.com">EMAIL</a>
          </div>
        </div>
      </footer>

      <DiagnosticHud activeTheme={theme} setActiveTheme={setTheme} />
    </div>
  );
}

export default App;
