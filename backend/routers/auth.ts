import express, { Request, Response } from "express";
import { Register, Login } from "../util/auth";

const Router = express.Router();

Router.post("/register", (req: Request, res: Response) => {
  const { mail, password } = req.body;
  if (mail == null || password == null) {
    return res.sendStatus(401);
  }

  try {
    return res.status(200).send(Register(mail, password));
  } catch (e: any) {
    return res.status(401).send(e);
  }
});

Router.post("/login", (req: Request, res: Response) => {
  const { mail, password } = req.body;
  if (mail == null || password == null) {
    return res.sendStatus(401);
  }

  return res.status(200).send(Login(mail, password));
});

export default Router;
