import { VercelRequest, VercelResponse } from "@vercel/node";
import Autocomplete from "../../util/api/autocomplete.js";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") return res.status(405).end();
  const query = req.query.q?.toString();
  if (!query) {
    return res.status(200).end();
  }

  const results = await Autocomplete(query);
  if (results === null) {
    return res.status(404).end();
  }
  return res.status(200).json(results);
}
