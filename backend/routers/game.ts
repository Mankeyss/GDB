import express, { Request, Response } from "express";
import Game from "../util/game";

const Router = express.Router();

Router.get("/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!id) {
    return res.sendStatus(401);
  }

  const game = await Game(id);
  if (!game) {
    return res.sendStatus(404);
  }

  return res.status(200).send(game[0]);
});

export default Router;
