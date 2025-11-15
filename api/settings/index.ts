import { VercelRequest, VercelResponse } from "@vercel/node";
import { ValidateToken } from "../../util/api/auth.js";
//import RetrieveSettings from "../../util/api/settings.js";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") return res.status(405).end();
  const user_id = ValidateToken(req, res);

  if (!user_id) {
    return res.status(401).end();
  }

  //const settings = RetrieveSettings(user_id as string);
  const settings = {};
  if (!settings) {
    return res.status(500).end();
  }

  return res.status(200).json(settings).end();
}
