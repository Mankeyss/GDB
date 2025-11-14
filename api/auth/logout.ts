import { VercelRequest, VercelResponse } from "@vercel/node";
import cookie from "cookie";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") return res.status(405).end();
  const cookie1 = cookie.serialize("access-token", "deleted", {
    httpOnly: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
  const cookie2 = cookie.serialize("refresh-token", "deleted", {
    httpOnly: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });

  return res
    .status(200)
    .setHeader("Set-Cookie", [cookie1, cookie2])
    .json({ redirect: "/" })
    .end();
}
