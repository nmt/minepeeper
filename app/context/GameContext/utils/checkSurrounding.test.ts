import { expect, test } from "vitest";
import { describe } from "node:test";
import { CellProps } from "@/app/components/Cell";
import { checkSurrounding } from "./checkSurrounding";

describe("generateEmptyGrid", () => {
  test("it should generate a 3x3 grid with empty cells", () => {
    /*
    
      C0    C1    C2    C3    C4    C5
    +-----+-----+-----+-----+-----+-----+
R0  |  0  |  1  |  1  |  1  |  0  |  0  |
    +-----+-----+-----+-----+-----+-----+
R1  |  1  |  2  |  B  |  1  |  0  |  0  |
    +-----+-----+-----+-----+-----+-----+
R2  |  1  |  B  |  2  |  1  |  0  |  0  |
    +-----+-----+-----+-----+-----+-----+
R3  |  1  |  1  |  1  |  0  |  0  |  0  |
    +-----+-----+-----+-----+-----+-----+
*/
    const input: CellProps[][] = [
      [
        {
          cellType: 0,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 1,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 1,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 1,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 0,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 0,
          isFlagged: false,
          isShowing: false,
        },
      ],
      [
        {
          cellType: 1,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 2,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: "bomb",
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 1,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 0,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 0,
          isFlagged: false,
          isShowing: false,
        },
      ],
      [
        {
          cellType: 1,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: "bomb",
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 2,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 1,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 0,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 0,
          isFlagged: false,
          isShowing: false,
        },
      ],
      [
        {
          cellType: 1,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 1,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 1,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 0,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 0,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 0,
          isFlagged: false,
          isShowing: false,
        },
      ],
    ];

    /*
      C0    C1    C2    C3    C4    C5
    +-----+-----+-----+-----+-----+-----+
R0  |  0  |  1  |  1  |  1* |  0* |  0* |
    +-----+-----+-----+-----+-----+-----+
R1  |  1  |  2  |  B  |  1* |  0* |  0* |
    +-----+-----+-----+-----+-----+-----+
R2  |  1  |  B  |  2* |  1* |  0* |  0* |
    +-----+-----+-----+-----+-----+-----+
R3  |  1  |  1  |  1* |  0* |  0* |  0* |
    +-----+-----+-----+-----+-----+-----+
*/

    const output: CellProps[][] = [
      [
        {
          cellType: 0,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 1,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 1,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 1,
          isFlagged: false,
          isShowing: true,
        },
        {
          cellType: 0,
          isFlagged: false,
          isShowing: true,
        },
        {
          cellType: 0,
          isFlagged: false,
          isShowing: true,
        },
      ],
      [
        {
          cellType: 1,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 2,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: "bomb",
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 1,
          isFlagged: false,
          isShowing: true,
        },
        {
          cellType: 0,
          isFlagged: false,
          isShowing: true,
        },
        {
          cellType: 0,
          isFlagged: false,
          isShowing: true,
        },
      ],
      [
        {
          cellType: 1,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: "bomb",
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 2,
          isFlagged: false,
          isShowing: true,
        },
        {
          cellType: 1,
          isFlagged: false,
          isShowing: true,
        },
        {
          cellType: 0,
          isFlagged: false,
          isShowing: true,
        },
        {
          cellType: 0,
          isFlagged: false,
          isShowing: true,
        },
      ],
      [
        {
          cellType: 1,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 1,
          isFlagged: false,
          isShowing: false,
        },
        {
          cellType: 1,
          isFlagged: false,
          isShowing: true,
        },
        {
          cellType: 0,
          isFlagged: false,
          isShowing: true,
        },
        {
          cellType: 0,
          isFlagged: false,
          isShowing: true,
        },
        {
          cellType: 0,
          isFlagged: false,
          isShowing: true,
        },
      ],
    ];

    console.log(renderGrid(input));

    expect(
      checkSurrounding({
        grid: input,
        clickedRowIndex: 1,
        clickedColIndex: 4,
      }),
    ).toEqual(output);
  });
});

export function renderGrid(grid: CellProps[][]): string {
  if (grid.length === 0) return "";

  const numCols = grid[0].length;
  const cellWidth = 5; // width of each cell content, e.g. "  1* "

  const formatCellValue = (cell: CellProps): string => {
    const base = cell.cellType === "bomb" ? "B" : String(cell.cellType);
    const marker = !cell.isShowing ? "" : "*";
    return `${base}${marker}`;
  };

  const pad = (text: string, width: number): string => {
    const totalPad = width - text.length;
    const left = Math.ceil(totalPad / 2);
    const right = totalPad - left;
    return " ".repeat(left) + text + " ".repeat(right);
  };

  const rowLabelWidth = 3; // "R0 ", "R1 " etc.
  const colHeaderPrefix = " ".repeat(rowLabelWidth + 1);

  const colHeaders = Array.from({ length: numCols }, (_, c) =>
    pad(`C${c}`, cellWidth),
  ).join(" ");
  const separator =
    colHeaderPrefix +
    "+" +
    Array.from({ length: numCols }, () => "-".repeat(cellWidth)).join("+") +
    "+";

  const lines: string[] = [];
  lines.push(colHeaderPrefix + colHeaders);
  lines.push(separator);

  grid.forEach((row, r) => {
    const rowLabel = `R${r}`.padEnd(rowLabelWidth);
    const cells = row
      .map((cell) => pad(formatCellValue(cell), cellWidth))
      .join("|");
    lines.push(`${rowLabel}|${cells}|`);
    lines.push(separator);
  });

  return lines.join("\n");
}
