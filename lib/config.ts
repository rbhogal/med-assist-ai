const isDebug = process.env.NEXT_PUBLIC_DEBUG === "true";

export const BASE_API_URL = isDebug
  ? process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
  : process.env.NEXT_PUBLIC_PROD_API_URL;
