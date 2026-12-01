import "dotenv/config";
import mqtt from "mqtt";
import { env } from "../src/config/env.js";

const farmId = process.env.SIMULATOR_FARM_ID || env.defaultFarmId;
const deviceId = process.env.SIMULATOR_DEVICE_ID || env.defaultDeviceId;
const requestedScenario = process.argv[2] || "auto";
const interval = env.simulatorIntervalMs;
const mqttClient = env.mqttUrl ? mqtt.connect(env.mqttUrl, {
  username: env.mqttUsername || undefined,
  password: env.mqttPassword || undefined,
  reconnectPeriod: 5000
}) : null;

let tick = 0;
let connected = false;
if (mqttClient) {
  mqttClient.on("connect", () => {
    connected = true;
    console.log("[Simulator] Da ket noi MQTT.");
  });
  mqttClient.on("close", () => { connected = false; });
  mqttClient.on("error", (error) => console.error("[Simulator] MQTT:", error.message));
}

const scenarios = ["normal", "high-temperature", "dry-soil", "gas", "fire", "intrusion"];

function buildTelemetry() {
  const scenario = requestedScenario === "auto"
    ? scenarios[Math.floor(tick / 10) % scenarios.length]
    : requestedScenario;
  const data = {
    schemaVersion: 1,
    farmId,
    deviceId,
    source: "simulator",
    temperature: Number((27 + Math.sin(tick / 4) * 2).toFixed(1)),
    humidity: Number((62 + Math.cos(tick / 5) * 5).toFixed(1)),
    soilMoisture: Number((48 + Math.sin(tick / 7) * 8).toFixed(1)),
    gasLevel: Math.round(110 + Math.random() * 50),
    flameDetected: false,
    motionDetected: false,
    recordedAt: new Date().toISOString()
  };
  if (scenario === "high-temperature") data.temperature = 39;
  if (scenario === "dry-soil") data.soilMoisture = 12;
  if (scenario === "gas") data.gasLevel = 850;
  if (scenario === "fire") data.flameDetected = true;
  if (scenario === "intrusion") data.motionDetected = true;
  if (!scenarios.includes(scenario)) throw new Error("Kich ban khong hop le: " + scenario);
  return { ...data, scenario };
}

async function sendTelemetry(data) {
  const topic = env.mqttTopicPrefix + "/" + farmId + "/" + deviceId + "/telemetry";
  if (mqttClient && connected) {
    mqttClient.publish(topic, JSON.stringify(data), { qos: 1 });
    console.log("[Simulator] MQTT " + data.scenario + " | " + data.temperature + "C | dat " + data.soilMoisture + "%");
    return;
  }
  const response = await fetch(env.simulatorApiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!response.ok) {
    console.error("[Simulator] API loi " + response.status + ": " + await response.text());
    return;
  }
  console.log("[Simulator] HTTP " + data.scenario + " | " + data.temperature + "C | dat " + data.soilMoisture + "%");
}

console.log("[Simulator] Bat dau. Kich ban: " + requestedScenario + ". Chu ky: " + interval + "ms.");
console.log("[Simulator] Neu chua co MQTT_URL, du lieu se gui qua HTTP API.");
await sendTelemetry(buildTelemetry());
setInterval(() => {
  tick += 1;
  sendTelemetry(buildTelemetry()).catch((error) => console.error("[Simulator]", error.message));
}, interval);

process.on("SIGINT", () => {
  if (mqttClient) mqttClient.end();
  process.exit(0);
});
