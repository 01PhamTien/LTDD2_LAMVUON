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
      const parts = topic.split("/");
      if (parts.length !== 4 || parts[0] !== env.mqttTopicPrefix) {
        throw new Error("MQTT topic khong dung cau truc.");
      }
      const payload = JSON.parse(buffer.toString());
      const farmId = parts[1];
      const deviceId = parts[2];
      const kind = parts[3];

      if (payload.farmId && payload.farmId !== farmId) {
        throw new Error("farmId trong payload khong khop topic.");
      }
      if (payload.deviceId && payload.deviceId !== deviceId) {
        throw new Error("deviceId trong payload khong khop topic.");
      }

      if (kind === "telemetry") {
        await ingestTelemetry({ ...payload, farmId, deviceId });
      } else if (kind === "status") {
        const device = await upsertDevice({
          ...payload, farmId, deviceId,
          online: payload.online !== false,
          lastSeenAt: new Date()
        });
        eventBus.emit("device-status", device);
      } else if (kind === "alerts") {
        const alert = await createAlert({
          ...payload, farmId, deviceId, status: "open",
          severity: payload.severity || "warning",
          createdAt: new Date()
        });
        eventBus.emit("alert", alert);
      }
    } catch (error) {
      console.error("[MQTT] Khong xu ly duoc message:", error.message);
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
