import sql from "./db.js";

interface GamePageInterface {
  title: string;
  release_year: string;
  id: string;
}

export async function PopularFeed(): Promise<GamePageInterface[] | null> {
  const gameRow =
    await sql`SELECT title, release_year, id FROM games ORDER BY ranking LIMIT 10`;
  if (!gameRow) {
    return null;
  }

  return gameRow as unknown as GamePageInterface[];
}
