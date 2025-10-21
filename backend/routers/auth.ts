import express, { Request, Response } from "express";
import { Register, Login, AccessToken } from "../util/auth";

const Router = express.Router();

Router.post("/", (req: Request, res: Response) => {
  //can possibly target refresh_token and not refresh-token
  const refreshToken = req.cookies.refresh_token;
  if (!refreshToken) {
    return res.sendStatus(401);
  }

  const accessToken = AccessToken(refreshToken);
  if (accessToken === null) {
    return res.sendStatus(401);
  }

  return res.cookie("accessToken", accessToken, {
    httpOnly: true,
    maxAge: 15 * 60 * 1000,
  });
});

Router.post("/register", async (req: Request, res: Response) => {
  const { mail, password } = req.body;
  if (mail == null || password == null) {
    return res.sendStatus(401);
  }

  try {
    const refreshToken = await Register(mail, password);
    if (refreshToken === null) {
      return res.sendStatus(401);
    }

    const accessToken = AccessToken(refreshToken);
    if (accessToken === null) {
      return res
        .status(200)
        .cookie("refresh-token", refreshToken, { httpOnly: true, path: "/" })
        .send();
    } else {
      return res
        .status(200)
        .cookie("refresh-token", refreshToken, { httpOnly: true, path: "/" })
        .cookie("access-token", accessToken, {
          httpOnly: true,
          maxAge: 15 * 60 * 1000,
          path: "/",
        })
        .send();
    }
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
    const refreshToken = await Login(mail, password);
    if (refreshToken === null) {
      return res.sendStatus(401);
    }

    const accessToken = AccessToken(refreshToken);
    if (accessToken === null) {
      return res
        .status(200)
        .cookie("refresh-token", refreshToken, { httpOnly: true, path: "/" })
        .send();
    } else {
      return res
        .status(200)
        .cookie("refresh-token", refreshToken, { httpOnly: true, path: "/" })
        .cookie("access-token", accessToken, {
          httpOnly: true,
          maxAge: 15 * 60 * 1000,
          path: "/",
        })
        .send();
    }
  } catch {
    return res.sendStatus(500);
  }
});

export default Router;
