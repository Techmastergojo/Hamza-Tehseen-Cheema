import React, { useState, useEffect } from 'react';
import TerminalWidget from './TerminalWidget';

const GREETINGS = [
  "Hello",
  "Salam",
  "Bonjour",
  "Konnichiwa",
  "Ciao",
  "console.log('hello');"
];

export default function GreetingHero({ theme, setTheme }) {
  const [index, setIndex] = useState(0);
  const [isSettled, setIsSettled] = useState(false);
  const [fadeState, setFadeState] = useState('in'); // 'in' or 'out'
  const [time, setTime] = useState('');
  const [isTerminalActive, setIsTerminalActive] = useState(false);

  // Keep a live clock for Pakistan Time Zone (PKT)
  useEffect(() => {
    const updateTime = () => {
      const options = {
        timeZone: 'Asia/Karachi',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      setTime(new Date().toLocaleTimeString('en-US', options) + ' PKT');
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isSettled) return;

    // Time to display current greeting
    const displayTimer = setTimeout(() => {
      setFadeState('out');
      
      // Time to wait for fade out to complete before moving to next greeting
      const transitionTimer = setTimeout(() => {
        if (index < GREETINGS.length - 1) {
          setIndex(prev => prev + 1);
          setFadeState('in');
        } else {
          setIsSettled(true);
          setFadeState('in');
        }
      }, 150); // match transition duration in CSS

      return () => clearTimeout(transitionTimer);
    }, 600);

    return () => clearTimeout(displayTimer);
  }, [index, isSettled]);

  const handleReplay = () => {
    setIsSettled(false);
    setIndex(0);
    setFadeState('in');
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section container" id="hero">
      <div className="hero-grid">
        {/* Left Side: Active Terminal */}
        <div className="hero-card hero-main-card">
          <div className="terminal-header">
            <span className="terminal-dot red"></span>
            <span className="terminal-dot yellow"></span>
            <span className="terminal-dot green"></span>
            <span className="terminal-title">hamza@workspace:~</span>
          </div>
          <div className="hero-card-content">
            {isTerminalActive ? (
              <TerminalWidget 
                onExit={() => setIsTerminalActive(false)} 
                activeTheme={theme} 
                setActiveTheme={setTheme} 
              />
            ) : (
              <>
                <div className="hero-greeting-container">
                  {!isSettled ? (
                    <h1 className={`hero-greeting font-serif fade-${fadeState}`}>
                      {GREETINGS[index]}
                    </h1>
                  ) : (
                    <h1 className={`hero-greeting font-serif settled fade-in`} onClick={handleReplay} title="Click to replay greetings">
                      I'm Hamza.
                    </h1>
                  )}
                </div>
                <p className="hero-subheading mt-2">
                  A 16-year-old Full Stack Developer & DSA practitioner from Pakistan, crafting clean interfaces and elegant algorithms.
                </p>
                <div className="hero-ctas mt-4">
                  <button className="btn btn-primary" onClick={() => scrollToSection('sandbox')}>
                    Play in Sandbox
                  </button>
                  <button className="btn btn-outline" onClick={() => scrollToSection('about')}>
                    Read My Bio
                  </button>
                </div>
                <div 
                  className="terminal-cli-trigger mt-4 font-mono" 
                  style={{ fontSize: '11px', cursor: 'pointer', opacity: 0.6, borderTop: '1px dashed var(--border)', paddingTop: '10px' }}
                  onClick={() => setIsTerminalActive(true)}
                  title="Launch CLI shell"
                >
                  $ click to initialize interactive terminal session...
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right Side: Diagnostics Panel */}
        <div className="hero-card hero-telemetry-card">
          <div className="terminal-header">
            <span className="terminal-dot"></span>
            <span className="terminal-dot"></span>
            <span className="terminal-dot"></span>
            <span className="terminal-title">diagnostics.log</span>
          </div>
          <div className="telemetry-content">
            <div className="telemetry-row">
              <span className="label">LOC</span>
              <span className="value">Gujranwala, PK [32.18° N, 74.19° E]</span>
            </div>
            <div className="telemetry-row">
              <span className="label">TIME</span>
              <span className="value font-mono">{time || '00:00:00 PKT'}</span>
            </div>
            <div className="telemetry-row">
              <span className="label">STATUS</span>
              <span className="value status-pulse">Active | Vibe Coding</span>
            </div>
            <div className="telemetry-row">
              <span className="label">SYSTEM</span>
              <span className="value">React / Vite / Vanilla CSS</span>
            </div>
            <div className="telemetry-skills-section">
              <div className="telemetry-section-title">ENGINE METRICS</div>
              <div className="skill-gauge-row">
                <div className="skill-meta">
                  <span className="skill-name font-mono">React / UI Layout</span>
                  <span className="skill-val font-mono">95%</span>
                </div>
                <div className="gauge-track">
                  <div className="gauge-fill" style={{ width: '95%' }}></div>
                </div>
              </div>
              <div className="skill-gauge-row">
                <div className="skill-meta">
                  <span className="skill-name font-mono">Algorithms & DSA</span>
                  <span className="skill-val font-mono">88%</span>
                </div>
                <div className="gauge-track">
                  <div className="gauge-fill" style={{ width: '88%' }}></div>
                </div>
              </div>
              <div className="skill-gauge-row">
                <div className="skill-meta">
                  <span className="skill-name font-mono">Node.js / Systems</span>
                  <span className="skill-val font-mono">90%</span>
                </div>
                <div className="gauge-track">
                  <div className="gauge-fill" style={{ width: '90%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

