import "./App.css";
import { useState } from "react";

type Mark = "X" | "O" | null;

const WIN_SETS: [number, number, number][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function findWin(board: Mark[]): { player: "X" | "O"; cells: number[] } | null {
  for (const [a, b, c] of WIN_SETS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a] as "X" | "O", cells: [a, b, c] };
    }
  }
  return null;
}

export default function App() {
  const [board, setBoard] = useState<Mark[]>(Array(9).fill(null));
  const [current, setCurrent] = useState<"X" | "O">("X");
  const win = findWin(board);
  const filled = board.every((cell) => cell);
  const draw = !win && filled;

  function play(idx: number) {
    if (board[idx] || win) return;
    const next = board.slice();
    next[idx] = current;
    setBoard(next);
    setCurrent(current === "X" ? "O" : "X");
  }

  function reset() {
    setBoard(Array(9).fill(null));
    setCurrent("X");
  }

  function cellStyle(idx: number) {
    return win && win.cells.includes(idx) ? "square highlight" : "square";
  }

  let message: string;
  if (win) {
    message = `Player ${win.player} wins!`;
  } else if (draw) {
    message = "It's a Draw!";
  } else {
    message = `Turn: ${current}`;
  }

  return (
    <main className="game-container">
      <h1>Tic Tac Toe</h1>
      <div className="status">{message}</div>
      <section className="board">
        {[0, 1, 2].map((row) => (
          <div className="board-row" key={row}>
            {[0, 1, 2].map((col) => {
              const idx = row * 3 + col;
              return (
                <button
                  className={cellStyle(idx)}
                  key={idx}
                  onClick={() => play(idx)}
                >
                  {board[idx]}
                </button>
              );
            })}
          </div>
        ))}
      </section>
      <button className="restart" onClick={reset}>
        Start Over
      </button>
    </main>
  );
}