import "dotenv/config";
import mqtt from "mqtt";
import { env } from "../src/config/env.js";
import { applyDeviceCommand, createDeviceStatus } from "../src/services/simulator-device.js";

const farmId = process.env.SIMULATOR_FARM_ID || env.defaultFarmId;
const deviceId = process.env.SIMULATOR_DEVICE_ID || env.defaultDeviceId;
const requestedScenario = process.argv[2] || "auto";
const interval = env.simulatorIntervalMs;
const controlTopic = env.mqttTopicPrefix + "/" + farmId + "/" + deviceId + "/control";
const statusTopic = env.mqttTopicPrefix + "/" + farmId + "/" + deviceId + "/status";
const telemetryTopic = env.mqttTopicPrefix + "/" + farmId + "/" + deviceId + "/telemetry";

const deviceState = { pumpOn: false, fanOn: false };
let tick = 0;
let connected = false;
let stopping = false;
let mqttWaitLogged = false;

const mqttClient = env.mqttUrl ? mqtt.connect(env.mqttUrl, {
  username: env.mqttUsername || undefined,
  password: env.mqttPassword || undefined,
  reconnectPeriod: 5000,
  connectTimeout: 10000,
  will: {
    topic: statusTopic,
    payload: JSON.stringify(createDeviceStatus({
      farmId, deviceId, state: deviceState, online: false
    })),
    qos: 1,
    retain: true
  }
}) : null;

function publishStatus() {
  if (!mqttClient?.connected) return;
  const status = createDeviceStatus({
    farmId, deviceId, source: "simulator", state: deviceState, online: true
  });
  mqttClient.publish(statusTopic, JSON.stringify(status), { qos: 1, retain: true }, (error) => {
    if (error) console.error("[Simulator] Khong gui duoc status:", error.message);
    else console.log("[Simulator] STATUS pump=" + deviceState.pumpOn + " fan=" + deviceState.fanOn);
  });
}

if (mqttClient) {
  mqttClient.on("connect", () => {
    connected = true;
    mqttWaitLogged = false;
    console.log("[Simulator] Da ket noi MQTT.");
    mqttClient.subscribe(controlTopic, { qos: 1 }, (error) => {
      if (error) {
        console.error("[Simulator] Khong subscribe duoc control:", error.message);
        return;
      }
      console.log("[Simulator] Dang lang nghe lenh: " + controlTopic);
      publishStatus();
    });
  });

  mqttClient.on("close", () => {
    connected = false;
    console.log("[Simulator] MQTT da ngat ket noi.");
  });
  mqttClient.on("reconnect", () => console.log("[Simulator] Dang ket noi lai MQTT..."));
  mqttClient.on("error", (error) => console.error("[Simulator] MQTT:", error.message));

  mqttClient.on("message", (topic, buffer) => {
    if (topic !== controlTopic) return;
    try {
      const command = JSON.parse(buffer.toString());
      const nextState = applyDeviceCommand(deviceState, command, { farmId, deviceId });
      if (!nextState) {
        console.warn("[Simulator] Bo qua lenh control khong hop le hoac khong dung thiet bi.");
        return;
      }

      deviceState.pumpOn = nextState.pumpOn;
      deviceState.fanOn = nextState.fanOn;
      console.log("[Simulator] Da thuc thi lenh " + (command.commandId || "khong-co-id"));
      publishStatus();
    } catch (error) {
      console.error("[Simulator] Khong doc duoc lenh control:", error.message);
    }
  });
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
    pumpOn: deviceState.pumpOn,
    fanOn: deviceState.fanOn,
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
  if (mqttClient) {
    if (!connected) {
      if (!mqttWaitLogged) {
        console.warn("[Simulator] MQTT da duoc cau hinh nhung chua ket noi; tam thoi khong gui telemetry.");
        mqttWaitLogged = true;
      }
      return;
    }
    mqttClient.publish(telemetryTopic, JSON.stringify(data), { qos: 1 }, (error) => {
      if (error) console.error("[Simulator] Gui telemetry MQTT that bai:", error.message);
    });
    console.log("[Simulator] MQTT " + data.scenario + " | " + data.temperature + "C | dat " + data.soilMoisture + "% | pump=" + data.pumpOn + " fan=" + data.fanOn);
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
console.log(mqttClient
  ? "[Simulator] Che do MQTT: publish telemetry va subscribe control/status."
  : "[Simulator] Che do HTTP: chua cau hinh MQTT_URL, lenh duoc mo phong boi Backend.");

await sendTelemetry(buildTelemetry());
const timer = setInterval(() => {
  tick += 1;
  sendTelemetry(buildTelemetry()).catch((error) => console.error("[Simulator]", error.message));
}, interval);

async function shutdown() {
  if (stopping) return;
  stopping = true;
  clearInterval(timer);

  if (mqttClient?.connected) {
    const offlineStatus = createDeviceStatus({
      farmId, deviceId, state: deviceState, online: false
    });
    mqttClient.publish(statusTopic, JSON.stringify(offlineStatus), { qos: 1, retain: true }, () => {
      mqttClient.end(false, {}, () => process.exit(0));
    });
    setTimeout(() => process.exit(0), 1500).unref();
    return;
  }

  if (mqttClient) mqttClient.end();
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
