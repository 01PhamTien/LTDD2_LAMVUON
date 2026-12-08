import { randomUUID } from "node:crypto";
import mongoose from "mongoose";
import { Reading } from "../models/reading.model.js";
import { Device } from "../models/device.model.js";
import { Alert } from "../models/alert.model.js";

const memory = { readings: [], alerts: [], devices: new Map() };
const mongoReady = () => mongoose.connection.readyState === 1;
const toPlain = (value) => value && typeof value.toObject === "function" ? value.toObject() : value;
const clampLimit = (value, fallback = 50) => Math.min(Math.max(Number(value) || fallback, 1), 200);

export async function saveReading(data) {
  const entry = { ...data, _id: randomUUID(), receivedAt: data.receivedAt || new Date() };
  memory.readings.unshift(entry);
  memory.readings.length = Math.min(memory.readings.length, 1000);
  if (mongoReady()) {
    try {
      return toPlain(await Reading.create(data));
    } catch (error) {
      console.warn("[Store] Ghi reading MongoDB that bai:", error.message);
    }
  }
  return entry;
}

export async function listReadings({ farmId, deviceId, limit = 50 } = {}) {
  const safeLimit = clampLimit(limit);
  if (mongoReady()) {
    const query = {};
    if (farmId) query.farmId = farmId;
    if (deviceId) query.deviceId = deviceId;
    try {
      return (await Reading.find(query).sort({ recordedAt: -1 }).limit(safeLimit).lean()).map(toPlain);
    } catch (error) {
      console.warn("[Store] Doc reading MongoDB that bai:", error.message);
    }
  }
  return memory.readings.filter((item) =>
    (!farmId || item.farmId === farmId) && (!deviceId || item.deviceId === deviceId)
  ).slice(0, safeLimit);
}

export async function upsertDevice(data) {
  const existing = memory.devices.get(data.deviceId) || {};
  const merged = {
    ...existing,
    ...data,
    _id: existing._id || randomUUID(),
    updatedAt: new Date()
  };
  if (data.lastSeenAt) merged.lastSeenAt = data.lastSeenAt;
  else if (!existing.lastSeenAt && data.online !== false) merged.lastSeenAt = new Date();
  memory.devices.set(data.deviceId, merged);
  if (mongoReady()) {
    try {
      const doc = await Device.findOneAndUpdate(
        { deviceId: data.deviceId },
        { $set: { ...data, updatedAt: new Date() } },
        { new: true, upsert: true, setDefaultsOnInsert: true }
      );
      return toPlain(doc);
    } catch (error) {
      console.warn("[Store] Ghi device MongoDB that bai:", error.message);
    }
  }
  return merged;
}

export async function getDevice(deviceId, farmId) {
  if (mongoReady()) {
    try {
      const query = { deviceId };
      if (farmId) query.farmId = farmId;
      const doc = await Device.findOne(query).lean();
      if (doc) return toPlain(doc);
    } catch (error) {
      console.warn("[Store] Doc device MongoDB that bai:", error.message);
    }
  }
  const item = memory.devices.get(deviceId);
  return item && (!farmId || item.farmId === farmId) ? item : null;
}

export async function listDevices(farmId) {
  if (mongoReady()) {
    try {
      return (await Device.find(farmId ? { farmId } : {}).sort({ deviceId: 1 }).lean()).map(toPlain);
    } catch (error) {
      console.warn("[Store] Doc devices MongoDB that bai:", error.message);
    }
  }
  return [...memory.devices.values()].filter((item) => !farmId || item.farmId === farmId);
}

export async function createAlert(data) {
  const entry = { ...data, _id: randomUUID(), createdAt: data.createdAt || new Date(), status: data.status || "open" };
  memory.alerts.unshift(entry);
  memory.alerts.length = Math.min(memory.alerts.length, 500);
  if (mongoReady()) {
    try {
      return toPlain(await Alert.create(data));
    } catch (error) {
      console.warn("[Store] Ghi alert MongoDB that bai:", error.message);
    }
  }
  return entry;
}

export async function findRecentAlert({ farmId, deviceId, type, since }) {
  const cached = memory.alerts.find((item) =>
    item.farmId === farmId && item.deviceId === deviceId && item.type === type &&
    item.status === "open" && new Date(item.createdAt).getTime() >= since.getTime()
  );
  if (cached) return cached;
  if (mongoReady()) {
    try {
      const doc = await Alert.findOne({
        farmId, deviceId, type, status: "open", createdAt: { $gte: since }
      }).sort({ createdAt: -1 }).lean();
      if (doc) return toPlain(doc);
    } catch (error) {
      console.warn("[Store] Tim alert gan day that bai:", error.message);
    }
  }
  return null;
}

export async function listAlerts({ farmId, deviceId, status, limit = 50 } = {}) {
  const safeLimit = clampLimit(limit);
  if (mongoReady()) {
    const query = {};
    if (farmId) query.farmId = farmId;
    if (deviceId) query.deviceId = deviceId;
    if (status) query.status = status;
    try {
      return (await Alert.find(query).sort({ createdAt: -1 }).limit(safeLimit).lean()).map(toPlain);
    } catch (error) {
      console.warn("[Store] Doc alerts MongoDB that bai:", error.message);
    }
  }
  return memory.alerts.filter((item) =>
    (!farmId || item.farmId === farmId) &&
    (!deviceId || item.deviceId === deviceId) &&
    (!status || item.status === status)
  ).slice(0, safeLimit);
}

export async function acknowledgeAlert(alertId) {
  const cached = memory.alerts.find((item) => String(item._id) === String(alertId));
  if (cached) {
    cached.status = "acknowledged";
    cached.acknowledgedAt = new Date();
  }
  if (mongoReady()) {
    try {
      const doc = await Alert.findByIdAndUpdate(
        alertId,
        { $set: { status: "acknowledged", acknowledgedAt: new Date() } },
        { new: true }
      ).lean();
      if (doc) return toPlain(doc);
    } catch (error) {
      console.warn("[Store] Cap nhat alert MongoDB that bai:", error.message);
    }
  }
  return cached || null;
}

export async function addPushToken({ farmId, deviceId, token }) {
  const device = await getDevice(deviceId, farmId);
  const tokens = [...new Set([...(device?.pushTokens || []), token])];
  return upsertDevice({
    farmId, deviceId, pushTokens: tokens,
    source: device?.source || "mobile"
  });
}

export async function removePushTokens({ farmId, deviceId, tokens }) {
  const device = await getDevice(deviceId, farmId);
  if (!device) return null;
  const remaining = (device.pushTokens || []).filter((token) => !tokens.includes(token));
  return upsertDevice({ farmId, deviceId, pushTokens: remaining, source: device.source });
}
