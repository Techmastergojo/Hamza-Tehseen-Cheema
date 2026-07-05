import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import DsaSandbox from './DsaSandbox';

describe('DsaSandbox Component', () => {
  it('renders Sorting Visualizer by default', () => {
    render(<DsaSandbox />);
    // "SORTING VISUALIZER" tab button should be active and the speed control slider should exist.
    expect(screen.getByTestId('tab-sorting')).toBeDefined();
    expect(screen.getByText(/INTERVAL:/i)).toBeDefined();
  });

  it('switches to Chess AI when clicked', () => {
    render(<DsaSandbox />);
    const chessTab = screen.getByTestId('tab-chess');
    
    // Switch to Chess
    fireEvent.click(chessTab);
    
    // The Chessboard square 'a1' should now be rendered.
    expect(screen.getByTestId('sq-a1')).toBeDefined();
  });
});
