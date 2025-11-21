import { VercelRequest, VercelResponse } from "@vercel/node";
import { ValidateToken } from "../../util/api/auth.js";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") return res.status(405).end();
  ValidateToken(req, res);
  return res.setHeader("Cache-Control", "no-cache").status(200).end();
}
