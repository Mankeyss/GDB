import sql from "./db.js";

export default async function Game(id: string): Promise<Array<object> | null> {
  const gameRow =
    await sql`SELECT title, release_year, description, background_image, ranking FROM games WHERE id = ${id}`;
  const imageRow =
    await sql`SELECT url, image_id FROM images WHERE game_id = ${id}`;
  const genreRow = await sql`SELECT genre FROM genres WHERE game_id = ${id}`;

  if (!gameRow || !imageRow || !genreRow) {
    return null;
  }
  if (gameRow[0]) {
    if (imageRow) {
      gameRow[0]["images"] = imageRow;
    }
    if (genreRow) {
      gameRow[0]["genres"] = genreRow;
    }
  }
  return gameRow;
}
