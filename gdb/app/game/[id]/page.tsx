import React, { Suspense } from "react";
import GameInformation from "@/components/game";

async function Game({ params }: { params: { id: number } }) {
  const { id } = await params;

  return (
    <div className="px-5 mt-2">
      <Suspense>
        <GameInformation id={id} />
      </Suspense>
    </div>
  );
}

export default Game;
