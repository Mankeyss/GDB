import { VercelRequest, VercelResponse } from "@vercel/node";
import Rate, { RetrieveRating } from "../../util/api/rate.js";
import { ValidateToken } from "../../util/api/auth.js";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST" && req.method !== "GET")
    return res.status(405).end();
  const user_id = ValidateToken(req, res);
  const { id } = req.query;
  if (!id || !user_id) {
    return res.status(401).end();
  }
  if (req.method === "POST") {
    const { rating } = req.body;
    if (!rating) {
      return res.status(401).end();
    }
    await Rate(id as string, user_id as string, rating);

    return res.status(200).end();
  } else {
    const rating = await RetrieveRating(user_id as string, id as string);
    if (!rating) return res.status(200).end();
    return res.status(200).json({ user_rating: rating }).end();
  }
}
