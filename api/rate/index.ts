import { VercelRequest, VercelResponse } from "@vercel/node";
import Rate from "../../util/api/rate.js";
import { ValidateToken } from "../../util/api/auth.js";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") return res.status(405).end();
  const user_id = ValidateToken(req, res);
  const { id } = req.query;
  const { rating } = req.body;
  if (!id || !user_id || !rating) {
    return res.status(401).end();
  }

  await Rate(id as string, user_id as string, rating);

  return res.status(200).end();
}
