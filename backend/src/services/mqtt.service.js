import mqtt from "mqtt";
import { env } from "../config/env.js";
import { upsertDevice, createAlert } from "../repositories/store.js";
import { ingestTelemetry } from "./telemetry.service.js";
import { eventBus } from "../lib/event-bus.js";

let client = null;

export function getMqttStatus() {
  return { configured: Boolean(env.mqttUrl), connected: Boolean(client?.connected) };
}

export function startMqtt() {
  if (!env.mqttUrl) {
    console.log("[MQTT] Chua cau hinh MQTT_URL, bo qua ket noi broker.");
    return null;
  }

  client = mqtt.connect(env.mqttUrl, {
    username: env.mqttUsername || undefined,
    password: env.mqttPassword || undefined,
    reconnectPeriod: 5000,
    connectTimeout: 10000,
    clean: true
  });

  client.on("connect", () => {
    console.log("[MQTT] Da ket noi broker.");
    const prefix = env.mqttTopicPrefix;
    client.subscribe([
      prefix + "/+/+/telemetry",
      prefix + "/+/+/status",
      prefix + "/+/+/alerts"
    ], { qos: 1 });
    eventBus.emit("mqtt-status", { connected: true });
  });
  client.on("reconnect", () => console.log("[MQTT] Dang ket noi lai..."));
  client.on("error", (error) => console.error("[MQTT] Loi:", error.message));
  client.on("close", () => eventBus.emit("mqtt-status", { connected: false }));

  client.on("message", async (topic, buffer) => {
    try {
      const topicPrefix = env.mqttTopicPrefix + "/";
      if (!topic.startsWith(topicPrefix)) return;

      const parts = topic.slice(topicPrefix.length).split("/");
      if (parts.length !== 3) {
        console.warn("[MQTT] Bo qua topic sai cau truc:", topic);
        return;
      }

      const [farmId, deviceId, kind] = parts;
      const payload = JSON.parse(buffer.toString());

      if (payload.farmId && payload.farmId !== farmId) {
        console.warn("[MQTT] Bo qua message sai farmId:", topic);
        return;
      }
      if (payload.deviceId && payload.deviceId !== deviceId) {
        console.warn("[MQTT] Bo qua message sai deviceId:", topic);
        return;
      }

      if (kind === "telemetry") {
        try {
          await ingestTelemetry({ ...payload, farmId, deviceId });
        } catch (error) {
          const details = Array.isArray(error.details) ? error.details.join("; ") : error.message;
          console.warn("[MQTT] Bo qua telemetry khong hop le:", topic, "|", details);
        }
      } else if (kind === "status") {
        const online = payload.online !== false;
        const statusAt = new Date();
        const device = await upsertDevice({
          ...payload,
          farmId,
          deviceId,
          online,
          lastStatusAt: statusAt,
          ...(online
            ? { lastSeenAt: statusAt, offlineAt: null }
            : { offlineAt: statusAt })
        });
        eventBus.emit("device-status", device);
        console.log("[MQTT] Device status:", deviceId, online ? "ONLINE" : "OFFLINE");
      } else if (kind === "alerts") {
        const alert = await createAlert({
          ...payload, farmId, deviceId, status: "open",
          severity: payload.severity || "warning",
          createdAt: new Date()
        });
        eventBus.emit("alert", alert);
      }
    } catch (error) {
      console.error("[MQTT] Khong xu ly duoc message:", topic, error.message);
    }
  });
  return client;
}

export function publishControl(farmId, deviceId, command) {
  if (!client?.connected) return Promise.resolve(false);
  const topic = env.mqttTopicPrefix + "/" + farmId + "/" + deviceId + "/control";
  return new Promise((resolve) => {
    client.publish(topic, JSON.stringify(command), { qos: 1, retain: false }, (error) => resolve(!error));
  });
}
