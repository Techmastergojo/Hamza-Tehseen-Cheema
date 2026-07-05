import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import SortingVisualizer, { bubbleSortGenerator } from './SortingVisualizer';

describe('bubbleSortGenerator', () => {
  it('correctly sorts a simple array step-by-step', () => {
    const input = [3, 1, 2];
    const gen = bubbleSortGenerator(input);
    
    let lastState = null;
    let stepCount = 0;
    
    for (const step of gen) {
      lastState = step;
      stepCount++;
      // Verify stats exists
      expect(step.stats).toBeDefined();
    }
    
    // Check final state
    expect(lastState.array).toEqual([1, 2, 3]);
    expect(lastState.sortedIndices).toEqual([0, 1, 2]);
    expect(stepCount).toBeGreaterThan(1);
  });
});

describe('SortingVisualizer Component', () => {
  it('renders elements and initializes random array', () => {
    render(<SortingVisualizer />);
    
    expect(screen.getByText(/Algorithmic Complexity Playground/)).toBeDefined();
    // 12 rows corresponding to DEFAULT_ARRAY_SIZE
    for (let i = 0; i < 12; i++) {
      expect(screen.getByTestId(`bar-${i}`)).toBeDefined();
    }
  });

  it('runs sorting steps when user clicks Play', () => {
    vi.useFakeTimers();
    render(<SortingVisualizer />);
    
    const playBtn = screen.getByTestId('play-btn');
    const compareCount = screen.getByTestId('compare-count');
    
    // Initially comparisons metric is 0
    expect(compareCount.textContent).toBe('0');
    
    // Start playing
    act(() => {
      fireEvent.click(playBtn);
    });
    
    // Advance timer slightly to trigger the first few interval ticks
    act(() => {
      vi.advanceTimersByTime(300);
    });
    
    // Comparisons should be greater than 0
    expect(Number(compareCount.textContent)).toBeGreaterThan(0);
    
    // Pause
    act(() => {
      fireEvent.click(playBtn);
    });
    
    vi.useRealTimers();
  });

  it('steps forward manually when user clicks Step', () => {
    render(<SortingVisualizer />);
    
    const stepBtn = screen.getByTestId('step-btn');
    const compareCount = screen.getByTestId('compare-count');
    
    expect(compareCount.textContent).toBe('0');
    
    // Click Step
    act(() => {
      fireEvent.click(stepBtn);
    });
    
    expect(Number(compareCount.textContent)).toBe(1);
  });
});
