import { Router } from "express";
import { env } from "../config/env.js";
import { addPushToken, getDevice, listDevices } from "../repositories/store.js";
import { controlDevice } from "../services/control.service.js";
import { sendTestNotification } from "../services/notification.service.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const data = await listDevices(req.query.farmId || env.defaultFarmId);
    res.json({ success: true, data });
  } catch (error) { next(error); }
});

router.get("/:deviceId", async (req, res, next) => {
  try {
    const device = await getDevice(req.params.deviceId, req.query.farmId || env.defaultFarmId);
    if (!device) return res.status(404).json({ success: false, message: "Khong tim thay thiet bi." });
    res.json({ success: true, data: device });
  } catch (error) { next(error); }
});

router.post("/:deviceId/control", async (req, res, next) => {
  try {
    const result = await controlDevice({
      farmId: req.body.farmId || env.defaultFarmId,
      deviceId: req.params.deviceId,
      pumpOn: req.body.pumpOn,
      fanOn: req.body.fanOn
    });
    res.json({ success: true, data: result });
  } catch (error) { next(error); }
});

router.put("/:deviceId/push-token", async (req, res, next) => {
  try {
    const token = req.body.token;
    if (typeof token !== "string" || !token.trim()) {
      return res.status(400).json({ success: false, message: "token la truong bat buoc." });
    }
    const device = await addPushToken({
      farmId: req.body.farmId || env.defaultFarmId,
      deviceId: req.params.deviceId,
      token: token.trim()
    });
    res.json({ success: true, data: { deviceId: device.deviceId, registered: true } });
  } catch (error) { next(error); }
});

router.post("/:deviceId/test-notification", async (req, res, next) => {
  try {
    if (env.nodeEnv === "production") {
      return res.status(404).json({ success: false, message: "Khong tim thay API." });
    }
    const result = await sendTestNotification({
      farmId: req.body.farmId || env.defaultFarmId,
      deviceId: req.params.deviceId
    });
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
});

export default router;
