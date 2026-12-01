import test from "node:test";
import assert from "node:assert/strict";

test("tat HTTP telemetry ingest mac dinh trong production", async () => {
  process.env.NODE_ENV = "production";
  delete process.env.ALLOW_HTTP_INGEST;
  const { env } = await import("../src/config/env.js?production-default");
  assert.equal(env.allowHttpIngest, false);
});

test("co the bat HTTP telemetry ingest bang cau hinh ro rang", async () => {
  process.env.NODE_ENV = "production";
  process.env.ALLOW_HTTP_INGEST = "true";
  const { env } = await import("../src/config/env.js?production-enabled");
  assert.equal(env.allowHttpIngest, true);
});
