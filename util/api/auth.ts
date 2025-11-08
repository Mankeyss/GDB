import sql from "./db.js";
import jwt from "jsonwebtoken";
import { hash, compare } from "./hash.js";
import { VercelRequest, VercelResponse } from "@vercel/node";
import dotenv from "dotenv";

dotenv.config();

const jwt_key = process.env.JWT_KEY;

export async function Register(
  mail: string,
  password: string
): Promise<string | null> {
  if (!jwt_key) {
    return null;
  }

  try {
    const token = await sql.begin(async (sql) => {
      const result = await sql`SELECT COUNT(*) FROM users WHERE mail = ${mail}`;

      if (!result[0] || result[0].count === undefined) {
        throw new Error("Unexpected query result: no rows or count missing");
      }

      const exists: boolean = Number(result[0].count) === 1;

      if (exists) {
        throw new Error("User with email exists!");
      }
      await sql`INSERT INTO users (mail, hash) VALUES(${mail}, ${await hash(
        password
      )})`;

      const userRow = await sql`SELECT id FROM users WHERE mail = ${mail}`;
      if (!userRow[0] || userRow[0].id === undefined) {
        throw new Error("Failed to retrieve new user ID");
      }
      const id = userRow[0].id;
      if (!id) {
        throw new Error("Id does not exist");
      }

      return jwt.sign({ id: id }, jwt_key, {
        algorithm: "HS256",
        expiresIn: "1h",
      });
    });

    return token;
  } catch {
    return null;
  }
}

export async function Login(
  mail: string,
  password: string
): Promise<string | null> {
  if (!jwt_key) {
    return null;
  }

  try {
    const token = await sql.begin(async (sql) => {
      const result = await sql`SELECT COUNT(*) FROM users WHERE mail = ${mail}`;

      if (!result[0] || result[0].count === undefined) {
        throw new Error("Unexpected query result: no rows or count missing");
      }

      const exists: boolean = Number(result[0].count) === 1;

      if (!exists) {
        throw new Error("User with email does not exists!");
      }

      const userRow =
        await sql`SELECT id, hash FROM users WHERE mail = ${mail}`;
      if (
        !userRow[0] ||
        userRow[0].id === undefined ||
        userRow[0].hash === undefined
      ) {
        throw new Error("Failed to retrieve new user ID or hash");
      }

      const hash = userRow[0].hash;
      if (!(await compare(password, hash))) {
        throw new Error("Password not correct");
      }

      const id = userRow[0].id;

      return jwt.sign({ id: id }, jwt_key, {
        algorithm: "HS256",
        expiresIn: "1h",
      });
    });

    return token;
  } catch {
    return null;
  }
}

export function AccessToken(refreshToken: string) {
  if (!jwt_key) {
    return null;
  }

  try {
    const id = jwt.verify(refreshToken, jwt_key);
    return jwt.sign({ id: (id as { id: string }).id }, jwt_key, {
      algorithm: "HS256",
      expiresIn: "15m",
    });
  } catch {
    return null;
  }
}

export function ValidateToken(req: VercelRequest, res: VercelResponse) {
  if (!jwt_key) {
    return res.status(500).end();
    return false;
  }

  const accessToken = req.cookies["access-token"];

  try {
    const id = jwt.verify(accessToken, jwt_key);
    return (id as { id: string }).id;
  } catch {
    return res.status(401).end();
    return false;
  }
}
