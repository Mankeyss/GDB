import "dotenv";

const baseUrl: string =
  process.env.NODE_ENV === "production"
    ? process.env.PUBLIC_API_ENDPOINT || ""
    : "http://localhost:4000";

export default baseUrl;
