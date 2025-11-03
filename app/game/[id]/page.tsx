import React, { Suspense } from "react";
import GameInformation from "@/components/game";
import type { Metadata } from "next";
import api from "@/util/api";
import { GamePageInterface } from "../../../types/api";

export async function generateMetadata({
  params,
}: {
  params: { id: number };
}): Promise<Metadata> {
  try {
    const { id } = await params;
    const response = (await api.get("/api/game?id=" + id))
      .data as GamePageInterface;

    const images: string[] = [];
    response.images.map((x) => images.push(x.url));

    return {
      title: response.title,
      description: response.description,
      openGraph: {
        title: response.title,
        description: response.description,
        images: images,
      },
    };
  } catch (e: unknown) {
    console.error(e);
    return {};
  }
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
