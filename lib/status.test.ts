import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { buildHealthPayload } from "./status.ts";

describe("buildHealthPayload", () => {
  it("returns ok status and provided environment", () => {
    const result = buildHealthPayload("staging");
    assert.equal(result.status, "ok");
    assert.equal(result.environment, "staging");
    assert.ok(Date.parse(result.timestamp));
  });

  it("falls back to development when env is omitted", () => {
    const result = buildHealthPayload();
    assert.equal(result.environment, "development");
  });
});