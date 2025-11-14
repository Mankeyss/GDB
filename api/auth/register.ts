import { VercelRequest, VercelResponse } from "@vercel/node";
import { AccessToken, Register } from "../../util/api/auth.js";
import cookie from "cookie";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") return res.status(405).end();
  const { mail, password } = req.body;
  if (mail == null || password == null) {
    return res.status(401).end();
  }

  try {
    const refreshToken = await Register(mail, password);
    if (refreshToken === null) {
      return res.status(401).end();
    }

    const accessToken = AccessToken(refreshToken);
    const cookies: string[] = [];

    const refreshTokenCookie = cookie.serialize("refresh-token", refreshToken, {
      httpOnly: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 24 * 60 * 60, // 24 hours
    });
    cookies.push(refreshTokenCookie);
    if (accessToken !== null) {
      const accessTokenCookie = cookie.serialize("access-token", accessToken, {
        httpOnly: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 15 * 60, // 15 minutes
      });
      cookies.push(accessTokenCookie);
    }

    res
      .setHeader("Set-Cookie", cookies)
      .status(200)
      .json({ redirect: "/" })
      .end();
  } catch {
    return res.status(500).end();
  }
}
