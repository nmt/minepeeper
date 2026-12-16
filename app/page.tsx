"use client";

import { useState } from "react";
import { Grid } from "./components/Grid";
import { ResetButton } from "./components/ResetButton";
import { Scorecard } from "./components/Scorecard";
import { GameContextProvider } from "./context/GameContext/GameContext";

export default function Home() {
  const [time, setTime] = useState(0);
  setInterval(() => {
    setTime(time + 1);
  }, 1000);

  return (
    <>
      <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <GameContextProvider>
          <div className="w-50 flex flex-nowrap justify-between">
            {/* Mines remaining */}
            <Scorecard value={3} />
            <ResetButton />
            <Scorecard value={0} />
            {/* Timer */}
          </div>
          <Grid />
        </GameContextProvider>
      </div>
    </>
  );
}
