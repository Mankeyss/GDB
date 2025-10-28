import React, { Suspense } from "react";
import axios from "axios";
import GameInformation from "@/components/game";
import { Metadata } from "next";
import backendUrl from "@/util/url";
import { GamePageInterface } from "../../../../types/api";

export async function generateMetadata({
  params,
}: {
  params: { id: number };
}): Promise<Metadata> {
  const { id } = await params;
  const response = (await axios.get(backendUrl + "/game/" + id))
    .data as GamePageInterface;

  return {
    title: response.title,
    description: response.description,
  };
}

async function Game({ params }: { params: { id: number } }) {
  const { id } = await params;

  return (
    <div>
      <Suspense>
        <GameInformation id={id} />
      </Suspense>
    </div>
  );
}

export default Game;
