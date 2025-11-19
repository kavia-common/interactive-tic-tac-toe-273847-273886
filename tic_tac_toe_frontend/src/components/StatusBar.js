import React from "react";
import PropTypes from "prop-types";

// PUBLIC_INTERFACE
export default function StatusBar({ winner, isDraw, xIsNext }) {
  let status, color;
  if (winner) {
    status = `Winner: Player ${winner}`;
    color =
      winner === "X"
        ? "var(--ttt-x-color, #2563EB)"
        : "var(--ttt-o-color, #F59E0B)";
  } else if (isDraw) {
    status = "Draw!";
    color = "var(--ttt-draw-color, #9CA3AF)";
  } else {
    status = `Next: Player ${xIsNext ? "X" : "O"}`;
    color = xIsNext
      ? "var(--ttt-x-color, #2563EB)"
      : "var(--ttt-o-color, #F59E0B)";
  }
  return (
    <div
      className="ttt-statusbar"
      aria-live="polite"
      style={{
        fontWeight: 600,
        fontSize: 22,
        minHeight: 30,
        marginBottom: 16,
        color,
        transition: "color 0.18s",
        letterSpacing: "0.01em",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
      }}
      data-testid="ttt-status-bar"
    >
      {status}
    </div>
  );
}
StatusBar.propTypes = {
  winner: PropTypes.string,
  isDraw: PropTypes.bool.isRequired,
  xIsNext: PropTypes.bool.isRequired,
};
