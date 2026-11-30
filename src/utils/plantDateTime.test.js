const assert = require("node:assert/strict");
const test = require("node:test");
const {
  getPlantDateKey,
  getPlantTime,
  parsePlantDateTime,
} = require("./plantDateTime");

test("plant-local date and time parse to the matching UTC instant", () => {
  const parsed = parsePlantDateTime("2026-10-07T07:00");

  assert.equal(parsed.toISOString(), "2026-10-07T01:30:00.000Z");
});

test("offset timestamps retain their instant and use the plant calendar date", () => {
  const parsed = parsePlantDateTime("2026-10-06T18:30:00.000Z");

  assert.equal(getPlantDateKey(parsed), "2026-10-07");
  assert.equal(getPlantTime(parsed), "00:00");
});

test("invalid plant-local dates are rejected", () => {
  assert.equal(parsePlantDateTime("2026-02-31T07:00"), null);
});
