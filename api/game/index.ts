import { VercelRequest, VercelResponse } from "@vercel/node";
import Game from "../../util/api/game.js";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") res.status(405).end();
  const { id } = req.query;
  if (!id) {
    return res.status(401).end();
  }

  const game = await Game(id as string);
  if (!game) {
    return res.status(404).end();
  }

  return res.status(200).send(game[0]);
}
