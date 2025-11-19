import { useState } from "react";

/**
 * useTicTacToe
 * React hook managing the game state, move history, turn logic, win/draw detection, and time-travel.
 * @returns {Object}
 */
// PUBLIC_INTERFACE
export default function useTicTacToe() {
  // History: array of {squares: Array(9)} for easy time travel; stepNumber is pointer to current move.
  const [history, setHistory] = useState([{ squares: Array(9).fill(null) }]);
  const [stepNumber, setStepNumber] = useState(0);
  // true: X to move, false: O to move
  const [xIsNext, setXIsNext] = useState(true);

  const current = history[stepNumber];
  const winnerInfo = calculateWinner(current.squares);

  // PUBLIC_INTERFACE
  const handleClick = (i) => {
    if (winnerInfo.winner || current.squares[i]) return;
    const hist = history.slice(0, stepNumber + 1);
    const squares = current.squares.slice();
    squares[i] = xIsNext ? "X" : "O";
    setHistory(hist.concat([{ squares }]));
    setStepNumber(hist.length);
    setXIsNext(!xIsNext);
  };

  // PUBLIC_INTERFACE
  const jumpTo = (move) => {
    setStepNumber(move);
    setXIsNext(move % 2 === 0);
  };

  // PUBLIC_INTERFACE
  const reset = () => {
    setHistory([{ squares: Array(9).fill(null) }]);
    setStepNumber(0);
    setXIsNext(true);
  };

  return {
    squares: current.squares,
    xIsNext,
    winner: winnerInfo.winner,
    isDraw: winnerInfo.isDraw,
    winningLine: winnerInfo.line,
    moveCount: stepNumber,
    history,
    handleClick,
    jumpTo,
    reset,
  };
}

/**
 * Calculates winner/draw and winning line.
 * @param {string[]} squares Array(9)
 * @returns {{winner: string|null, line: number[]|null, isDraw: boolean}}
 */
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // Rows
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // Cols
    [0, 4, 8],
    [2, 4, 6], // Diags
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      return { winner: squares[a], line: [a, b, c], isDraw: false };
    }
  }
  // If every square is filled but no winner.
  const isDraw = squares.every((x) => x !== null);
  return { winner: null, line: null, isDraw };
}
