import React, { useState } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import DiagnosticHud from './DiagnosticHud';

function DiagnosticHudWrapper() {
  const [theme, setTheme] = useState('slate');
  return <DiagnosticHud activeTheme={theme} setActiveTheme={setTheme} />;
}

describe('DiagnosticHud Component', () => {
  it('renders stats and theme switcher buttons', () => {
    render(<DiagnosticHudWrapper />);
    
    // Header check
    expect(screen.getByText('[SYS.TELEMETRY]')).toBeDefined();
    
    // Stats rows check
    expect(screen.getByText('CURSOR X:')).toBeDefined();
    expect(screen.getByText('CURSOR Y:')).toBeDefined();
    expect(screen.getByText('SCROLL PROGRESS:')).toBeDefined();
    expect(screen.getByText('FPS:')).toBeDefined();
    expect(screen.getByText('ACTIVE VIEWPORT:')).toBeDefined();
    expect(screen.getByText('AUDIO FEEDBACK:')).toBeDefined();
    
    // Themes grid check
    expect(screen.getByText('OAT')).toBeDefined();
    expect(screen.getByText('SLT')).toBeDefined();
    expect(screen.getByText('MTX')).toBeDefined();
    expect(screen.getByText('CYB')).toBeDefined();
    expect(screen.getByText('DRC')).toBeDefined();
    expect(screen.getByText('STL')).toBeDefined();
  });

  it('can be minimized and expanded', () => {
    render(<DiagnosticHudWrapper />);
    
    // Click minimize button
    const minBtn = screen.getByTitle('Minimize HUD');
    fireEvent.click(minBtn);
    
    // Check minimized layout is rendered
    expect(screen.queryByText('[SYS.TELEMETRY]')).toBeNull();
    const pulseTrigger = screen.getByTestId('hud-minimized');
    expect(pulseTrigger).toBeDefined();
    
    // Click to expand
    fireEvent.click(pulseTrigger);
    
    // HUD should be restored
    expect(screen.getByText('[SYS.TELEMETRY]')).toBeDefined();
  });
});
