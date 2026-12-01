import { Router } from "express";
import { env } from "../config/env.js";
import { acknowledgeAlert, listAlerts } from "../repositories/store.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const data = await listAlerts({
      farmId: req.query.farmId || env.defaultFarmId,
      status: req.query.status,
      limit: req.query.limit
    });
    res.json({ success: true, data });
  } catch (error) { next(error); }
});

router.patch("/:alertId/acknowledge", async (req, res, next) => {
  try {
    const alert = await acknowledgeAlert(req.params.alertId);
    if (!alert) return res.status(404).json({ success: false, message: "Khong tim thay canh bao." });
    res.json({ success: true, data: alert });
  } catch (error) { next(error); }
});

export default router;
