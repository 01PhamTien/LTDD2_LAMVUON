import { eventBus } from "../lib/event-bus.js";
import { getDevice, saveReading, upsertDevice } from "../repositories/store.js";
import { processTelemetryAlerts } from "./alert.service.js";

export function validateTelemetry(payload) {
  const errors = [];
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { valid: false, errors: ["Payload phai la object JSON."] };
  }
  for (const field of ["farmId", "deviceId"]) {
    if (typeof payload[field] !== "string" || !payload[field].trim()) errors.push(field + " la truong bat buoc.");
  }
  if (payload.schemaVersion !== undefined && Number(payload.schemaVersion) !== 1) {
    errors.push("schemaVersion hien chi ho tro phien ban 1.");
  }
  if (payload.source && !["wokwi", "simulator", "esp32"].includes(payload.source)) {
    errors.push("source phai la wokwi, simulator hoac esp32.");
  }

  const ranges = {
    temperature: [-40, 125],
    humidity: [0, 100],
    soilMoisture: [0, 100],
    gasLevel: [0, 1000]
  };
  for (const [field, range] of Object.entries(ranges)) {
    if (!Number.isFinite(Number(payload[field])) || Number(payload[field]) < range[0] || Number(payload[field]) > range[1]) {
      errors.push(field + " phai nam trong khoang " + range[0] + " den " + range[1] + ".");
    }
  }
  for (const field of ["flameDetected", "motionDetected"]) {
    if (typeof payload[field] !== "boolean") errors.push(field + " phai la boolean.");
  }
  for (const field of ["pumpOn", "fanOn"]) {
    if (payload[field] !== undefined && typeof payload[field] !== "boolean") errors.push(field + " phai la boolean neu duoc gui.");
  }
  if (payload.recordedAt && Number.isNaN(Date.parse(payload.recordedAt))) errors.push("recordedAt phai la ISO-8601 hop le.");
  return { valid: errors.length === 0, errors };
}

export async function ingestTelemetry(payload) {
  const validation = validateTelemetry(payload);
  if (!validation.valid) {
    const error = new Error("Du lieu telemetry khong hop le.");
    error.status = 400;
    error.details = validation.errors;
    throw error;
  }

  const previousDevice = await getDevice(payload.deviceId, payload.farmId);
  const receivedAt = new Date();
  const normalized = {
    schemaVersion: Number(payload.schemaVersion) || 1,
    farmId: payload.farmId.trim(),
    deviceId: payload.deviceId.trim(),
    source: payload.source || "simulator",
    temperature: Number(payload.temperature),
    humidity: Number(payload.humidity),
    soilMoisture: Number(payload.soilMoisture),
    gasLevel: Number(payload.gasLevel),
    flameDetected: payload.flameDetected,
    motionDetected: payload.motionDetected,
    pumpOn: typeof payload.pumpOn === "boolean" ? payload.pumpOn : Boolean(previousDevice?.pumpOn),
    fanOn: typeof payload.fanOn === "boolean" ? payload.fanOn : Boolean(previousDevice?.fanOn),
    recordedAt: payload.recordedAt ? new Date(payload.recordedAt) : receivedAt,
    receivedAt
  };

  const reading = await saveReading(normalized);
  const device = await upsertDevice({
    farmId: normalized.farmId,
    deviceId: normalized.deviceId,
    source: normalized.source,
    online: true,
    pumpOn: normalized.pumpOn,
    fanOn: normalized.fanOn,
    lastSeenAt: receivedAt,
    offlineAt: null
  });
  eventBus.emit("telemetry", reading);
  eventBus.emit("device-status", device);
  const alerts = await processTelemetryAlerts(normalized);
  return { reading, device, alerts };
}
