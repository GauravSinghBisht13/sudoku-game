"use client";

import { useEffect, useState } from "react";

import { checkSudoku, generateSudoku } from "../../lib/sudokuSolver";
import ResultModal from "./components/ResultModal";

export default function GamePage() {
  /*
   * Current puzzle
   */
  const [board, setBoard] = useState<string[][]>([]);

  /*
   * Result modal
   */
  const [showResultModal, setShowResultModal] = useState(false);

  /*
   * Correct solution
   */
  const [solution, setSolution] = useState<string[][]>([]);

  /*
   * Original puzzle
   */
  const [initialBoard, setInitialBoard] = useState<string[][]>([]);

  /*
   * Selected cell
   */
  const [selectedCell, setSelectedCell] = useState<{
    row: number;
    col: number;
  } | null>(null);

  /*
   * Timer
   */
  const [timer, setTimer] = useState(0);

  /*
   * Game started?
   */
  const [isStarted, setIsStarted] = useState(false);

  /*
   * Check result
   */
  const [result, setResult] = useState<"correct" | "incorrect" | null>(null);

  /*
   * Generate first game
   */
  useEffect(() => {
    startNewGame();
  }, []);

  /*
   * TIMER
   */
  useEffect(() => {
    if (!isStarted) return;

    const interval = setInterval(() => {
      setTimer((previousTime) => previousTime + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isStarted]);

  /*
   * KEYBOARD CONTROLS
   */
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!selectedCell) return;

      const { row, col } = selectedCell;

      /*
       * NUMBER INPUT
       */
      if (event.key >= "1" && event.key <= "9") {
        if (initialBoard[row][col] !== "") {
          return;
        }

        const newBoard = board.map((row) => [...row]);

        newBoard[row][col] = event.key;

        setBoard(newBoard);

        if (!isStarted) {
          setIsStarted(true);
        }

        setResult(null);

        return;
      }

      /*
       * ERASE
       */
      if (event.key === "Backspace" || event.key === "Delete") {
        if (initialBoard[row][col] !== "") {
          return;
        }

        const newBoard = board.map((row) => [...row]);

        newBoard[row][col] = "";

        setBoard(newBoard);
        setResult(null);

        return;
      }

      /*
       * MOVE UP
       */
      if (event.key === "ArrowUp") {
        event.preventDefault();

        setSelectedCell({
          row: Math.max(0, row - 1),
          col,
        });

        return;
      }

      /*
       * MOVE DOWN
       */
      if (event.key === "ArrowDown") {
        event.preventDefault();

        setSelectedCell({
          row: Math.min(8, row + 1),
          col,
        });

        return;
      }

      /*
       * MOVE LEFT
       */
      if (event.key === "ArrowLeft") {
        event.preventDefault();

        setSelectedCell({
          row,
          col: Math.max(0, col - 1),
        });

        return;
      }

      /*
       * MOVE RIGHT
       */
      if (event.key === "ArrowRight") {
        event.preventDefault();

        setSelectedCell({
          row,
          col: Math.min(8, col + 1),
        });

        return;
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCell, board, initialBoard, isStarted]);

  /*
   * START NEW GAME
   */
  const startNewGame = () => {
    const { puzzle, solution } = generateSudoku();

    /*
     * Set puzzle
     */
    setBoard(puzzle.map((row) => [...row]));

    /*
     * Save original puzzle
     */
    setInitialBoard(puzzle.map((row) => [...row]));

    /*
     * Save solution
     */
    setSolution(solution.map((row) => [...row]));

    /*
     * Reset game
     */
    setSelectedCell(null);

    setTimer(0);

    setIsStarted(false);

    setResult(null);

    /*
     * Close modal
     */
    setShowResultModal(false);
  };

  /*
   * SELECT CELL
   */
  const handleCellClick = (row: number, col: number) => {
    setSelectedCell({
      row,
      col,
    });

    setResult(null);
  };

  /*
   * NUMBER PAD
   */
  const handleNumberClick = (number: string) => {
    if (!selectedCell) return;

    const { row, col } = selectedCell;

    /*
     * Don't modify original number
     */
    if (initialBoard[row][col] !== "") {
      return;
    }

    const newBoard = board.map((row) => [...row]);

    newBoard[row][col] = number;

    setBoard(newBoard);

    /*
     * Start timer
     */
    if (!isStarted) {
      setIsStarted(true);
    }

    setResult(null);
  };

  /*
   * ERASE
   */
  const handleErase = () => {
    if (!selectedCell) return;

    const { row, col } = selectedCell;

    /*
     * Don't erase original number
     */
    if (initialBoard[row][col] !== "") {
      return;
    }

    const newBoard = board.map((row) => [...row]);

    newBoard[row][col] = "";

    setBoard(newBoard);

    setResult(null);
  };

  /*
   * CHECK SOLUTION
   *
   * For now this only opens the modal.
   *
   * Actual checking logic will be connected
   * to the modal later.
   */
  const handleCheckSolution = () => {
    // Check whether any cell is empty
    const hasEmptyCell = board.some((row) => row.some((cell) => cell === ""));

    // If puzzle is incomplete,
    // open modal but DO NOT stop the timer
    if (hasEmptyCell) {
      setResult(null);
      setShowResultModal(true);
      return;
    }

    // Puzzle is completely filled
    const isCorrect = checkSudoku(board, solution);

    if (isCorrect) {
      setResult("correct");

      // Stop timer
      setIsStarted(false);
    } else {
      setResult("incorrect");

      // Stop timer because user submitted the puzzle
      setIsStarted(false);
    }

    setShowResultModal(true);
  };

  /*
   * FORMAT TIMER
   */
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);

    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds,
    ).padStart(2, "0")}`;
  };

  /*
   * LOADING STATE
   */
  if (board.length === 0) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080b12] text-white">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />

          <p className="text-sm text-slate-400">Generating puzzle...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      {/* BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-indigo-600/10 blur-3xl" />

        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-violet-600/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-8 lg:px-8">
        {/* HEADER */}
        <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="grid h-8 w-8 grid-cols-3 gap-[2px] rounded-lg bg-white p-1">
                {Array.from({
                  length: 9,
                }).map((_, index) => (
                  <div key={index} className="rounded-[1px] bg-slate-900" />
                ))}
              </div>

              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-400">
                Sudoku
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Focus. Think. Solve.
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Complete the grid using logic, not guesses.
            </p>
          </div>

          {/* DIFFICULTY */}
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-wider text-slate-500">
              Difficulty
            </span>

            <button className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400">
              Easy
            </button>
          </div>
        </header>

        {/* MAIN */}
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          {/* SUDOKU */}
          <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 shadow-2xl backdrop-blur-xl sm:p-6">
            {/* STATS */}
            <div className="mb-5 grid grid-cols-3 gap-3">
              <Stat label="Time" value={formatTime(timer)} />

              <Stat label="Mistakes" value="0 / 3" />

              <Stat label="Difficulty" value="Easy" />
            </div>

            {/* BOARD */}
            <div className="mx-auto max-w-[560px] overflow-hidden rounded-2xl border-2 border-indigo-500/40 bg-slate-950 shadow-[0_0_60px_rgba(99,102,241,0.08)]">
              <div className="grid grid-cols-9">
                {board.map((row, rowIndex) =>
                  row.map((value, colIndex) => {
                    const isSelected =
                      selectedCell?.row === rowIndex &&
                      selectedCell?.col === colIndex;

                    const isInitial = initialBoard[rowIndex][colIndex] !== "";

                    const rightBorder =
                      colIndex === 2 || colIndex === 5
                        ? "border-r-2 border-r-indigo-500/40"
                        : "border-r border-r-white/5";

                    const bottomBorder =
                      rowIndex === 2 || rowIndex === 5
                        ? "border-b-2 border-b-indigo-500/40"
                        : "border-b border-b-white/5";

                    return (
                      <button
                        key={`${rowIndex}-${colIndex}`}
                        onClick={() => handleCellClick(rowIndex, colIndex)}
                        className={`
                              relative flex aspect-square items-center justify-center
                              text-lg font-semibold transition-all duration-150
                              sm:text-xl

                              ${rightBorder}
                              ${bottomBorder}

                              ${
                                isSelected
                                  ? "bg-indigo-500/25 text-indigo-300 ring-1 ring-inset ring-indigo-400/40"
                                  : "bg-slate-950 hover:bg-white/[0.06]"
                              }

                              ${
                                isInitial ? "text-slate-200" : "text-indigo-400"
                              }
                            `}
                      >
                        {value}
                      </button>
                    );
                  }),
                )}
              </div>
            </div>

            {/* KEYBOARD HINT */}
            <div className="mx-auto mt-4 max-w-[560px] text-center text-xs text-slate-600">
              Use <span className="text-slate-400">1–9</span> to enter numbers
              {" • "}
              <span className="text-slate-400">Arrow keys</span> to move
              {" • "}
              <span className="text-slate-400">Backspace</span> to erase
            </div>

            {/* NUMBER PAD */}
            <div className="mx-auto mt-5 grid max-w-[560px] grid-cols-9 gap-2">
              {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((number) => (
                <button
                  key={number}
                  onClick={() => handleNumberClick(number)}
                  className="aspect-square rounded-xl border border-white/10 bg-white/[0.04] text-sm font-semibold text-slate-300 transition hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-indigo-300 active:scale-95"
                >
                  {number}
                </button>
              ))}
            </div>

            {/* CONTROLS */}
            <div className="mx-auto mt-5 flex max-w-[560px] gap-3">
              {/* ERASE */}
              <button
                onClick={handleErase}
                className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/[0.08]"
              >
                Erase
              </button>

              {/* CHECK */}
              <div className="relative flex-1">
                <button
                  onClick={handleCheckSolution}
                  className="w-full rounded-xl bg-indigo-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400 active:scale-[0.98]"
                >
                  Check Solution
                </button>

                {/* OLD RESULT TOOLTIP */}
                {result && (
                  <div
                    className={`
                      absolute bottom-full left-1/2 mb-3
                      -translate-x-1/2 whitespace-nowrap
                      rounded-xl border px-4 py-3
                      text-sm font-medium shadow-xl

                      ${
                        result === "correct"
                          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                          : "border-red-500/30 bg-red-500/10 text-red-400"
                      }
                    `}
                  >
                    {result === "correct"
                      ? "✓ Correct solution!"
                      : "✕ Solution is not correct"}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* RIGHT PANEL */}
          <aside className="space-y-5">
            {/* HOW TO PLAY */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-lg">
                  💡
                </div>

                <div>
                  <h2 className="font-semibold">How to play</h2>

                  <p className="text-xs text-slate-500">Master the basics</p>
                </div>
              </div>

              <div className="space-y-4">
                <Rule
                  number="01"
                  title="Fill the grid"
                  description="Place numbers from 1 to 9."
                />

                <Rule
                  number="02"
                  title="Check each row"
                  description="No number can appear twice."
                />

                <Rule
                  number="03"
                  title="Check each column"
                  description="Every column needs unique numbers."
                />

                <Rule
                  number="04"
                  title="Check each box"
                  description="Each 3×3 box uses 1–9 once."
                />
              </div>
            </div>

            {/* HELP */}
            <div className="overflow-hidden rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/10 to-violet-500/5 p-6">
              <div className="mb-3 text-2xl">🧠</div>

              <h2 className="font-semibold">Need some help?</h2>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Stuck on a cell? Later, the game will explain the solution
                step-by-step instead of simply giving you the answer.
              </p>

              <button className="mt-5 w-full rounded-xl border border-indigo-400/20 bg-indigo-500/10 px-4 py-3 text-sm font-semibold text-indigo-300 transition hover:bg-indigo-500/20">
                Explain a Move
              </button>
            </div>

            {/* NEW GAME */}
            <button
              onClick={startNewGame}
              className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.07] active:scale-[0.98]"
            >
              ↻ New Game
            </button>
          </aside>
        </div>
      </div>

      {/* ================================= */}
      {/* RESULT MODAL */}
      {/* ================================= */}

      {showResultModal && (
        <ResultModal
          board={board}
          solution={solution}
          timer={timer}
          result={result}
          onClose={() => setShowResultModal(false)}
          onStartAgain={startNewGame}
        />
      )}
    </main>
  );
}

/*
 * STAT COMPONENT
 */
function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
      <p className="text-[10px] font-medium uppercase tracking-widest text-slate-500">
        {label}
      </p>

      <p className="mt-1 text-sm font-semibold text-slate-200">{value}</p>
    </div>
  );
}

/*
 * RULE COMPONENT
 */
function Rule({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-3">
      <span className="font-mono text-xs text-indigo-400">{number}</span>

      <div>
        <h3 className="text-sm font-medium text-slate-200">{title}</h3>

        <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
      </div>
    </div>
  );
}
