import sql from "./db.js";

export default async function Autocomplete(
  query: string
): Promise<Array<object> | null> {
  const search = `%${query}%`;
  const gameRow =
    await sql`SELECT id, title, release_year FROM games WHERE title ILIKE ${search} LIMIT 5`;
  if (!gameRow) {
    return null;
  }
  return gameRow;
}
