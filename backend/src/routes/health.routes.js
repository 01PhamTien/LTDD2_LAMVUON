import { Router } from "express";
import mongoose from "mongoose";
import { getMqttStatus } from "../services/mqtt.service.js";

const router = Router();
router.get("/", (_req, res) => {
  res.json({
    success: true,
    data: {
      service: "smart-farm-backend",
      status: "ok",
      time: new Date().toISOString(),
      database: mongoose.connection.readyState === 1 ? "connected" : "memory",
      mqtt: getMqttStatus()
    }
  });
});
export default router;
