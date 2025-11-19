import React, { useRef, useEffect } from "react";
import Square from "./Square";
import PropTypes from "prop-types";

// PUBLIC_INTERFACE
export default function Board({
  squares,
  onClick,
  winningLine,
  disabled,
  "aria-labelledby": ariaLabelledby,
  focusedIndex,
  setFocusedIndex,
}) {
  const gridRefs = useRef([]);

  // Move gridcell focus as necessary (for arrow/navigation keys)
  useEffect(() => {
    if (
      typeof focusedIndex === "number" &&
      gridRefs.current[focusedIndex]
    ) {
      gridRefs.current[focusedIndex].focus();
    }
  }, [focusedIndex]);

  // Handle keyboard navigation for 3x3
  const handleKeyDown = (e, idx) => {
    if (disabled) return;
    let row = Math.floor(idx / 3);
    let col = idx % 3;

    let newIdx = null;
    switch (e.key) {
      case "ArrowUp":
        newIdx = row > 0 ? idx - 3 : idx;
        break;
      case "ArrowDown":
        newIdx = row < 2 ? idx + 3 : idx;
        break;
      case "ArrowLeft":
        newIdx = col > 0 ? idx - 1 : idx;
        break;
      case "ArrowRight":
        newIdx = col < 2 ? idx + 1 : idx;
        break;
      case "Enter":
      case " ":
      case "Spacebar":
        onClick(idx);
        break;
      default:
        break;
    }
    if (newIdx !== null && newIdx !== idx) {
      setFocusedIndex(newIdx);
      e.preventDefault();
    }
  };

  return (
    <div
      className="ttt-board"
      role="grid"
      aria-label="Tic Tac Toe board"
      aria-labelledby={ariaLabelledby}
      tabIndex={0}
      style={{
        display: "grid",
        gridTemplateRows: "repeat(3, 1fr)",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "12px",
        maxWidth: 360,
        margin: "0 auto",
        background: "var(--ttt-board-bg, #fff)",
        borderRadius: "1rem",
        boxShadow:
          "0 4px 20px 0 rgba(37,99,235,0.07), 0 1.5px 6px 0 rgba(59,130,246,0.08)",
        padding: 18,
        userSelect: "none",
      }}
      data-testid="ttt-board"
    >
      {squares.map((value, idx) => (
        <Square
          key={idx}
          value={value}
          isWinning={winningLine?.includes(idx)}
          onClick={() => onClick(idx)}
          disabled={!!disabled || !!value}
          ariaPosinset={idx + 1}
          ariaSetsize={9}
          ariaSelected={!!value}
          tabIndex={focusedIndex === idx ? 0 : -1}
          onKeyDown={(e) => handleKeyDown(e, idx)}
          ref={(el) => (gridRefs.current[idx] = el)}
          index={idx}
        />
      ))}
    </div>
  );
}

Board.propTypes = {
  squares: PropTypes.array.isRequired,
  onClick: PropTypes.func.isRequired,
  winningLine: PropTypes.array,
  disabled: PropTypes.bool,
  "aria-labelledby": PropTypes.string,
  focusedIndex: PropTypes.number,
  setFocusedIndex: PropTypes.func.isRequired,
};
