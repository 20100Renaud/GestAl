export const IS_DEMO = import.meta.env.VITE_DEMO_MODE === "true";

export const API_URL = IS_DEMO
  ? ""
  : import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export const DEMO_STORAGE_KEY = "gestal_demo_database";
export const DEMO_AUTH_KEY = "gestal_demo_authenticated";
export const DEMO_VERSION = "1.0.8";
