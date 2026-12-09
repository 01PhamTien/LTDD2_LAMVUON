import test from "node:test";
import assert from "node:assert/strict";
import { evaluateRules } from "../src/services/alert.service.js";

const base = {
  temperature: 27,
  humidity: 60,
  soilMoisture: 55,
  flameDetected: false,
  motionDetected: false
};

test("khong tao canh bao voi du lieu binh thuong", () => {
  assert.deepEqual(evaluateRules(base), []);
});

test("phat hien nhiet do cao va dat kho", () => {
  const alerts = evaluateRules({ ...base, temperature: 40, soilMoisture: 10 });
  assert.deepEqual(alerts.map((item) => item.type), ["temperature_high", "soil_dry"]);
});

test("phat hien lua va xam nhap", () => {
  const alerts = evaluateRules({
    ...base, flameDetected: true, motionDetected: true
  });
  assert.deepEqual(alerts.map((item) => item.type), ["fire_detected", "intrusion_detected"]);
});
