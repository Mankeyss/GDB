import express, { Request, Response } from "express";
import { PopularFeed } from "../util/feed";

const Router = express.Router();

Router.get("/", async (req: Request, res: Response) => {
  req;
  const feed = await PopularFeed();
  if (!feed) {
    return res.sendStatus(204);
  }
  return res.status(200).send(feed);
});

export default Router;
