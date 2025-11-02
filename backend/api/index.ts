import express, { Request, Response } from "express";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
//import cors from "cors";
//import rateLimiter from "express-rate-limit";
import serverless from "serverless-http";

const app = express();

require("dotenv").config();

/*const limiter = rateLimiter({
  windowMs: 60 * 60 * 1000,
  limit: 500,
  message: "Too many requests",
});*/

/*const allowedOrigins = [
  "http://localhost:3000",
  "https://gdb-0.vercel.app",
  "https://gdb-git-development-mankeyss-projects.vercel.app",
];*/

app.set("trust proxy", 1);

const env = process.env.NODE_ENV || "development";

if (env !== "production") {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

/*const corsOptions = {
  origin: function (
    origin: string | undefined,
    callback: (err: Error | null, allow?: boolean) => void
  ) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      console.error("Origin: " + origin);
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
};*/

/*app.use((req, res, next) => {
  const origin = req.headers.origin;

  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader(
      "Access-Control-Allow-Headers",
      "Origin, X-Requested-With, Content-Type, Accept, Authorization"
    );
    res.setHeader(
      "Access-Control-Allow-Methods",
      "GET, POST, PUT, DELETE, OPTIONS"
    );
  }

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  return next();
});*/

app.use(bodyParser.json());
app.use(cookieParser());
//app.use(limiter);

/*app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});*/

import authRouter from "../routers/auth";
app.use("/auth", authRouter);

import autocompleteRouter from "../routers/autocomplete";
app.use("/autocomplete", autocompleteRouter);

import gameRouter from "../routers/game";
app.use("/game", gameRouter);

import feedRouter from "../routers/feed";
app.use("/feed", feedRouter);

app.get("/", (req: Request, res: Response) => {
  req;
  res.status(200).send("Server is alive!");
});

const handler = serverless(app);
export default handler;
