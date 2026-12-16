"use client";

import { useGameContext } from "../context/GameContext/GameContext";

export const ResetButton = () => {
  const { resetGrid, gameState } = useGameContext();

  const faceToShow = gameState === "dead" ? "X(" : ":)";

  return <button onClick={resetGrid}>{faceToShow}</button>;
};
