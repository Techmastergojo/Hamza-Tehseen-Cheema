import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Chess } from 'chess.js';
import ChessSandbox, { evaluateBoard, minimax } from './ChessSandbox';

describe('Chess AI Functions', () => {
  it('evaluates starting board as balanced (0 or near 0)', () => {
    const game = new Chess();
    const score = evaluateBoard(game.board());
    // Since PST evaluations are perfectly symmetric for starting position, evaluation should be 0.
    expect(score).toBe(0);
  });

  it('evaluates board correctly after white captures a piece', () => {
    const game = new Chess();
    // Simulate simple moves
    game.move('e4');
    game.move('d5');
    game.move('exd5'); // White pawn captures Black pawn on d5
    const score = evaluateBoard(game.board());
    // White is up a pawn in material plus better position, so score should be positive.
    expect(score).toBeGreaterThan(0);
  });

  it('minimax engine selects a valid move', () => {
    const game = new Chess();
    const stats = { nodes: 0, pruningCuts: 0 };
    // Depth 1 is fast and sufficient for test
    const { score, move } = minimax(game, 1, -Infinity, Infinity, false, stats);
    
    expect(move).toBeDefined();
    expect(move.from).toBeDefined();
    expect(move.to).toBeDefined();
    expect(stats.nodes).toBeGreaterThan(0);
  });
});

describe('ChessSandbox Component', () => {
  it('renders 64 squares on the board', () => {
    render(<ChessSandbox />);
    
    // Check that squares are rendered (e.g. from a1 to h8)
    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];
    
    files.forEach(f => {
      ranks.forEach(r => {
        expect(screen.getByTestId(`sq-${f}${r}`)).toBeDefined();
      });
    });
  });

  it('allows clicking white piece to select it', () => {
    render(<ChessSandbox />);
    
    const e2Square = screen.getByTestId('sq-e2'); // White pawn
    
    // Click square e2
    act(() => {
      fireEvent.click(e2Square);
    });
    
    // Square e2 should have the selected class
    expect(e2Square.className).toContain('selected');
  });
});
