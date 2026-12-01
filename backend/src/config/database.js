import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectDatabase() {
  if (!env.mongoUri) {
    console.log("[MongoDB] Chua cau hinh MONGODB_URI, su dung in-memory store.");
    return false;
  }

  try {
    await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 5000 });
    console.log("[MongoDB] Da ket noi.");
    return true;
  } catch (error) {
    console.error("[MongoDB] Khong the ket noi, tiep tuc bang in-memory store:", error.message);
    return false;
  }
}
