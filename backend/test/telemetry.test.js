import test from "node:test";
import assert from "node:assert/strict";
import { validateTelemetry } from "../src/services/telemetry.service.js";

const validPayload = {
  farmId: "farm_01",
  deviceId: "device_01",
  schemaVersion: 1,
  source: "simulator",
  temperature: 28,
  humidity: 60,
  soilMoisture: 45,
  flameDetected: false,
  motionDetected: false
};

test("chap nhan telemetry DHT11 va cam bien dat hop le khong can gasLevel", () => {
  assert.equal(validateTelemetry(validPayload).valid, true);
});

test("tu choi telemetry ngoai khoang", () => {
  const result = validateTelemetry({ ...validPayload, soilMoisture: 150 });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((item) => item.includes("soilMoisture")));
});

test("tu choi telemetry thieu dinh danh", () => {
  const result = validateTelemetry({ ...validPayload, farmId: "" });
  assert.equal(result.valid, false);
});

test("tu choi schema khong duoc ho tro", () => {
  const result = validateTelemetry({ ...validPayload, schemaVersion: 2 });
  assert.equal(result.valid, false);
});
