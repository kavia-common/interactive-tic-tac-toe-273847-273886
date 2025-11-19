import React from "react";
import PropTypes from "prop-types";

// PUBLIC_INTERFACE
export default function Controls({
  onReset,
  history,
  jumpTo,
  currentMove,
  disabled,
}) {
  return (
    <div
      className="ttt-controls"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: 18,
      }}
    >
      <button
        type="button"
        className="ttt-btn"
        onClick={onReset}
        disabled={disabled}
        style={{
          background: "linear-gradient(80deg, #2563EB 40%, #F59E0B 120%)",
          color: "#fff",
          fontWeight: 600,
          fontSize: 16,
          minWidth: 132,
          border: "none",
          borderRadius: 12,
          padding: "12px 20px",
          marginBottom: 12,
          boxShadow: "0 1.5px 6px 0 rgba(37,99,235,0.14)",
          cursor: "pointer",
          letterSpacing: "0.01em",
          transition: "filter 0.15s, opacity 0.15s",
          opacity: disabled ? 0.7 : 1,
        }}
        data-testid="ttt-reset-btn"
        aria-label="New Game"
      >
        New Game
      </button>
      <div
        className="ttt-history"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 4,
          alignItems: "center",
        }}
        aria-label="Move History"
      >
        {history.length > 1 && (
          <div
            style={{
              fontSize: 13,
              color: "#7C859B",
              marginBottom: 3,
              fontWeight: 500,
              alignSelf: "flex-start",
            }}
          >
            Move History:
          </div>
        )}
        <ol style={{ paddingLeft: 20, margin: 0, width: "100%" }}>
          {history.map((_, move) => (
            <li
              key={move}
              style={{
                display: "inline-block",
                marginBottom: 2,
              }}
            >
              <button
                type="button"
                onClick={() => jumpTo(move)}
                disabled={move === currentMove}
                aria-current={move === currentMove ? "step" : undefined}
                style={{
                  background:
                    move === currentMove
                      ? "linear-gradient(100deg, #F59E0B55 70%, #2563EB11 140%)"
                      : "transparent",
                  color: "#215393",
                  fontWeight: move === currentMove ? 700 : 500,
                  fontSize: 13,
                  border: "none",
                  borderRadius: 8,
                  padding: "6px 10px",
                  marginRight: 6,
                  cursor: move === currentMove ? "default" : "pointer",
                  outline:
                    move === currentMove
                      ? "2px solid #2563EB"
                      : "1.5px solid transparent",
                  transition: "outline 0.14s",
                }}
                data-testid={`ttt-history-${move}`}
              >
                {move === 0 ? "Start" : `Move #${move}`}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

Controls.propTypes = {
  onReset: PropTypes.func.isRequired,
  history: PropTypes.array.isRequired,
  jumpTo: PropTypes.func.isRequired,
  currentMove: PropTypes.number.isRequired,
  disabled: PropTypes.bool,
};
