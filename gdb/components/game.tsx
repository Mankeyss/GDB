"use client";
import React, { useEffect, useState } from "react";
import { GamePageInterface } from "../../types/api";
import axios from "axios";
import backendUrl from "@/util/url";

interface GameInformationInterface {
  id: number;
}

const GameInformation: React.FC<GameInformationInterface> = ({ id }) => {
  const [game, setGame] = useState<GamePageInterface>();

  useEffect(() => {
    async function GetData() {
      const response = await axios.get(backendUrl + "/game/" + id);

      setGame(response.data as GamePageInterface);
    }

    GetData();
  }, []);

  return <div>{game && <div>Game {game.title}</div>}</div>;
};

export default GameInformation;
