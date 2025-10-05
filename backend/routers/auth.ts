import express, { Request, Response } from "express";
import { Register, Login } from "../util/auth";

const Router = express.Router();

Router.post("/register", async (req: Request, res: Response) => {
  const { mail, password } = req.body;
  if (mail == null || password == null) {
    return res.sendStatus(401);
  }

  try {
    const result = await Register(mail, password);
    if (result === null) {
      return res.sendStatus(401);
    }
    return res.status(200).send(result);
  } catch {
    return res.sendStatus(500);
  }
});

Router.post("/login", async (req: Request, res: Response) => {
  const { mail, password } = req.body;
  if (mail == null || password == null) {
    return res.sendStatus(401);
  }

  try {
    const result = await Login(mail, password);
    if (result === null) {
      return res.sendStatus(401);
    }
    return res.status(200).send(result);
  } catch {
    return res.sendStatus(500);
  }
});

export default Router;
