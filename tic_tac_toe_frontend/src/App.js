import React, { useState, useEffect } from "react";
import "./App.css";
import useTicTacToe from "./hooks/useTicTacToe";
import Board from "./components/Board";
import StatusBar from "./components/StatusBar";
import Controls from "./components/Controls";

// PUBLIC_INTERFACE
function App() {
  // Theme toggler (light/dark)
  const [theme, setTheme] = useState("light");
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    // Dynamically set Ocean Professional theme CSS vars
    document.documentElement.style.setProperty("--ttt-x-color", "#2563EB");
    document.documentElement.style.setProperty("--ttt-o-color", "#F59E0B");
    document.documentElement.style.setProperty("--ttt-draw-color", "#9CA3AF");
    document.documentElement.style.setProperty("--ttt-board-bg", "#ffffff");
    document.documentElement.style.setProperty("--ttt-board-border", "#2563EB40");
    document.documentElement.style.setProperty("--ttt-cell-bg", "#f9fafb");
    document.documentElement.style.setProperty("--ttt-empty-color", "#ADB5BD");
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  // Game state from custom hook
  const {
    squares,
    xIsNext,
    winner,
    isDraw,
    winningLine,
    moveCount,
    history,
    handleClick,
    jumpTo,
    reset,
  } = useTicTacToe();

  // Keyboard navigation state
  const [focusedIndex, setFocusedIndex] = useState(0);

  // Reset focus to first empty if game resets, or winner disables focus.
  useEffect(() => {
    if (winner || isDraw) setFocusedIndex(0);
  }, [winner, isDraw]);

  // On full new game, move focus to first cell
  useEffect(() => {
    setFocusedIndex(0);
  }, [squares.join("") === "".repeat(9)]);

  // Accessibility/status ID
  const statusBarId = "ttt-status-bar";

  return (
    <div
      className="App"
      style={{
        background:
          "linear-gradient(120deg, #60a5fa18 0%, #f9fafb 100%)",
        minHeight: "100vh",
      }}
    >
      <header className="App-header" style={{ minHeight: 0, background: "none", padding: "62px 0 28px 0" }}>
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          style={{
            top: 22,
            right: 22,
            position: "absolute",
            zIndex: 25,
            background:
              theme === "light"
                ? "linear-gradient(88deg, #60a5fa 60%, #F59E0Bcc 120%)"
                : "linear-gradient(80deg, #111827 90%, #2563EB 200%)",
          }}
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
        <h1
          style={{
            color: "#2563EB",
            fontWeight: 800,
            fontSize: 40,
            marginBottom: 8,
            letterSpacing: "0.01em",
            textShadow: "0 0.5px 2px #c7c7e244",
          }}
        >
          Tic Tac Toe
        </h1>
        <p
          style={{
            color: "#7c859b",
            fontSize: 17,
            fontWeight: 400,
            marginBottom: 16,
            letterSpacing: "0.01em",
            maxWidth: 450,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Classic 2-player game. Modern Ocean Professional theme. Keyboard & screen reader friendly.
        </p>
        <StatusBar
          winner={winner}
          isDraw={isDraw}
          xIsNext={xIsNext}
          data-testid="ttt-status"
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 22,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Board
            squares={squares}
            onClick={(i) => {
              handleClick(i);
              setFocusedIndex(i);
            }}
            winningLine={winningLine}
            disabled={winner || isDraw}
            aria-labelledby={statusBarId}
            focusedIndex={focusedIndex}
            setFocusedIndex={setFocusedIndex}
          />
        </div>
        <Controls
          onReset={reset}
          history={history}
          jumpTo={(move) => {
            jumpTo(move);
            setFocusedIndex(
              // try to focus last active move, else first empty, else 0
              history[move]?.squares.findIndex((x) => !x) ?? 0
            );
          }}
          currentMove={moveCount}
          disabled={false}
        />
      </header>
      <footer
        style={{
          marginTop: 60,
          padding: "24px 0 18px 0",
          textAlign: "center",
          fontSize: 13.5,
          color: "#a1a6b9",
          background: "none",
        }}
      >
        &copy; {new Date().getFullYear()} Ocean Professional Demo – Powered by React.
      </footer>
    </div>
  );
}

export default App;
