"use client";
import React, { Suspense } from "react";
import api from "../../../util/api";
import GameInformation from "../../../components/game";
import { Metadata } from "next";
import { GamePageInterface } from "../../../types/api";

export async function generateMetadata({
  params,
}: {
  params: { id: number };
}): Promise<Metadata> {
  const { id } = await params;
  const response = (await api.get("/api/game/" + id)).data as GamePageInterface;

  return {
    title: response.title,
    description: response.description,
    openGraph: { title: response.title },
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
