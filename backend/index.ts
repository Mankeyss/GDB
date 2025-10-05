import express from "express";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
const app = express();

const port = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(cookieParser());

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

import authRouter from "./routers/auth";
app.use("/auth", authRouter);
