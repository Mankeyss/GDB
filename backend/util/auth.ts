import sql from "../util/db";
import jwt from "jsonwebtoken";
import { hash, compare } from "./hash";
require("dotenv").config();

const jwt_key = process.env.JWT_PRIVATE_KEY;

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

      return jwt.sign(id, jwt_key, { algorithm: "RS256", expiresIn: "1h" });
    });

    return token;
  } catch (e: any) {
    console.error(e);
    return null;
  }
}

export async function Login(
  mail: string,
  password: string
): Promise<string | null> {
  sql.begin(() => {});

  const exists: Boolean =
    (await sql`SELECT COUNT(*) FROM users WHERE mail = ${mail}`).length == 1;
  if (!exists) {
    return null;
  }
  const { hash, id } = (
    await sql`SELECT hash, id FROM users WHERE mail = ${mail}`
  )[0]!;
  if (!compare(hash, password)) {
    return null;
  }

  if (!jwt_key) {
    return null;
  }

  return jwt.sign(id, jwt_key, { algorithm: "RS256", expiresIn: "1h" });
}
