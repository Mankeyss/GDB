import sql from "./db.js";

export default async function Rate(
  id: string,
  user_id: string,
  rating: number
) {
  await sql.begin(async (sql) => {
    const result =
      await sql`SELECT COUNT(*) FROM user_ratings WHERE game_id = ${id} AND user_id = ${user_id}`;
    if (!result[0] || result[0].count === undefined) {
      throw new Error("Unexpected query result: no rows or count missing");
    }

    const exists = result[0].count != 0;

    if (exists) {
      await sql`UPDATE user_ratings SET rating = ${rating} WHERE game_id = ${id} AND user_id = ${user_id}`;
    } else {
      await sql`INSERT INTO user_ratings (user_id, game_id, rating) VALUES(${user_id}, ${id}, ${rating})`;
    }
  });
  await RecalculateRatings(id);
}

async function RecalculateRatings(id: string) {
  return await sql.begin(async (sql) => {
    const result =
      await sql`SELECT COUNT(*) FROM ratings WHERE game_id = ${id}`;
    if (!result[0] || result[0].count === undefined) {
      throw new Error("Unexpected query result: no rows or count missing");
    }

    const exists = result[0].count != 0;
    if (exists) {
      await sql`UPDATE ratings SET rating = (SELECT AVG(rating) from user_ratings WHERE game_id = ${id}) WHERE game_id = ${id}`;
    } else {
      await sql`INSERT INTO ratings (game_id, rating) VALUES(${id}, (SELECT AVG(rating) from user_ratings WHERE game_id = ${id}))`;
    }
  });
}

export async function RetrieveRating(user_id: string, game_id: string) {
  return await sql.begin(async (sql) => {
    const result =
      await sql`SELECT rating FROM user_ratings WHERE user_id = ${user_id} AND game_id = ${game_id}`;

    if (!result[0]) {
      return null;
    }

    return result[0]["user_rating"];
  });
}
