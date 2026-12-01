import { Router } from "express";
import { env } from "../config/env.js";
import { ingestTelemetry } from "../services/telemetry.service.js";

const router = Router();
router.post("/", async (req, res, next) => {
  try {
    if (!env.allowHttpIngest && env.nodeEnv === "production") {
      return res.status(403).json({ success: false, message: "HTTP telemetry ingest da bi tat." });
    }
    const result = await ingestTelemetry(req.body);
    res.status(201).json({ success: true, data: result });
  } catch (error) { next(error); }
});
export default router;
