import type { MetadataRoute } from "next";
import sql from "@/util/api/db";
import BASE_URL from "@/util/baseurl";

export async function generateSitemaps() {
  return [{ id: 0 }];
}

export default async function sitemap(props: {
  id: Promise<number>;
}): Promise<MetadataRoute.Sitemap> {
  const id = await props.id;
  // Google's limit is 50,000 URLs per sitemap
  const start = id * 50000;
  const end = start + 50000;
  const games: { id: string }[] = await sql`
    SELECT id FROM games WHERE id BETWEEN ${start} AND ${end}`;
  return games.map((game) => ({
    url: `${BASE_URL}/game/${game.id}`,
  }));
}
