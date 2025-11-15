import sql from "./db.js";

export default async function RetrieveSettings(user_id: string) {
  const settings = await sql.begin(async (sql) => {
    const result = await sql`SELECT `;
  });
}
