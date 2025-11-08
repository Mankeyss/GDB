import sql from "./db.js";

export default async function Rate(
  id: string,
  user_id: string,
  rating: number
) {
  sql`INSERT INTO user_ratings (user_id, game_id, rating) VALUES(${user_id}, ${id}, ${rating})`;
  RecalculateRatings(id);
  return "";
}

function RecalculateRatings(id: string) {
  //sql`INSERT INTO ratings (game_id, rating) VALUES(${id}, (SELECT AVG(rating) from user_ratings WHERE game_id = ${id}))`
}
