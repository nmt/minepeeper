import { CellProps } from "@/app/components/Cell";
import { renderGrid } from "./checkSurrounding.test";

export const checkSurrounding = ({
  grid,
  clickedRowIndex,
  clickedColIndex,
}: {
  grid: CellProps[][];
  clickedRowIndex: number;
  clickedColIndex: number;
}): CellProps[][] => {
  const leftBoundary = 0;
  const rightBoundary = grid[0].length - 1;
  const topBoundary = 0;
  const bottomBoundary = grid.length - 1;

  const neighbourOffsets = [
    [-1, -1],
    [-1, 0],
    [-1, 1],
    [0, -1],
    [0, 1],
    [1, -1],
    [1, 0],
    [1, 1],
  ];

  const listOfChecked: [number, number][] = [];
  const listToCheck: [number, number][] = [[clickedRowIndex, clickedColIndex]];

  while (listToCheck.length > 0) {
    const [currentRowIndex, currentColIndex] = listToCheck[0];
    console.log(listToCheck);
    console.log(`starting listToCheck: ${currentRowIndex}, ${currentColIndex}`);
    grid[currentRowIndex][currentColIndex].isShowing = true;

    for (const [rowOffset, colOffset] of neighbourOffsets) {
      const newRow = currentRowIndex + rowOffset;
      const newCol = currentColIndex + colOffset;

      console.log(
        `iterating through neighbourOffsets for [${currentRowIndex}, ${currentColIndex}] (currently: [${newRow}, ${newCol}])`,
      );

      console.log(newRow >= topBoundary);
      console.log(newRow <= bottomBoundary);
      console.log(newCol >= leftBoundary);
      console.log(newCol <= rightBoundary);

      // note for next time: we can opt to do this check instead of the current one, so we escaping 'early' instead of it being under an else statement
      // if (
      //   newRow < topBoundary ||
      //   newRow > bottomBoundary ||
      //   newCol < leftBoundary ||
      //   newCol > rightBoundary
      // ) {
      //   continue;
      // }

      if (
        newRow >= topBoundary &&
        newRow <= bottomBoundary &&
        newCol >= leftBoundary &&
        newCol <= rightBoundary
      ) {
        // change to isShowing
        grid[newRow][newCol].isShowing = true;
        console.log("inside boundary");

        const notFoundInListToCheck = !listToCheck.find(
          ([rowIndex, colIndex]) => rowIndex === newRow && colIndex === newCol,
        );

        const notFoundInListOfChecked = !listOfChecked.find(
          ([rowIndex, colIndex]) => rowIndex === newRow && colIndex === newCol,
        );

        // add all 0s to listToCheck
        if (
          grid[newRow][newCol].cellType === 0 &&
          notFoundInListToCheck &&
          notFoundInListOfChecked
        ) {
          listToCheck.push([newRow, newCol]);
        }
      } else {
        console.log("outside boundary - ignore");
        continue; // we needed this because if we don't skip the loop, it runs the guy below. lol
      }

      // push to listOfChecked if doesn't need to be check (non-0)
      if (grid[newRow][newCol].cellType !== 0) {
        listOfChecked.push([newRow, newCol]);
      }
    }

    const shiftedElement = listToCheck.shift(); // Remove the first element from the array
    if (shiftedElement) {
      listOfChecked.push(shiftedElement);
    }
  }

  return grid;
};
