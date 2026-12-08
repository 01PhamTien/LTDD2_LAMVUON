import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { getDevice, upsertDevice } from "../src/repositories/store.js";

test("giu lastSeenAt khi nhan Last Will offline", async () => {
  const farmId = "farm_presence_" + randomUUID();
  const deviceId = "device_presence_" + randomUUID();
  const lastSeenAt = new Date("2026-12-08T07:57:34.000Z");
  const offlineAt = new Date("2026-12-08T08:02:29.000Z");

  await upsertDevice({
    farmId, deviceId, source: "wokwi", online: true,
    lastSeenAt, pumpOn: false, fanOn: false
  });

  const device = await upsertDevice({
    farmId, deviceId, source: "wokwi", online: false,
    lastStatusAt: offlineAt, offlineAt
  });

  assert.equal(device.online, false);
  assert.equal(new Date(device.lastSeenAt).toISOString(), lastSeenAt.toISOString());
  assert.equal(new Date(device.offlineAt).toISOString(), offlineAt.toISOString());
  assert.equal(new Date(device.lastStatusAt).toISOString(), offlineAt.toISOString());

  const stored = await getDevice(deviceId, farmId);
  assert.equal(stored.online, false);
  assert.equal(new Date(stored.lastSeenAt).toISOString(), lastSeenAt.toISOString());
});
