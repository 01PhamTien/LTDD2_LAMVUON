const numberValue = (value, fallback) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const nodeEnv = process.env.NODE_ENV || "development";
const allowHttpIngest = process.env.ALLOW_HTTP_INGEST === undefined
  ? nodeEnv !== "production"
  : process.env.ALLOW_HTTP_INGEST === "true";

export const env = Object.freeze({
  nodeEnv,
  port: numberValue(process.env.PORT, 3000),
  corsOrigin: process.env.CORS_ORIGIN || "*",
  defaultFarmId: process.env.DEFAULT_FARM_ID || "farm_01",
  defaultDeviceId: process.env.DEFAULT_DEVICE_ID || "device_01",
  allowHttpIngest,
  mongoUri: process.env.MONGODB_URI || "",
  mqttUrl: process.env.MQTT_URL || "",
  mqttUsername: process.env.MQTT_USERNAME || "",
  mqttPassword: process.env.MQTT_PASSWORD || "",
  mqttTopicPrefix: (process.env.MQTT_TOPIC_PREFIX || "smartfarm/ltdd2_lamvuon").replace(/\/+$/, ""),
  alertCooldownMs: numberValue(process.env.ALERT_COOLDOWN_MS, 120000),
  simulatorIntervalMs: numberValue(process.env.SIMULATOR_INTERVAL_MS, 5000),
  simulatorApiUrl: process.env.SIMULATOR_API_URL || "http://localhost:3000/api/v1/telemetry",
  firebaseServiceAccountJson: process.env.FIREBASE_SERVICE_ACCOUNT_JSON || "",
  firebaseServiceAccountPath: process.env.FIREBASE_SERVICE_ACCOUNT_PATH || "./firebase-service-account.json",
  thresholds: Object.freeze({
    temperatureMax: numberValue(process.env.TEMPERATURE_MAX, 35),
    temperatureMin: numberValue(process.env.TEMPERATURE_MIN, 10),
    soilMoistureMin: numberValue(process.env.SOIL_MOISTURE_MIN, 30),
    gasLevelMax: numberValue(process.env.GAS_LEVEL_MAX, 600)
  })
});
