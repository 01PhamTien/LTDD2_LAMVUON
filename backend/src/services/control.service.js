import { randomUUID } from "node:crypto";
import { env } from "../config/env.js";
import { eventBus } from "../lib/event-bus.js";
import { upsertDevice } from "../repositories/store.js";
import { publishControl } from "./mqtt.service.js";

export async function controlDevice({ farmId, deviceId, pumpOn, fanOn }) {
  if (typeof pumpOn !== "boolean" && typeof fanOn !== "boolean") {
    const error = new Error("Can gui pumpOn hoac fanOn dang boolean.");
    error.status = 400;
    throw error;
  }

  const command = {
    schemaVersion: 1,
    commandId: randomUUID(),
    farmId,
    deviceId,
    issuedAt: new Date().toISOString()
  };
  if (typeof pumpOn === "boolean") command.pumpOn = pumpOn;
  if (typeof fanOn === "boolean") command.fanOn = fanOn;

  const published = await publishControl(farmId, deviceId, command);
  if (env.mqttUrl && !published) {
    const error = new Error("MQTT Broker chua ket noi; khong the gui lenh xuong ESP32.");
    error.status = 503;
    throw error;
  }

  if (!env.mqttUrl) {
    const device = await upsertDevice({
      farmId, deviceId, source: "simulator", online: true,
      ...(typeof pumpOn === "boolean" ? { pumpOn } : {}),
      ...(typeof fanOn === "boolean" ? { fanOn } : {}),
      lastSeenAt: new Date()
    });
    eventBus.emit("device-status", device);
    return { accepted: true, simulated: true, command, device };
  }
  return { accepted: true, simulated: false, command };
}
