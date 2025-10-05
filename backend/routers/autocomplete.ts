import express, { Request, Response } from "express";
import Autocomplete from "../util/autocomplete";

const Router = express.Router();

Router.get("/", async (req: Request, res: Response) => {
  const query = req.query.q?.toString();
  if (!query) {
    return res.sendStatus(200);
  }

  const results = await Autocomplete(query);
  if (results === null) {
    return res.sendStatus(404);
  }
  return res.status(200).send(results);
});

export default Router;
