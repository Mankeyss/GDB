import express from "express";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import cors from "cors";
//import rateLimiter from "express-rate-limit";
import serverless from "serverless-http";

const app = express();

require("dotenv").config();

/*const limiter = rateLimiter({
  windowMs: 60 * 60 * 1000,
  limit: 500,
  message: "Too many requests",
});*/

const allowedOrigins = [
  "https://gdb-0.vercel.app",
  "https://gdb-git-development-mankeyss-projects.vercel.app",
];

app.set("trust proxy", 1);

const env = process.env.NODE_ENV || "development";

const corsOptions =
  env === "production"
    ? {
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
      }
    : { origin: "http://localhost:3000", credentials: true };

app.use(bodyParser.json());
app.use(cookieParser());
app.use(cors(corsOptions));
//app.use(limiter);

/*app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});*/

import authRouter from "./routers/auth";
app.use("/auth", authRouter);

import autocompleteRouter from "./routers/autocomplete";
app.use("/autocomplete", autocompleteRouter);

import gameRouter from "./routers/game";
app.use("/game", gameRouter);

import feedRouter from "./routers/feed";
app.use("/feed", feedRouter);

if (env !== "production") {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

const handler = serverless(app);
export default handler;
