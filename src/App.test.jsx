import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from './App';

describe('App Layout & Theme Switcher Integration', () => {
  it('renders all layout sections', () => {
    render(<App />);
    
    // Check navigation header
    expect(screen.getByText('HAMZA')).toBeDefined();
    
    // Check greeting hero
    expect(screen.getByRole('heading', { level: 1 })).toBeDefined();
    
    // Check manifesto biography
    expect(screen.getAllByText(/Gujranwala, Pakistan/i).length).toBeGreaterThan(0);
    
    // Check selected works section
    expect(screen.getByText(/Engineered artifacts & tools/i)).toBeDefined();
    
    // Check chronology section
    expect(screen.getByText(/Developmental timeline & milestones/i)).toBeDefined();
    
    // Check sandboxes section
    expect(screen.getAllByText(/Algorithmic sandboxes/i).length).toBeGreaterThan(0);
    
    // Check footer
    expect(screen.getByText(/LOC: GUJRANWALA, PAKISTAN/i)).toBeDefined();
  });

  it('toggles the global visual theme between light and dark', () => {
    // Clear localStorage to ensure starting condition
    localStorage.clear();
    
    render(<App />);
    
    const themeBtn = screen.getByTestId('theme-toggle');
    
    // Initially, it should be dark theme (default fallback)
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(themeBtn.textContent).toBe('DAY'); // Since it's dark theme, the button offers to switch to 'DAY' (light)
    
    // Click button to switch to light theme
    act(() => {
      fireEvent.click(themeBtn);
    });
    
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(themeBtn.textContent).toBe('NIGHT'); // Since it's light theme, the button offers to switch to 'NIGHT' (dark)
    expect(localStorage.getItem('theme')).toBe('light');
  });
});
