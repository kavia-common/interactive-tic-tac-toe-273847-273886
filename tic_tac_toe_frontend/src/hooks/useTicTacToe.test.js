import { renderHook, act } from "@testing-library/react";
import useTicTacToe from "./useTicTacToe";

describe("useTicTacToe hook", () => {
  it("starts with an empty board", () => {
    const { result } = renderHook(() => useTicTacToe());
    expect(result.current.squares).toEqual(Array(9).fill(null));
    expect(result.current.xIsNext).toBe(true);
    expect(result.current.winner).toBeNull();
    expect(result.current.isDraw).toBe(false);
  });

  it("X goes first, then O", () => {
    const { result } = renderHook(() => useTicTacToe());
    act(() => result.current.handleClick(0));
    expect(result.current.squares[0]).toBe("X");
    expect(result.current.xIsNext).toBe(false);
    act(() => result.current.handleClick(1));
    expect(result.current.squares[1]).toBe("O");
  });

  it("detects a win", () => {
    const { result } = renderHook(() => useTicTacToe());
    const moves = [0, 3, 1, 4, 2]; // X wins (top row)
    moves.forEach((m) => act(() => result.current.handleClick(m)));
    expect(result.current.winner).toBe("X");
    expect(result.current.isDraw).toBe(false);
    expect(result.current.winningLine).toEqual([0, 1, 2]);
  });

  it("detects a draw", () => {
    const { result } = renderHook(() => useTicTacToe());
    // Fill with no win
    const moves = [0, 1, 2, 4, 3, 5, 7, 6, 8]; // Draw
    moves.forEach((m) => act(() => result.current.handleClick(m)));
    expect(result.current.winner).toBeNull();
    expect(result.current.isDraw).toBe(true);
  });

  it("prevents override of occupied squares and moves after win", () => {
    const { result } = renderHook(() => useTicTacToe());
    act(() => result.current.handleClick(0));
    act(() => result.current.handleClick(0)); // Should not overwrite
    expect(result.current.squares[0]).toBe("X");

    // Win fast (X:0,1,2)
    act(() => result.current.handleClick(3)); // O
    act(() => result.current.handleClick(1)); // X
    act(() => result.current.handleClick(5)); // O
    act(() => result.current.handleClick(2)); // X wins
    // Now try to play after win
    act(() => result.current.handleClick(4));
    expect(result.current.squares[4]).toBeNull();
  });

  it("resets to clean board", () => {
    const { result } = renderHook(() => useTicTacToe());
    act(() => result.current.handleClick(0));
    act(() => result.current.reset());
    expect(result.current.squares).toEqual(Array(9).fill(null));
    expect(result.current.xIsNext).toBe(true);
  });

  it("supports move history and time travel", () => {
    const { result } = renderHook(() => useTicTacToe());
    act(() => result.current.handleClick(0)); // X
    act(() => result.current.handleClick(1)); // O
    act(() => result.current.handleClick(2)); // X
    expect(result.current.moveCount).toBe(3);
    act(() => result.current.jumpTo(1));
    expect(result.current.squares).toEqual(["X", null, null, null, null, null, null, null, null]);
    expect(result.current.xIsNext).toBe(false);
  });
});
