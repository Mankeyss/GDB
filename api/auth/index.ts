import { VercelRequest, VercelResponse } from "@vercel/node";
import { AccessToken } from "../../util/api/auth.js";
import cookie from "cookie";

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET" && req.method !== "DELETE") res.status(405).end();
  const refreshToken = req.cookies["refresh-token"];
  if (!refreshToken) {
    return res.status(401).end();
  }

  const accessToken = AccessToken(refreshToken);
  if (accessToken === null) {
    return res.status(401).end();
  }

  const serialized = cookie.serialize("access-token", accessToken, {
    httpOnly: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 15 * 60, // 15 minutes
  });

  return res.setHeader("Set-Cookie", serialized).status(200).end();
}
