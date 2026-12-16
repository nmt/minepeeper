"use client";

import { createContext, PropsWithChildren, useContext, useState } from "react";
import { CellProps } from "../../components/Cell";
import {
  generateEmptyGrid,
  generateHints,
  placeBombs,
} from "./utils/generateEmptyGrid";
import { checkSurrounding } from "./utils/checkSurrounding";

type GameState = "active" | "dead";

// State: Things that are reused in the context
interface IGameContext {
  gridInfo: CellProps[][];
  gameState: GameState;
  showCell: (rowIndex: number, columnIndex: number) => void;
  flagCell: (rowIndex: number, columnIndex: number) => void;
  resetGrid: () => void;
}

// Default values (if GameContextProvider is not provided, these values will be used)
const defaultContextValue: IGameContext = {
  gridInfo: [],
  gameState: "active",
  showCell: () => {},
  flagCell: () => {},
  resetGrid: () => {},
};
export const GameContext = createContext<IGameContext>(defaultContextValue);

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface GameContextProps {}

// Context is like state
// Provider is like a component that holds context
// Provides the values that can change
// Has the context of the game state
export const GameContextProvider = ({
  //   gridWidth,
  //   gridHeight,
  children,
}: PropsWithChildren<GameContextProps>) => {
  const [gameState, setGameState] = useState<GameState>("active");
  const [cellsArray, setCellsArray] = useState(generateFreshGrid(6, 4, 2));

  // Create cellsArray that is dynamic
  // in the future, we will create cellsArray based on the gridWidth and gridHeight, part where we render bombs and stuff
  // whats cellsArray - info about the cell, knowing what type it is, it also has the state of isShowing (open or not)

  const onClick = (rowIndex: number, columnIndex: number) => {
    if (gameState === "dead") {
      return;
    }
    let newCellsArrayValue = [...cellsArray];
    newCellsArrayValue[rowIndex][columnIndex].isShowing = true;

    // Recursively collate an array of coordinates of cells that are non-zero and not a bomb

    // Once we check a cell from the array, we remove it from the array
    const currentCell = newCellsArrayValue[rowIndex][columnIndex];

    // empty - so start looking around
    if (currentCell.cellType === 0) {
      const tempGrid = [...cellsArray];
      console.log({ tempGrid });
      checkSurrounding({
        grid: tempGrid,
        clickedRowIndex: rowIndex,
        clickedColIndex: columnIndex,
      });
      newCellsArrayValue = tempGrid;
    }

    // TODO: scenario for when click on bomb - game ends and show everything
    if (currentCell.cellType === "bomb") {
      // Change game state
      setGameState("dead");
      // Set all cells to isShowing
      // Prevent onClick
    }

    // Show them

    setCellsArray(newCellsArrayValue);
  };

  const onRightClick = (rowIndex: number, columnIndex: number) => {
    const newCellsArrayValue = [...cellsArray];
    newCellsArrayValue[rowIndex][columnIndex].isFlagged =
      !newCellsArrayValue[rowIndex][columnIndex].isFlagged;

    setCellsArray(newCellsArrayValue);
  };

  // console.log(cellsArray.map((cell) => cel));
  console.table(
    cellsArray.map((cell) => cell.map((innerCell) => innerCell.cellType)),
  );

  const resetGrid = () => {
    setCellsArray(generateFreshGrid(6, 4, 2));
    setGameState("active");
  };

  return (
    <GameContext.Provider
      value={{
        gameState,
        gridInfo: cellsArray,
        showCell: onClick,
        flagCell: onRightClick,
        resetGrid,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

const generateFreshGrid = (
  rows: number,
  columns: number,
  bombCount: number,
) => {
  return generateHints(placeBombs(generateEmptyGrid(rows, columns), bombCount));
};

export const useGameContext = () => useContext(GameContext);
