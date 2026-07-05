import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Manifesto from './Manifesto';

describe('Manifesto Component', () => {
  it('renders bio details correctly', () => {
    render(<Manifesto />);
    
    // Check that important bio info is rendered
    expect(screen.getByText(/Gujranwala, Pakistan/)).toBeDefined();
    expect(screen.getByText(/9th Standard/)).toBeDefined();
    expect(screen.getByText(/16-year-old/)).toBeDefined();
  });

  it('renders all hobby buttons', () => {
    render(<Manifesto />);
    
    const codingBtn = screen.getByRole('button', { name: /Show details for Coding/ });
    const chessBtn = screen.getByRole('button', { name: /Show details for Chess/ });
    const gamingBtn = screen.getByRole('button', { name: /Show details for Gaming/ });
    const japaneseBtn = screen.getByRole('button', { name: /Show details for Japanese/ });
    const cyclingBtn = screen.getByRole('button', { name: /Show details for Cycling/ });
    const badmintonBtn = screen.getByRole('button', { name: /Show details for Badminton/ });

    expect(codingBtn).toBeDefined();
    expect(chessBtn).toBeDefined();
    expect(gamingBtn).toBeDefined();
    expect(japaneseBtn).toBeDefined();
    expect(cyclingBtn).toBeDefined();
    expect(badmintonBtn).toBeDefined();
  });

  it('updates card text when clicking a hobby button', () => {
    render(<Manifesto />);
    
    // Initially active should be "Coding"
    const cardEl = screen.getByTestId('hobby-card');
    expect(cardEl.textContent).toContain('Code & Algorithms');
    expect(cardEl.textContent).toContain('Building frontend, backend, mobile');

    // Click "Chess" button
    const chessBtn = screen.getByRole('button', { name: /Show details for Chess/ });
    fireEvent.click(chessBtn);

    // Expect card to update to Chess details
    expect(cardEl.textContent).toContain('Chess Strategy');
    expect(cardEl.textContent).toContain('Minimax Chess AI Sandbox');
  });
});
