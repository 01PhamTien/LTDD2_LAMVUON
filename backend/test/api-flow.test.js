import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";

process.env.NODE_ENV = "test";
process.env.MQTT_URL = "";
process.env.MONGODB_URI = "";

const { default: app } = await import("../src/app.js");

test("API hoat dong tu telemetry den canh bao va dieu khien", async (t) => {
  const server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));

  const address = server.address();
  const baseUrl = "http://127.0.0.1:" + address.port + "/api/v1";
  const farmId = "farm_test_" + randomUUID();
  const deviceId = "device_test_" + randomUUID();

  const healthResponse = await fetch(baseUrl + "/health");
  const health = await healthResponse.json();
  assert.equal(health.success, true);
  assert.equal(healthResponse.headers.get("cache-control"), "no-store");
  assert.equal(healthResponse.headers.get("etag"), null);

  const telemetryResponse = await fetch(baseUrl + "/telemetry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      schemaVersion: 1,
      farmId,
      deviceId,
      source: "simulator",
      temperature: 40,
      humidity: 65,
      soilMoisture: 45,
      gasLevel: 100,
      flameDetected: false,
      motionDetected: false,
      recordedAt: new Date().toISOString()
    })
  });
  assert.equal(telemetryResponse.status, 201);
  const telemetry = await telemetryResponse.json();
  assert.equal(telemetry.success, true);
  assert.equal(telemetry.data.alerts[0].type, "temperature_high");

  const overviewResponse = await fetch(baseUrl + "/farms/" + farmId + "/overview");
  const overview = await overviewResponse.json();
  assert.equal(overview.data.latest.temperature, 40);
  assert.equal(overview.data.openAlertCount, 1);

  const controlResponse = await fetch(baseUrl + "/devices/" + deviceId + "/control", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ farmId, pumpOn: true })
  });
  const control = await controlResponse.json();
  assert.equal(control.success, true);
  assert.equal(control.data.simulated, true);
  assert.equal(control.data.device.pumpOn, true);

  const alertId = telemetry.data.alerts[0]._id;
  const acknowledgeResponse = await fetch(baseUrl + "/alerts/" + alertId + "/acknowledge", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({})
  });
  const acknowledged = await acknowledgeResponse.json();
  assert.equal(acknowledged.success, true);
  assert.equal(acknowledged.data.status, "acknowledged");
});
