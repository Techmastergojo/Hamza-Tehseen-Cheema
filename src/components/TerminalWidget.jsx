import React, { useState, useEffect, useRef } from 'react';
import { playClick, playBeep, playTick, isAudioEnabled, setAudioEnabled } from '../utils/audio';

const COMMANDS = {
  help: 'Show list of available commands',
  neofetch: 'Display system info and specs',
  skills: 'Display technical skills chart',
  matrix: 'Trigger matrix rain visualizer',
  clear: 'Clear terminal output screen',
  theme: 'Switch theme (usage: theme [oatmeal|slate|matrix|cyberpunk|dracula|steel])',
  audio: 'Toggle feedback sounds (usage: audio [on|off])',
  exit: 'Close interactive terminal session'
};

const SKILLS_DATA = `
========================================
           TECHNICAL SKILLS
========================================
LANGUAGES   : JavaScript, TypeScript, HTML, CSS
FRONTEND    : React, Vite, CSS Modules, Tailwind
ALGORITHMS  : DSA (Arrays, Trees, Graphs, Sorting)
TOOLS       : Git, Vitest, npm, Web Audio API
INTERESTS   : Chess AI (Minimax), System Design
========================================`;

export default function TerminalWidget({ onExit, activeTheme, setActiveTheme }) {
  const [history, setHistory] = useState([
    { type: 'output', text: 'Hamza Interactive Shell v1.0.0' },
    { type: 'output', text: 'Type "help" for a list of available commands.' },
    { type: 'output', text: '' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [matrixActive, setMatrixActive] = useState(false);
  
  const terminalEndRef = useRef(null);
  const inputRef = useRef(null);
  const canvasRef = useRef(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (terminalEndRef.current && typeof terminalEndRef.current.scrollIntoView === 'function') {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history, matrixActive]);

  // Focus input on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  // Matrix rain effect animation loop
  useEffect(() => {
    if (!matrixActive || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Make canvas fill terminal
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = 200;

    const columns = Math.floor(canvas.width / 12);
    const yPositions = Array(columns).fill(0);

    let animationFrameId;

    const renderRain = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#00ff00';
      ctx.font = '10px monospace';

      for (let i = 0; i < yPositions.length; i++) {
        const char = String.fromCharCode(33 + Math.random() * 93);
        const x = i * 12;
        const y = yPositions[i];

        ctx.fillText(char, x, y);

        if (y > 100 + Math.random() * 10000) {
          yPositions[i] = 0;
        } else {
          yPositions[i] += 12;
        }
      }
      animationFrameId = requestAnimationFrame(renderRain);
    };

    renderRain();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [matrixActive]);

  const handleCommand = (e) => {
    if (e.key !== 'Enter') return;

    const trimmedInput = inputVal.trim();
    if (!trimmedInput) return;

    playClick();

    const parts = trimmedInput.split(' ');
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ');

    const newHistory = [...history, { type: 'prompt', text: trimmedInput }];

    switch (cmd) {
      case 'help':
        newHistory.push({
          type: 'output',
          text: Object.entries(COMMANDS)
            .map(([k, v]) => `  ${k.padEnd(12)} - ${v}`)
            .join('\n')
        });
        break;

      case 'neofetch':
        newHistory.push({
          type: 'output',
          text: `
   /\\_/\\    OS: HamzaOS v16.0
  ( o.o )   Age: 16 (Grade 9th)
   > ^ <    Loc: Gujranwala, Pakistan
  /     \\   Shell: React & WebAudio
  \\_|_|_/   Editor: VSCode
            CPU: Positional Logic
            RAM: Infinite Curiosity`
        });
        break;

      case 'skills':
        newHistory.push({ type: 'output', text: SKILLS_DATA });
        break;

      case 'matrix':
        setMatrixActive(true);
        newHistory.push({ type: 'output', text: 'Matrix rain sub-routine initialized. Type "clear" to abort rain.' });
        break;

      case 'clear':
        setMatrixActive(false);
        setHistory([]);
        setInputVal('');
        return;

      case 'theme':
        if (!arg) {
          newHistory.push({ type: 'output', text: 'Usage: theme [oatmeal|slate|matrix|cyberpunk|dracula|steel]' });
        } else {
          const themes = ['oatmeal', 'slate', 'matrix', 'cyberpunk', 'dracula', 'steel'];
          if (themes.includes(arg.toLowerCase())) {
            setActiveTheme(arg.toLowerCase());
            newHistory.push({ type: 'output', text: `Theme successfully shifted to: ${arg}` });
          } else {
            newHistory.push({ type: 'output', text: `Unknown theme: ${arg}. Select from: ${themes.join(', ')}` });
          }
        }
        break;

      case 'audio':
        if (!arg) {
          newHistory.push({ type: 'output', text: `Audio status: ${isAudioEnabled() ? 'ON' : 'OFF'}. Use "audio on" or "audio off" to change.` });
        } else if (arg.toLowerCase() === 'on') {
          setAudioEnabled(true);
          newHistory.push({ type: 'output', text: 'Tactile audio feedback enabled.' });
          setTimeout(() => playBeep(), 50);
        } else if (arg.toLowerCase() === 'off') {
          setAudioEnabled(false);
          newHistory.push({ type: 'output', text: 'Audio feedback muted.' });
        } else {
          newHistory.push({ type: 'output', text: 'Usage: audio [on|off]' });
        }
        break;

      case 'exit':
        onExit();
        return;

      default:
        playBeep();
        newHistory.push({ type: 'output', text: `Command not found: ${cmd}. Type "help" for a list of valid controls.` });
    }

    setHistory(newHistory);
    setInputVal('');
  };

  return (
    <div 
      className="terminal-shell" 
      onClick={() => inputRef.current && inputRef.current.focus()}
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '12px',
        lineHeight: '1.4',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        cursor: 'text'
      }}
    >
      <div 
        className="terminal-output" 
        style={{
          flex: '1',
          overflowY: 'auto',
          paddingRight: '4px',
          whiteSpace: 'pre-wrap',
          marginBottom: '8px',
          maxHeight: '180px'
        }}
      >
        {history.map((line, idx) => (
          <div key={idx} style={{ marginBottom: '4px' }}>
            {line.type === 'prompt' ? (
              <span>
                <span style={{ color: 'var(--accent)' }}>hamza@workspace:~ $</span> {line.text}
              </span>
            ) : (
              <span style={{ opacity: 0.95 }}>{line.text}</span>
            )}
          </div>
        ))}
        {matrixActive && (
          <canvas 
            ref={canvasRef} 
            style={{ 
              display: 'block', 
              width: '100%', 
              height: '100px', 
              marginTop: '8px', 
              borderRadius: '4px',
              border: '1px solid var(--border)' 
            }}
          />
        )}
        <div ref={terminalEndRef} />
      </div>

      <div 
        className="terminal-input-row" 
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          borderTop: '1px solid var(--border)',
          paddingTop: '8px'
        }}
      >
        <span style={{ color: 'var(--accent)', marginRight: '8px', fontWeight: 'bold' }}>
          hamza@workspace:~ $
        </span>
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={(e) => {
            setInputVal(e.target.value);
            playTick();
          }}
          onKeyDown={handleCommand}
          style={{
            flex: '1',
            background: 'none',
            border: 'none',
            outline: 'none',
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-mono)',
            fontSize: '12px'
          }}
          autoFocus
          aria-label="Terminal command input"
        />
      </div>
    </div>
  );
}
