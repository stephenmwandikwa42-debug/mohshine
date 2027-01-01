import assert from "node:assert/strict";
import test from "node:test";

import { estimate } from "./price-list";

const choice = { size: "s2", services: ["deep", "fumigation"], counts: { sofa: 5, carpet: 0 } };

test("adds the known prices for the chosen size", () => {
  const result = estimate(choice, { "deep-s2": 6000, "fumigation-s2": 4000, sofa: 300 });
  assert.equal(result.total, 11500);
  assert.equal(result.complete, true);
});

test("a missing price is listed, never counted as free", () => {
  const result = estimate(choice, { "deep-s1": 5000, "deep-s2": 6000 });
  assert.equal(result.total, 6000);
  assert.equal(result.complete, false);
  assert.equal(result.lines.filter((line) => line.price === undefined).length, 2);
});
