import React, { forwardRef } from "react";
import PropTypes from "prop-types";

// PUBLIC_INTERFACE
const Square = forwardRef(
  (
    {
      value,
      onClick,
      isWinning,
      disabled,
      tabIndex,
      onKeyDown,
      ariaPosinset,
      ariaSetsize,
      ariaSelected,
      index,
    },
    ref
  ) => {
    const isClickable = !disabled;
    const base = "ttt-square";
    return (
      <button
        ref={ref}
        type="button"
        className={`${base} ${isWinning ? "ttt-square--highlight" : ""}`}
        tabIndex={tabIndex}
        onClick={isClickable ? onClick : undefined}
        onKeyDown={onKeyDown}
        role="gridcell"
        aria-posinset={ariaPosinset}
        aria-setsize={ariaSetsize}
        aria-selected={ariaSelected}
        aria-label={`Cell ${index + 1}${
          value ? `, occupied by player ${value}` : ", empty"
        }`}
        disabled={!!disabled}
        data-testid={`ttt-cell-${index}`}
        style={{
          border: "2px solid var(--ttt-board-border, #2563EB40)",
          background:
            isWinning
              ? "linear-gradient(90deg, #F59E0B20 20%, #2563EB22 90%)"
              : "var(--ttt-cell-bg, #f9fafb)",
          color:
            value === "X"
              ? "var(--ttt-x-color, #2563EB)"
              : value === "O"
              ? "var(--ttt-o-color, #F59E0B)"
              : "var(--ttt-empty-color, #ADB5BD)",
          aspectRatio: "1",
          fontWeight: 700,
          fontSize: 34,
          borderRadius: 16,
          transition: "box-shadow 0.15s, background 0.2s",
          boxShadow:
            isWinning || value
              ? "0 1.5px 6px 0 rgba(59,130,246,0.10)"
              : undefined,
          outline: tabIndex === 0 ? "2.5px solid #2563EB" : undefined,
          cursor: isClickable ? "pointer" : "default",
        }}
      >
        {value}
      </button>
    );
  }
);

Square.displayName = "Square";

Square.propTypes = {
  value: PropTypes.string,
  onClick: PropTypes.func,
  isWinning: PropTypes.bool,
  disabled: PropTypes.bool,
  tabIndex: PropTypes.number,
  onKeyDown: PropTypes.func,
  ariaPosinset: PropTypes.number,
  ariaSetsize: PropTypes.number,
  ariaSelected: PropTypes.bool,
  index: PropTypes.number,
};

export default Square;
