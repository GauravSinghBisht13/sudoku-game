"use client";

type ResultModalProps = {
  board: string[][];
  solution: string[][];
  timer: number;
  result: "correct" | "incorrect" | null;
  onClose: () => void;
  onStartAgain: () => void;
};

export default function ResultModal({
  board,
  solution,
  timer,
  result,
  onClose,
  onStartAgain,
}: ResultModalProps) {
  /*
   * Check if board is incomplete
   */
  const emptyCells = board.reduce((count, row) => {
    return count + row.filter((cell) => cell === "").length;
  }, 0);

  const isIncomplete = emptyCells > 0;

  const isPassed = !isIncomplete && result === "correct";

  const isFailed = !isIncomplete && result === "incorrect";

  /*
   * Count wrong cells
   */
  const wrongCells = board.reduce((count, row, rowIndex) => {
    return (
      count +
      row.filter(
        (cell, colIndex) =>
          cell !== "" && cell !== solution[rowIndex][colIndex],
      ).length
    );
  }, 0);

  /*
   * Correct cells
   */
  const correctCells = board.reduce((count, row, rowIndex) => {
    return (
      count +
      row.filter(
        (cell, colIndex) =>
          cell !== "" && cell === solution[rowIndex][colIndex],
      ).length
    );
  }, 0);

  /*
   * Format timer
   */
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);

    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds,
    ).padStart(2, "0")}`;
  };

  /*
   * Speed
   */
  const getSpeed = () => {
    if (timer <= 180) {
      return {
        label: "Fast",
        className:
          "border-emerald-500/20 bg-emerald-500/[0.06] text-emerald-400",
      };
    }

    if (timer <= 360) {
      return {
        label: "Medium",
        className: "border-amber-500/20 bg-amber-500/[0.06] text-amber-400",
      };
    }

    return {
      label: "Slow",
      className: "border-red-500/20 bg-red-500/[0.06] text-red-400",
    };
  };

  const speed = getSpeed();

  /*
   * Score
   *
   * Incomplete puzzle:
   * no score yet.
   *
   * Completed puzzle:
   * 70% based on correctness
   * 30% based on time.
   */
  const getScore = () => {
    if (isIncomplete) {
      return null;
    }

    const totalFilled = 81;

    const accuracy = correctCells / totalFilled;

    const accuracyScore = accuracy * 7;

    let timeScore = 3;

    if (timer > 600) {
      timeScore = 1;
    } else if (timer > 360) {
      timeScore = 2;
    }

    return Math.max(1, Math.min(10, Math.round(accuracyScore + timeScore)));
  };

  const score = getScore();

  /*
   * Modal status
   */
  const getStatus = () => {
    if (isIncomplete) {
      return {
        icon: "!",
        label: "Puzzle Incomplete",
        title: "Almost there!",
        description: `You still have ${emptyCells} ${
          emptyCells === 1 ? "cell" : "cells"
        } to fill.`,
        iconClass: "border-amber-400/20 bg-amber-400/10 text-amber-400",
        labelClass: "text-amber-400",
      };
    }

    if (isPassed) {
      return {
        icon: "✓",
        label: "Puzzle Complete",
        title: "Passed!",
        description: "Nice work! You completed the Sudoku puzzle successfully.",
        iconClass: "border-emerald-400/20 bg-emerald-400/10 text-emerald-400",
        labelClass: "text-emerald-400",
      };
    }

    return {
      icon: "×",
      label: "Puzzle Complete",
      title: "Not quite!",
      description: `You have ${wrongCells} ${
        wrongCells === 1 ? "incorrect cell" : "incorrect cells"
      }.`,
      iconClass: "border-red-400/20 bg-red-400/10 text-red-400",
      labelClass: "text-red-400",
    };
  };

  const status = getStatus();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md">
      {/* MODAL */}
      <div className="relative max-h-[95vh] w-full max-w-5xl overflow-y-auto rounded-[28px] border border-white/10 bg-[#0c101a] p-6 shadow-[0_25px_100px_rgba(0,0,0,0.6)] sm:p-8">
        {/* Glow */}
        <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[100px]" />

        {/* Close */}
        <button
          onClick={() => {
            onClose();
          }}
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-400 transition hover:bg-white/[0.08] hover:text-white"
        >
          ×
        </button>

        {/* HEADER */}
        <div className="relative text-center">
          <div
            className={`
              mx-auto flex h-16 w-16 items-center justify-center
              rounded-2xl border text-3xl shadow-[0_0_40px_rgba(99,102,241,0.12)]
              ${status.iconClass}
            `}
          >
            {status.icon}
          </div>

          <p
            className={`
              mt-5 text-xs font-semibold uppercase tracking-[0.3em]
              ${status.labelClass}
            `}
          >
            {status.label}
          </p>

          <h2 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
            {status.title}
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            {status.description}
          </p>
        </div>

        {/* STATS */}
        <div className="relative mt-8 grid grid-cols-3 gap-3">
          {/* TIME */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Time
            </p>

            <p className="mt-2 text-xl font-bold text-white">
              {formatTime(timer)}
            </p>
          </div>

          {/* SPEED */}
          <div
            className={`
              rounded-2xl border p-4
              ${speed.className}
            `}
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">
              Speed
            </p>

            <p className="mt-2 text-xl font-bold">{speed.label}</p>
          </div>

          {/* SCORE */}
          <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/[0.08] p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-indigo-400/70">
              Score
            </p>

            <p className="mt-2 text-xl font-black text-white">
              {score === null ? (
                "--"
              ) : (
                <>
                  {score}
                  <span className="text-sm font-medium text-slate-500">
                    /10
                  </span>
                </>
              )}
            </p>
          </div>
        </div>

        {/* INCOMPLETE MESSAGE */}
        {isIncomplete ? (
          <div className="relative mt-8">
            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.05] p-5">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-lg text-amber-400">
                  !
                </div>

                <div>
                  <h3 className="font-semibold text-amber-300">
                    Complete the puzzle first
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    You cannot check the final answer until every cell has been
                    filled.
                  </p>

                  <p className="mt-2 text-xs font-medium text-amber-400">
                    {emptyCells} {emptyCells === 1 ? "cell" : "cells"} remaining
                  </p>
                </div>
              </div>
            </div>

            {/* USER BOARD ONLY */}
            <div className="mt-8">
              <div className="mb-4">
                <h3 className="font-semibold text-white">Your Current Board</h3>

                <p className="mt-1 text-xs text-slate-600">
                  Empty cells are highlighted so you know what remains.
                </p>
              </div>

              <div className="mx-auto max-w-[500px]">
                <MiniBoard
                  board={board}
                  solution={solution}
                  showWrong={false}
                  highlightEmpty
                />
              </div>
            </div>
          </div>
        ) : (
          /* COMPLETE RESULT */
          <div className="relative mt-8">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-white">
                  Solution Comparison
                </h3>

                <p className="mt-1 text-xs text-slate-600">
                  Compare your solution with the correct answer.
                </p>
              </div>

              {isFailed && (
                <div className="hidden items-center gap-2 text-xs text-slate-500 sm:flex">
                  <span className="h-2 w-2 rounded-full bg-red-400" />
                  {wrongCells} {wrongCells === 1 ? "incorrect" : "incorrect"}
                </div>
              )}
            </div>

            {/* BOARDS */}
            <div className="grid gap-6 md:grid-cols-2">
              {/* USER BOARD */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Your Answer
                  </span>

                  {isFailed && (
                    <span className="rounded-full border border-red-500/20 bg-red-500/10 px-2.5 py-1 text-[10px] font-semibold text-red-400">
                      {wrongCells}{" "}
                      {wrongCells === 1 ? "incorrect" : "incorrect"}
                    </span>
                  )}

                  {isPassed && (
                    <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-400">
                      ✓ Correct
                    </span>
                  )}
                </div>

                <MiniBoard
                  board={board}
                  solution={solution}
                  showWrong={isFailed}
                  highlightEmpty={false}
                />
              </div>

              {/* CORRECT BOARD */}
              <div>
                <div className="mb-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
                    Correct Answer
                  </span>
                </div>

                <MiniBoard
                  board={solution}
                  solution={solution}
                  showWrong={false}
                  highlightEmpty={false}
                />
              </div>
            </div>
          </div>
        )}

        {/* BOTTOM BUTTONS */}
        <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={onClose}
            className="flex-1 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.07]"
          >
            Continue Editing
          </button>

          <button
            onClick={onStartAgain}
            className="flex-1 rounded-2xl bg-indigo-500 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-500/10 transition hover:bg-indigo-400 active:scale-[0.98]"
          >
            ↻ Start New Game
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------- */
/* Mini Sudoku Board                */
/* -------------------------------- */

function MiniBoard({
  board,
  solution,
  showWrong,
  highlightEmpty,
}: {
  board: string[][];
  solution: string[][];
  showWrong: boolean;
  highlightEmpty: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#080b12]">
      <div className="grid grid-cols-9">
        {board.map((row, rowIndex) =>
          row.map((value, colIndex) => {
            /*
             * Empty cell
             */
            const isEmpty = value === "";

            /*
             * Compare the REAL user board
             * against the REAL solution.
             */
            const isWrong =
              showWrong && !isEmpty && value !== solution[rowIndex][colIndex];

            /*
             * Strong 3x3 borders
             */
            const isBoxRight = colIndex === 2 || colIndex === 5;

            const isBoxBottom = rowIndex === 2 || rowIndex === 5;

            return (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`
                  flex aspect-square items-center justify-center
                  text-[9px] font-semibold
                  sm:text-xs

                  border-r border-b border-white/[0.06]

                  ${isBoxRight ? "border-r-2 border-r-indigo-500/40" : ""}

                  ${isBoxBottom ? "border-b-2 border-b-indigo-500/40" : ""}

                  ${
                    isWrong
                      ? "bg-red-500/20 text-red-400 ring-1 ring-inset ring-red-500/50"
                      : ""
                  }

                  ${
                    highlightEmpty && isEmpty
                      ? "bg-amber-500/20 text-amber-400 ring-1 ring-inset ring-amber-500/40"
                      : ""
                  }

                  ${
                    !isWrong && !(highlightEmpty && isEmpty)
                      ? "text-slate-300"
                      : ""
                  }
                `}
              >
                {value || "·"}
              </div>
            );
          }),
        )}
      </div>
    </div>
  );
}
