import "tsconfig-paths/register.js";
import { VercelRequest, VercelResponse } from "@vercel/node";

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") res.status(405).end();
  res.status(200).send("Api route");
}
