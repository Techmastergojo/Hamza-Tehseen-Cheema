import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import GreetingHero from './GreetingHero';

describe('GreetingHero Component', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders the initial greeting "Hello"', () => {
    render(<GreetingHero />);
    const greetingEl = screen.getByRole('heading', { level: 1 });
    expect(greetingEl.textContent).toBe('Hello');
  });

  it('cycles through greetings and settles on name', () => {
    render(<GreetingHero />);
    
    // Cycle 1: Hello -> transitions to Salam
    act(() => {
      vi.advanceTimersByTime(750); // 600ms display + 150ms fade transition
    });
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Salam');

    // Cycle 2 to 5: Salam -> Bonjour -> Konnichiwa -> Ciao -> console.log
    for (let i = 0; i < 4; i++) {
      act(() => {
        vi.advanceTimersByTime(750);
      });
    }
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe("console.log('hello');");

    // Settle cycle: transition to "I'm Hamza."
    act(() => {
      vi.advanceTimersByTime(750);
    });
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe("I'm Hamza.");
  });

  it('replays greetings when settled name is clicked', () => {
    render(<GreetingHero />);

    // Fast-forward to settled state step-by-step
    for (let i = 0; i < 6; i++) {
      act(() => {
        vi.advanceTimersByTime(750);
      });
    }
    
    const settledHeader = screen.getByRole('heading', { level: 1 });
    expect(settledHeader.textContent).toBe("I'm Hamza.");

    // Click to replay
    act(() => {
      fireEvent.click(settledHeader);
    });
    
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe("Hello");
  });

  it('launches terminal widget when CLI trigger is clicked', () => {
    render(<GreetingHero theme="slate" setTheme={() => {}} />);
    const trigger = screen.getByText(/click to initialize/i);
    expect(trigger).toBeDefined();
    
    fireEvent.click(trigger);
    
    // Verify that the terminal workspace indicator or command prompt appears
    expect(screen.getAllByText(/hamza@workspace:~/i)).toBeDefined();
  });
});
