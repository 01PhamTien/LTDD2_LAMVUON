export const API_BASE_URL = (process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000/api/v1").replace(/\/$/, "");
export const FARM_ID = process.env.EXPO_PUBLIC_FARM_ID || "farm_01";
export const DEVICE_ID = process.env.EXPO_PUBLIC_DEVICE_ID || "device_01";
export const REFRESH_INTERVAL_MS = 5000;
