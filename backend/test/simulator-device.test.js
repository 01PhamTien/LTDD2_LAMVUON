import test from "node:test";
import assert from "node:assert/strict";
import { applyDeviceCommand, createDeviceStatus } from "../src/services/simulator-device.js";

const identity = { farmId: "farm_01", deviceId: "device_01" };

test("ap dung lenh bat may bom", () => {
  const state = applyDeviceCommand(
    { pumpOn: false, fanOn: false },
    { schemaVersion: 1, farmId: "farm_01", deviceId: "device_01", pumpOn: true },
    identity
  );
  assert.deepEqual(state, { pumpOn: true, fanOn: false });
});

test("ap dung lenh tat quat ma giu nguyen may bom", () => {
  const state = applyDeviceCommand(
    { pumpOn: true, fanOn: true },
    { schemaVersion: 1, farmId: "farm_01", deviceId: "device_01", fanOn: false },
    identity
  );
  assert.deepEqual(state, { pumpOn: true, fanOn: false });
});

test("tu choi lenh danh cho thiet bi khac", () => {
  const state = applyDeviceCommand(
    { pumpOn: false, fanOn: false },
    { farmId: "farm_01", deviceId: "device_02", pumpOn: true },
    identity
  );
  assert.equal(state, null);
});

test("tao status co trang thai thiet bi", () => {
  const status = createDeviceStatus({
    ...identity,
    state: { pumpOn: true, fanOn: false },
    recordedAt: "2026-12-08T07:00:00.000Z"
  });
  assert.equal(status.online, true);
  assert.equal(status.pumpOn, true);
  assert.equal(status.fanOn, false);
  assert.equal(status.source, "simulator");
});
