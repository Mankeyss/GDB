import React, { Suspense } from "react";
import api from "../../../util/api";
import GameInformation from "@/components/game";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: { id: number };
}): Promise<Metadata> {
  try {
    const { id } = await params;
    console.log(id);
    const response = (await api.get("/api/game/" + id)).data;

    return {
      title: response.title,
      description: response.description,
      openGraph: { title: response.title },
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
