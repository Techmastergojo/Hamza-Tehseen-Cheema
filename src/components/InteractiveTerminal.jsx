import React, { useState, useEffect, useRef, useCallback } from 'react';
import { playClick, playBeep, playTick } from '../utils/audio';

const BOOT_SEQUENCE = [
  { text: '[BOOT] Initializing kernel modules...', delay: 0 },
  { text: '[BOOT] Loading React v19.2.7 runtime...', delay: 400 },
  { text: '[BOOT] Mounting Vite HMR pipeline...', delay: 700 },
  { text: '[BOOT] Establishing Web Audio context...', delay: 950 },
  { text: '[BOOT] All systems operational.', delay: 1200 },
  { text: '', delay: 1400 },
  { text: 'Welcome to Hamza Interactive Shell v2.0', delay: 1500 },
  { text: 'Type "help" for available commands. Tab-complete supported.', delay: 1700 },
  { text: '', delay: 1800 },
];

const COMMANDS = {
  help:     'List all available commands',
  about:    'Display developer biography',
  neofetch: 'System specs & environment info',
  skills:   'Render technical proficiency chart',
  projects: 'Show project portfolio index',
  matrix:   'Toggle matrix digital rain effect',
  theme:    'Switch theme  →  theme <name>',
  whoami:   'Print current user identity',
  date:     'Display current date & time (PKT)',
  clear:    'Clear terminal buffer',
  exit:     'Minimize terminal session',
};

const COMMAND_NAMES = Object.keys(COMMANDS);

const NEOFETCH = `
    ╔══════════════════════════════════╗
    ║   ██╗  ██╗ █████╗ ███╗   ███╗   ║
    ║   ██║  ██║██╔══██╗████╗ ████║   ║
    ║   ███████║███████║██╔████╔██║   ║
    ║   ██╔══██║██╔══██║██║╚██╔╝██║   ║
    ║   ██║  ██║██║  ██║██║ ╚═╝ ██║   ║
    ║   ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝   ║
    ╚══════════════════════════════════╝
    OS ......... HamzaOS v16.0 (Vibe Edition)
    Host ....... Gujranwala, Punjab, Pakistan
    Shell ...... React 19 + Vite 8 + Vanilla CSS
    Terminal ... Web Audio Synth Terminal v2.0
    CPU ........ Algorithmic Reasoning Engine
    Memory ..... Infinite Curiosity (no swap)
    Uptime ..... Since 2010 (Grade 9th)
    Editor ..... VSCode + Gemini CLI
    Theme ...... Dynamic 6-palette engine`;

const SKILLS_CHART = `
┌─────────────────────────────────────────────┐
│            TECHNICAL PROFICIENCY            │
├─────────────────────────────────────────────┤
│  React / UI        ████████████████████ 95% │
│  JavaScript        ███████████████████░ 92% │
│  Node.js           ██████████████████░░ 90% │
│  Algorithms        █████████████████░░░ 88% │
│  TypeScript        ████████████████░░░░ 85% │
│  CSS / Design      ████████████████░░░░ 82% │
│  Git / DevOps      ███████████████░░░░░ 78% │
│  Chess AI          ██████████████░░░░░░ 75% │
└─────────────────────────────────────────────┘`;

const PROJECTS_LIST = `
┌──────────────────────────────────────────────────────┐
│  #   PROJECT              STACK           STATUS     │
├──────────────────────────────────────────────────────┤
│  1   Portfolio Terminal    React/Vite      ● LIVE    │
│  2   Chess AI Engine       Minimax/AB      ● LIVE    │
│  3   Sorting Visualizer    Canvas/Genr     ● LIVE    │
│  4   OS-Lang Compiler      Custom Parser   ◐ WIP     │
│  5   Apex Support AI       Supabase/LLM    ● LIVE    │
│  6   YouTube Shorts Bot    FFmpeg/Node     ◐ WIP     │
└──────────────────────────────────────────────────────┘`;

const ABOUT_TEXT = `
  ┌────────────────────────────────────────────────┐
  │  HAMZA — Full Stack Developer & DSA Enthusiast │
  ├────────────────────────────────────────────────┤
  │                                                │
  │  Age: 16  ·  Grade: 9th  ·  Loc: Pakistan     │
  │                                                │
  │  I build things that solve real problems.      │
  │  From chess engines that think in minimax      │
  │  trees, to sorting algorithms you can watch    │
  │  execute frame-by-frame, to this terminal      │
  │  you're typing in right now.                   │
  │                                                │
  │  I believe code should be transparent,         │
  │  interactive, and a little theatrical.         │
  │                                                │
  └────────────────────────────────────────────────┘`;

export default function InteractiveTerminal({ theme, setTheme }) {
  const [history, setHistory] = useState([]);
  const [inputVal, setInputVal] = useState('');
  const [matrixActive, setMatrixActive] = useState(false);
  const [isBooting, setIsBooting] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);

  const terminalEndRef = useRef(null);
  const inputRef = useRef(null);
  const canvasRef = useRef(null);
  const outputRef = useRef(null);

  // Boot sequence animation
  useEffect(() => {
    const timers = [];
    BOOT_SEQUENCE.forEach(({ text, delay }) => {
      const t = setTimeout(() => {
        setHistory(prev => [...prev, { type: 'system', text }]);
      }, delay);
      timers.push(t);
    });

    const bootDone = setTimeout(() => setIsBooting(false), 1900);
    timers.push(bootDone);

    return () => timers.forEach(clearTimeout);
  }, []);

  // Blinking cursor
  useEffect(() => {
    const blink = setInterval(() => setCursorVisible(v => !v), 530);
    return () => clearInterval(blink);
  }, []);

  // Auto scroll
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history, matrixActive]);

  // Focus input when terminal body is clicked
  const focusInput = useCallback(() => {
    if (inputRef.current) inputRef.current.focus();
  }, []);

  // Matrix rain
  useEffect(() => {
    if (!matrixActive || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const parent = canvas.parentElement;
    if (!parent) return;

    canvas.width = parent.clientWidth;
    canvas.height = 160;

    const columns = Math.floor(canvas.width / 14);
    const yPositions = Array(columns).fill(0);
    let frameId;

    const render = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#00ff41';
      ctx.font = '12px monospace';

      for (let i = 0; i < yPositions.length; i++) {
        const char = String.fromCharCode(0x30A0 + Math.random() * 96);
        ctx.fillText(char, i * 14, yPositions[i]);
        if (yPositions[i] > 100 + Math.random() * 8000) {
          yPositions[i] = 0;
        } else {
          yPositions[i] += 14;
        }
      }
      frameId = requestAnimationFrame(render);
    };
    render();
    return () => cancelAnimationFrame(frameId);
  }, [matrixActive]);

  // Tab completion
  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const partial = inputVal.trim().toLowerCase();
      if (partial) {
        const match = COMMAND_NAMES.find(c => c.startsWith(partial));
        if (match) {
          setInputVal(match);
          playTick();
        }
      }
      return;
    }

    if (e.key !== 'Enter') return;

    const trimmed = inputVal.trim();
    if (!trimmed) return;

    playClick();

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ');
    const next = [...history, { type: 'prompt', text: trimmed }];

    switch (cmd) {
      case 'help':
        next.push({
          type: 'output',
          text: '\n' + Object.entries(COMMANDS)
            .map(([k, v]) => `  ${k.padEnd(12)} ${v}`)
            .join('\n') + '\n'
        });
        break;

      case 'about':
        next.push({ type: 'output', text: ABOUT_TEXT });
        break;

      case 'neofetch':
        next.push({ type: 'output', text: NEOFETCH });
        break;

      case 'skills':
        next.push({ type: 'output', text: SKILLS_CHART });
        break;

      case 'projects':
        next.push({ type: 'output', text: PROJECTS_LIST });
        break;

      case 'matrix':
        if (matrixActive) {
          setMatrixActive(false);
          next.push({ type: 'system', text: '[SYS] Matrix rain deactivated.' });
        } else {
          setMatrixActive(true);
          next.push({ type: 'system', text: '[SYS] Matrix rain subroutine initialized. Run "matrix" again to stop.' });
        }
        break;

      case 'theme':
        if (!arg) {
          const themes = ['oatmeal', 'slate', 'matrix', 'cyberpunk', 'dracula', 'steel'];
          next.push({ type: 'output', text: `Active: ${theme}\nAvailable: ${themes.join(', ')}\nUsage: theme <name>` });
        } else {
          const themes = ['oatmeal', 'slate', 'matrix', 'cyberpunk', 'dracula', 'steel'];
          if (themes.includes(arg.toLowerCase())) {
            setTheme(arg.toLowerCase());
            next.push({ type: 'system', text: `[SYS] Theme shifted → ${arg.toLowerCase()}` });
            playBeep();
          } else {
            next.push({ type: 'error', text: `Unknown theme "${arg}". Available: ${themes.join(', ')}` });
          }
        }
        break;

      case 'whoami':
        next.push({ type: 'output', text: 'hamza — full-stack developer, 16, gujranwala, pakistan' });
        break;

      case 'date': {
        const now = new Date().toLocaleString('en-US', {
          timeZone: 'Asia/Karachi',
          weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
          hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
        });
        next.push({ type: 'output', text: now + ' PKT' });
        break;
      }

      case 'clear':
        setMatrixActive(false);
        setHistory([]);
        setInputVal('');
        return;

      case 'exit':
        setIsMinimized(true);
        setInputVal('');
        return;

      default:
        playBeep();
        next.push({ type: 'error', text: `bash: ${cmd}: command not found. Type "help" for available commands.` });
    }

    setHistory(next);
    setInputVal('');
  };

  if (isMinimized) {
    return (
      <section className="terminal-section container" id="terminal">
        <div className="section-label font-mono">~/hamza/terminal.sh</div>
        <div
          className="terminal-minimized-bar"
          onClick={() => { setIsMinimized(false); playClick(); }}
          title="Restore terminal session"
        >
          <span className="terminal-dot green"></span>
          <span className="font-mono" style={{ fontSize: '11px', opacity: 0.7 }}>
            hamza@workspace — terminal paused — click to restore
          </span>
        </div>
      </section>
    );
  }

  return (
    <section className="terminal-section container" id="terminal">
      <div className="section-label font-mono">~/hamza/terminal.sh</div>
      <div className="terminal-window">
        {/* Window chrome */}
        <div className="terminal-chrome">
          <div className="chrome-dots">
            <span className="terminal-dot red" onClick={() => setIsMinimized(true)} title="Minimize"></span>
            <span className="terminal-dot yellow" onClick={() => { setMatrixActive(false); setHistory([]); }} title="Clear"></span>
            <span className="terminal-dot green"></span>
          </div>
          <span className="chrome-title font-mono">hamza@workspace:~</span>
          <div className="chrome-status font-mono">
            <span className="status-indicator"></span>
            {matrixActive ? 'MATRIX' : 'READY'}
          </div>
        </div>

        {/* Terminal body */}
        <div className="terminal-body" onClick={focusInput}>
          {/* Scanline overlay */}
          <div className="terminal-scanlines"></div>

          {/* Output area */}
          <div className="terminal-output-area" ref={outputRef}>
            {history.map((line, idx) => (
              <div key={idx} className={`terminal-line terminal-line-${line.type}`}>
                {line.type === 'prompt' ? (
                  <>
                    <span className="prompt-user">hamza</span>
                    <span className="prompt-at">@</span>
                    <span className="prompt-host">workspace</span>
                    <span className="prompt-colon">:</span>
                    <span className="prompt-path">~</span>
                    <span className="prompt-dollar">$</span>
                    <span className="prompt-cmd">{line.text}</span>
                  </>
                ) : (
                  <span>{line.text}</span>
                )}
              </div>
            ))}

            {matrixActive && (
              <canvas
                ref={canvasRef}
                className="matrix-canvas"
              />
            )}
            <div ref={terminalEndRef} />
          </div>

          {/* Input line */}
          {!isBooting && (
            <div className="terminal-input-line" onClick={focusInput}>
              <span className="prompt-user">hamza</span>
              <span className="prompt-at">@</span>
              <span className="prompt-host">workspace</span>
              <span className="prompt-colon">:</span>
              <span className="prompt-path">~</span>
              <span className="prompt-dollar">$</span>
              <span className="terminal-typed-text font-mono">{inputVal}</span>
              <span className={`terminal-cursor ${cursorVisible ? 'visible' : ''}`}>▌</span>
              {/* Hidden input captures real keystrokes */}
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => { setInputVal(e.target.value); playTick(); }}
                onKeyDown={handleKeyDown}
                className="terminal-hidden-input"
                spellCheck={false}
                autoComplete="off"
                aria-label="Terminal command input"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
