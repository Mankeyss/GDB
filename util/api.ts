import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const baseUrl: string =
  process.env.NODE_ENV === "production"
    ? process.env.NEXT_PUBLIC_API_ENDPOINT || ""
    : "http://localhost:3000";

const api = axios.create({
  baseURL: baseUrl,
});

export default api;
