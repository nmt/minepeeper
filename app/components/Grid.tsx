"use client";

import { useGameContext } from "../context/GameContext/GameContext";
import Cell from "./Cell";

export const Grid = () => {
  const { gridInfo, showCell, flagCell, gameState } = useGameContext(); // 'subscriber'

  const width = gridInfo[0].length;
  const height = gridInfo.length;

  return (
    <div
      className={`grid grid-rows-${height} grid-cols-${width} gap-${height}`}
      style={{ "--grid-rows": height, "--grid-cols": width }}
    >
      {gridInfo.map((cellRow, rowIndex) =>
        cellRow.map((cellColumn, columnIndex) => (
          <Cell
            key={`${cellColumn}-${columnIndex}`}
            cellType={cellColumn.cellType}
            isFlagged={cellColumn.isFlagged}
            isShowing={gameState === "active" ? cellColumn.isShowing : true}
            onClick={() => showCell(rowIndex, columnIndex)}
            onRightClick={() => flagCell(rowIndex, columnIndex)}
          />
        )),
      )}
    </div>
  );
};
