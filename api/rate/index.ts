import { VercelRequest, VercelResponse } from "@vercel/node";
import Rate from "../../util/api/rate.js";
import { ValidateToken } from "../../util/api/auth.js";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const user_id = ValidateToken(req, res);
  const { id } = req.query;
  if (!id) {
    return res.status(401);
  }

  console.log(user_id);

  const game = await Rate(id as string, user_id as string, 2);
  if (!game) {
    return res.status(404);
  }

  return res.status(200).send(game[0]);
}
