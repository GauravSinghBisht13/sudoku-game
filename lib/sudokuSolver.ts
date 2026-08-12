export type SudokuResult = {
  puzzle: string[][];
  solution: string[][];
};

/*
 * Shuffle an array randomly
 */
function shuffle<T>(array: T[]): T[] {
  const copy = [...array];

  for (let i = copy.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    [copy[i], copy[randomIndex]] = [copy[randomIndex], copy[i]];
  }

  return copy;
}

/*
 * Check whether a number can be placed
 */
function isValid(
  board: string[][],
  row: number,
  col: number,
  num: string,
): boolean {
  // Check row
  for (let c = 0; c < 9; c++) {
    if (board[row][c] === num) {
      return false;
    }
  }

  // Check column
  for (let r = 0; r < 9; r++) {
    if (board[r][col] === num) {
      return false;
    }
  }

  // Check 3x3 box
  const startRow = Math.floor(row / 3) * 3;
  const startCol = Math.floor(col / 3) * 3;

  for (let r = startRow; r < startRow + 3; r++) {
    for (let c = startCol; c < startCol + 3; c++) {
      if (board[r][c] === num) {
        return false;
      }
    }
  }

  return true;
}

/*
 * Find an empty cell
 */
function findEmptyCell(board: string[][]) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === "") {
        return { row, col };
      }
    }
  }

  return null;
}

/*
 * Solve Sudoku
 *
 * Returns true when solved.
 */
function solveSudoku(board: string[][]): boolean {
  const emptyCell = findEmptyCell(board);

  if (!emptyCell) {
    return true;
  }

  const { row, col } = emptyCell;

  const numbers = shuffle(["1", "2", "3", "4", "5", "6", "7", "8", "9"]);

  for (const number of numbers) {
    if (isValid(board, row, col, number)) {
      board[row][col] = number;

      if (solveSudoku(board)) {
        return true;
      }

      board[row][col] = "";
    }
  }

  return false;
}

/*
 * Count Sudoku solutions
 *
 * IMPORTANT:
 * We stop after finding 2 solutions.
 *
 * We don't need to know whether there are
 * 3, 4, 5, etc.
 *
 * We only care:
 *
 * 0 solutions -> invalid
 * 1 solution  -> UNIQUE
 * 2+ solutions -> NOT UNIQUE
 */
function countSolutions(board: string[][], limit = 2): number {
  let count = 0;

  const findSolution = (): void => {
    if (count >= limit) {
      return;
    }

    const emptyCell = findEmptyCell(board);

    if (!emptyCell) {
      count++;
      return;
    }

    const { row, col } = emptyCell;

    for (const number of ["1", "2", "3", "4", "5", "6", "7", "8", "9"]) {
      if (isValid(board, row, col, number)) {
        board[row][col] = number;

        findSolution();

        board[row][col] = "";

        if (count >= limit) {
          return;
        }
      }
    }
  };

  findSolution();

  return count;
}

/*
 * Generate a Sudoku with EXACTLY ONE solution
 */
export function generateSudoku(): SudokuResult {
  /*
   * -----------------------------------------
   * STEP 1
   * Generate completely solved Sudoku
   * -----------------------------------------
   */

  const solution: string[][] = Array.from({ length: 9 }, () =>
    Array(9).fill(""),
  );

  solveSudoku(solution);

  /*
   * -----------------------------------------
   * STEP 2
   * Copy solved board
   * -----------------------------------------
   */

  const puzzle = solution.map((row) => [...row]);

  /*
   * -----------------------------------------
   * STEP 3
   * Randomize cells that we try to remove
   * -----------------------------------------
   */

  const cells = shuffle(Array.from({ length: 81 }, (_, index) => index));

  /*
   * -----------------------------------------
   * STEP 4
   * Remove numbers one by one
   *
   * After every removal:
   *
   * Check number of solutions.
   *
   * If exactly ONE:
   *     keep removal
   *
   * If more than ONE:
   *     put number back
   * -----------------------------------------
   */

  for (const cellIndex of cells) {
    const row = Math.floor(cellIndex / 9);
    const col = cellIndex % 9;

    const originalValue = puzzle[row][col];

    // Temporarily remove number
    puzzle[row][col] = "";

    // Check how many solutions remain
    const numberOfSolutions = countSolutions(
      puzzle.map((row) => [...row]),
      2,
    );

    /*
     * Keep the removal only if
     * puzzle has exactly ONE solution.
     */
    if (numberOfSolutions !== 1) {
      puzzle[row][col] = originalValue;
    }
  }

  /*
   * -----------------------------------------
   * STEP 5
   * Return puzzle + solution
   * -----------------------------------------
   */

  return {
    puzzle,
    solution,
  };
}

/*
 * Check user's completed Sudoku
 */
export function checkSudoku(board: string[][], solution: string[][]): boolean {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] !== solution[row][col]) {
        return false;
      }
    }
  }

  return true;
}
