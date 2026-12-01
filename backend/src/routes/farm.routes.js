import { Router } from "express";
import { listAlerts, listDevices, listReadings } from "../repositories/store.js";

const router = Router();

router.get("/:farmId/overview", async (req, res, next) => {
  try {
    const farmId = req.params.farmId;
    const [readings, alerts, devices] = await Promise.all([
      listReadings({ farmId, limit: 1 }),
      listAlerts({ farmId, status: "open", limit: 10 }),
      listDevices(farmId)
    ]);
    res.json({
      success: true,
      data: { farmId, latest: readings[0] || null, devices, openAlertCount: alerts.length, recentAlerts: alerts }
    });
  } catch (error) { next(error); }
});

router.get("/:farmId/readings", async (req, res, next) => {
  try {
    const data = await listReadings({
      farmId: req.params.farmId,
      deviceId: req.query.deviceId,
      limit: req.query.limit
    });
    res.json({ success: true, data });
  } catch (error) { next(error); }
});

router.get("/:farmId/alerts", async (req, res, next) => {
  try {
    const data = await listAlerts({
      farmId: req.params.farmId,
      deviceId: req.query.deviceId,
      status: req.query.status,
      limit: req.query.limit
    });
    res.json({ success: true, data });
  } catch (error) { next(error); }
});

export default router;
