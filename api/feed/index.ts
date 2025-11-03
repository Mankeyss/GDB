import { VercelRequest, VercelResponse } from "@vercel/node";
import { PopularFeed } from "../../util/api/feed.js";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") return res.status(405).end();
  const feed = await PopularFeed();
  if (!feed) {
    return res.status(204);
  }
  return res.status(200).send(feed);
}
