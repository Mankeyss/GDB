import React from "react";

async function Game({ params }: { params: { id: number } }) {
  return <div>Game {params.id}</div>;
}

export default Game;
