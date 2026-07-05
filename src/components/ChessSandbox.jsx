import React, { useState, useEffect } from 'react';
import { Chess } from 'chess.js';

// --- Chess AI Algorithm & Helpers ---

const PIECE_SYMBOLS = {
  p: '♟',
  n: '♞',
  b: '♝',
  r: '♜',
  q: '♛',
  k: '♚'
};

// Evaluation tables for positional bonuses (Piece-Square Tables)
// Styled to favor center control and development
const PAWN_PST = [
  [0,  0,  0,  0,  0,  0,  0,  0],
  [50, 50, 50, 50, 50, 50, 50, 50],
  [10, 10, 20, 30, 30, 20, 10, 10],
  [5,  5, 10, 25, 25, 10,  5,  5],
  [0,  0,  0, 20, 20,  0,  0,  0],
  [5, -5,-10,  0,  0,-10, -5,  5],
  [5, 10, 10,-20,-20, 10, 10,  5],
  [0,  0,  0,  0,  0,  0,  0,  0]
];

const KNIGHT_PST = [
  [-50,-40,-30,-30,-30,-30,-40,-50],
  [-40,-20,  0,  0,  0,  0,-20,-40],
  [-30,  0, 10, 15, 15, 10,  0,-30],
  [-30,  5, 15, 20, 20, 15,  5,-30],
  [-30,  0, 15, 20, 20, 15,  0,-30],
  [-30,  5, 10, 15, 15, 10,  5,-30],
  [-40,-20,  0,  5,  5,  0,-20,-40],
  [-50,-40,-30,-30,-30,-30,-40,-50]
];

const BISHOP_PST = [
  [-20,-10,-10,-10,-10,-10,-10,-20],
  [-10,  0,  0,  0,  0,  0,  0,-10],
  [-10,  0,  5, 10, 10,  5,  0,-10],
  [-10,  5,  5, 10, 10,  5,  5,-10],
  [-10,  0, 10, 10, 10, 10,  0,-10],
  [-10, 10, 10, 10, 10, 10, 10,-10],
  [-10,  5,  0,  0,  0,  0,  5,-10],
  [-20,-10,-10,-10,-10,-10,-10,-20]
];

const ROOK_PST = [
  [0,  0,  0,  0,  0,  0,  0,  0],
  [5, 10, 10, 10, 10, 10, 10,  5],
  [-5,  0,  0,  0,  0,  0,  0, -5],
  [-5,  0,  0,  0,  0,  0,  0, -5],
  [-5,  0,  0,  0,  0,  0,  0, -5],
  [-5,  0,  0,  0,  0,  0,  0, -5],
  [-5,  0,  0,  0,  0,  0,  0, -5],
  [0,  0,  0,  5,  5,  0,  0,  0]
];

const QUEEN_PST = [
  [-20,-10,-10, -5, -5,-10,-10,-20],
  [-10,  0,  0,  0,  0,  0,  0,-10],
  [-10,  0,  5,  5,  5,  5,  0,-10],
  [-5,  0,  5,  5,  5,  5,  0, -5],
  [0,  0,  5,  5,  5,  5,  0, -5],
  [-10,  5,  5,  5,  5,  5,  0,-10],
  [-10,  0,  5,  0,  0,  5,  0,-10],
  [-20,-10,-10, -5, -5,-10,-10,-20]
];

const KING_PST = [
  [-30,-40,-40,-50,-50,-40,-40,-30],
  [-30,-40,-40,-50,-50,-40,-40,-30],
  [-30,-40,-40,-50,-50,-40,-40,-30],
  [-30,-40,-40,-50,-50,-40,-40,-30],
  [-20,-30,-30,-40,-40,-30,-30,-20],
  [-10,-20,-20,-20,-20,-20,-20,-10],
  [20, 20,  0,  0,  0,  0, 20, 20],
  [20, 30, 10,  0,  0, 10, 30, 20]
];

function getPieceValue(type, color, r, c) {
  let baseVal = 0;
  let pstVal = 0;
  
  // Row indexing for White and Black (PST arrays are from White perspective)
  const pr = color === 'w' ? 7 - r : r;
  const pc = c;

  switch (type) {
    case 'p':
      baseVal = 100;
      pstVal = PAWN_PST[pr][pc];
      break;
    case 'n':
      baseVal = 320;
      pstVal = KNIGHT_PST[pr][pc];
      break;
    case 'b':
      baseVal = 330;
      pstVal = BISHOP_PST[pr][pc];
      break;
    case 'r':
      baseVal = 500;
      pstVal = ROOK_PST[pr][pc];
      break;
    case 'q':
      baseVal = 900;
      pstVal = QUEEN_PST[pr][pc];
      break;
    case 'k':
      baseVal = 20000;
      pstVal = KING_PST[pr][pc];
      break;
    default:
      return 0;
  }

  return baseVal + pstVal;
}

export function evaluateBoard(board) {
  let score = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const square = board[r][c];
      if (square) {
        const val = getPieceValue(square.type, square.color, r, c);
        score += square.color === 'w' ? val : -val;
      }
    }
  }
  return score;
}

export function minimax(chess, depth, alpha, beta, isMaximizing, stats) {
  stats.nodes++;
  
  if (depth === 0 || chess.isGameOver()) {
    return { score: evaluateBoard(chess.board()), move: null };
  }

  const moves = chess.moves({ verbose: true });
  
  // Move sorting to improve Alpha-Beta pruning cutoff efficiency
  moves.sort((a, b) => {
    let scoreA = 0;
    let scoreB = 0;
    if (a.captured) scoreA += 10;
    if (b.captured) scoreB += 10;
    if (a.promotion) scoreA += 5;
    if (b.promotion) scoreB += 5;
    return scoreB - scoreA;
  });

  let bestMove = null;

  if (isMaximizing) {
    let maxScore = -Infinity;
    for (const move of moves) {
      chess.move(move.lan || move.san);
      const result = minimax(chess, depth - 1, alpha, beta, false, stats);
      chess.undo();
      
      if (result.score > maxScore) {
        maxScore = result.score;
        bestMove = move;
      }
      alpha = Math.max(alpha, result.score);
      if (beta <= alpha) {
        stats.pruningCuts++;
        break; // beta cutoff
      }
    }
    return { score: maxScore, move: bestMove };
  } else {
    let minScore = Infinity;
    for (const move of moves) {
      chess.move(move.lan || move.san);
      const result = minimax(chess, depth - 1, alpha, beta, true, stats);
      chess.undo();
      
      if (result.score < minScore) {
        minScore = result.score;
        bestMove = move;
      }
      beta = Math.min(beta, result.score);
      if (beta <= alpha) {
        stats.pruningCuts++;
        break; // alpha cutoff
      }
    }
    return { score: minScore, move: bestMove };
  }
}

// --- React Component ---

export default function ChessSandbox() {
  const [game, setGame] = useState(new Chess());
  const [board, setBoard] = useState(game.board());
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [aiDepth, setAiDepth] = useState(3);
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [lastMove, setLastMove] = useState(null);
  
  // Diagnostics
  const [diagnostics, setDiagnostics] = useState({
    nodes: 0,
    timeMs: 0,
    cuts: 0,
    bestMove: 'None'
  });

  // Re-sync board representation
  const syncBoard = () => {
    setBoard(game.board());
  };

  const resetGame = () => {
    const newGame = new Chess();
    setGame(newGame);
    setBoard(newGame.board());
    setSelectedSquare(null);
    setLastMove(null);
    setDiagnostics({ nodes: 0, timeMs: 0, cuts: 0, bestMove: 'None' });
  };

  const getValidMoves = (square) => {
    return game.moves({ square, verbose: true });
  };

  // Trigger AI move (Minimax with Black pieces)
  const triggerAiMove = (currentGame) => {
    setIsAiThinking(true);
    
    // Defer execution slightly to let UI render checkmate/thinking state first
    setTimeout(() => {
      const stats = { nodes: 0, pruningCuts: 0 };
      const startTime = performance.now();
      
      // Black is minimizing (since White is +, Black is - in evaluation)
      const { move } = minimax(currentGame, aiDepth, -Infinity, Infinity, false, stats);
      const endTime = performance.now();
      
      if (move) {
        currentGame.move({ from: move.from, to: move.to, promotion: move.promotion || 'q' });
        setLastMove({ from: move.from, to: move.to });
        setDiagnostics({
          nodes: stats.nodes,
          timeMs: Math.round(endTime - startTime),
          cuts: stats.pruningCuts,
          bestMove: move.san
        });
      }
      
      setGame(currentGame);
      setBoard(currentGame.board());
      setIsAiThinking(false);
    }, 100);
  };

  const handleSquareClick = (r, c) => {
    if (isAiThinking || game.isGameOver()) return;

    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];
    const squareName = `${files[c]}${ranks[r]}`;
    const clickedPiece = board[r][c];

    // If a piece was already selected
    if (selectedSquare) {
      // If clicking the same square, deselect
      if (selectedSquare === squareName) {
        setSelectedSquare(null);
        return;
      }

      // Check if clicking another of own pieces, select that instead
      if (clickedPiece && clickedPiece.color === 'w') {
        setSelectedSquare(squareName);
        return;
      }

      // Try making a move
      try {
        const moves = getValidMoves(selectedSquare);
        const isValid = moves.some(m => m.to === squareName);
        
        if (isValid) {
          const gameCopy = new Chess(game.fen());
          gameCopy.move({ from: selectedSquare, to: squareName, promotion: 'q' });
          
          setGame(gameCopy);
          setBoard(gameCopy.board());
          setSelectedSquare(null);
          setLastMove({ from: selectedSquare, to: squareName });

          // If not game over, trigger AI
          if (!gameCopy.isGameOver()) {
            triggerAiMove(gameCopy);
          }
        } else {
          // Clicked outside valid moves, deselect
          setSelectedSquare(null);
        }
      } catch (err) {
        setSelectedSquare(null);
      }
    } else {
      // Select piece if it's White
      if (clickedPiece && clickedPiece.color === 'w') {
        setSelectedSquare(squareName);
      }
    }
  };

  const renderStatus = () => {
    if (isAiThinking) return 'AI is evaluating tactical branches...';
    if (game.isCheckmate()) return 'Checkmate. Game Over.';
    if (game.isDraw()) return 'Draw. Game Over.';
    if (game.inCheck()) return 'Check!';
    return 'Your turn (White). Drag or click to move.';
  };

  return (
    <div className="sandbox-panel" data-testid="chess-sandbox">
      <div className="sandbox-header">
        <h3 className="sandbox-title font-serif">Algorithmic Complexity Playground // Chess AI</h3>
        <p className="sandbox-description">
          Interact with a strategic search space. The AI evaluates thousands of future game positions using a recursive Minimax search optimized by Alpha-Beta pruning and positional tables.
        </p>
      </div>

      <div className="sandbox-controls">
        <div className="control-group">
          <label className="font-mono">SEARCH DEPTH</label>
          <div className="btn-group">
            {[1, 2, 3, 4].map((d) => (
              <button
                key={d}
                onClick={() => setAiDepth(d)}
                className={`btn btn-secondary ${aiDepth === d ? 'active' : ''}`}
                disabled={isAiThinking}
              >
                {d} {d === 3 ? '(Opt)' : d === 4 ? '(Slow)' : ''}
              </button>
            ))}
          </div>
        </div>

        <div className="control-group flex-row">
          <button onClick={resetGame} className="btn btn-secondary" disabled={isAiThinking}>
            RESET BOARD
          </button>
        </div>

        <div className="control-group">
          <label className="font-mono">GAME STATE</label>
          <div className="game-status-indicator font-mono">
            {renderStatus()}
          </div>
        </div>
      </div>

      <div className="sandbox-display-grid">
        {/* Chess Board Container */}
        <div className="chess-canvas">
          <div className="chess-grid">
            {board.map((row, r) =>
              row.map((piece, c) => {
                const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
                const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];
                const squareName = `${files[c]}${ranks[r]}`;
                
                const isDarkSquare = (r + c) % 2 === 1;
                const isSelected = selectedSquare === squareName;
                
                // Highlight valid destinations for selected piece
                const validDestinations = selectedSquare ? getValidMoves(selectedSquare).map(m => m.to) : [];
                const isHighlight = validDestinations.includes(squareName);

                // Highlight last move from or to
                const isLastMoveSq = lastMove && (lastMove.from === squareName || lastMove.to === squareName);

                let squareClasses = `chess-square ${isDarkSquare ? 'dark' : 'light'}`;
                if (isSelected) squareClasses += ' selected';
                if (isHighlight) squareClasses += ' target-highlight';
                if (isLastMoveSq) squareClasses += ' last-move';

                return (
                  <button
                    key={squareName}
                    className={squareClasses}
                    onClick={() => handleSquareClick(r, c)}
                    aria-label={`Square ${squareName} containing ${piece ? `${piece.color === 'w' ? 'White' : 'Black'} ${piece.type}` : 'nothing'}`}
                    data-testid={`sq-${squareName}`}
                  >
                    {piece && (
                      <span className={`chess-piece ${piece.color}`}>
                        {PIECE_SYMBOLS[piece.type]}
                      </span>
                    )}
                    {/* Add small dots inside valid destination squares */}
                    {isHighlight && !piece && <span className="highlight-dot" />}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* AI Diagnostics Panel */}
        <div className="diagnostics-panel">
          <h4 className="diagnostics-title font-mono">ENGINE DIAGNOSTICS</h4>

          <div className="diagnostic-metrics">
            <div className="metric-box">
              <span className="metric-label font-mono">NODES EVALUATED</span>
              <span className="metric-val font-serif" data-testid="chess-nodes">{diagnostics.nodes}</span>
            </div>
            <div className="metric-box">
              <span className="metric-label font-mono">SEARCH DURATION</span>
              <span className="metric-val font-serif">{diagnostics.timeMs}ms</span>
            </div>
            <div className="metric-box">
              <span className="metric-label font-mono">PRUNING CUTS</span>
              <span className="metric-val font-serif" data-testid="chess-cuts">{diagnostics.cuts}</span>
            </div>
          </div>

          <div className="diagnostic-logs">
            <span className="logs-header font-mono">DECISION LOG</span>
            <div className="log-text font-mono">
              AI Selected: <strong>{diagnostics.bestMove}</strong>
            </div>
          </div>

          <div className="diagnostic-complexity font-mono">
            <span className="logs-header">ALGORITHM SUMMARY</span>
            <div className="complexity-grid" style={{ gridTemplateColumns: '1fr' }}>
              <div>Branching Factor: <strong>~35 (Legal Moves)</strong></div>
              <div>Worst Case: <strong>O(b^d)</strong> (without pruning)</div>
              <div>Alpha-Beta Case: <strong>O(b^(d/2))</strong> (with optimal move ordering)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
