import express from "express";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import cors from "cors";
import rateLimiter from "express-rate-limit";

const app = express();

require("dotenv").config();

const port = process.env.PORT || 3000;

const limiter = rateLimiter({
  windowMs: 60 * 60 * 1000,
  limit: 500,
  message: "Too many requests",
});

app.use(bodyParser.json());
app.use(cookieParser());
app.use(cors());
app.use(limiter);

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

import authRouter from "./routers/auth";
app.use("/auth", authRouter);

import autocompleteRouter from "./routers/autocomplete";
app.use("/autocomplete", autocompleteRouter);

import gameRouter from "./routers/game";
app.use("/game", gameRouter);

import feedRouter from "./routers/feed";
app.use("/feed", feedRouter);
