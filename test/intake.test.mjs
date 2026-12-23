import test from "node:test";
import assert from "node:assert/strict";
import { getProposal, getAllSlugs } from "../src/lib/proposals.ts";
import { validateIntakeData } from "../src/lib/validate-submission.ts";

const demo = getProposal("demo");
const accepts = fields => validateIntakeData(demo.intake, fields).ok;

test("only the fictional demo exists and its milestones balance", () => {
  assert.deepEqual(getAllSlugs(), ["demo"]);
  assert.equal(getProposal("unknown"), null);
  assert.equal(demo.pricing.schedule.reduce((n, item) => n + item.amount, 0), demo.pricing.total);
});

test("calendar handoff is only required when the section is visible", () => {
  assert.ok(accepts({ crew: "A", schedule: "board" }));
  assert.ok(!accepts({ crew: "A", schedule: "calendar" }));
  assert.ok(accepts({ crew: "A", schedule: "calendar", platform: "Example" }));
});

test("declared, bounded fields only", () => {
  for (const input of [{}, {crew: " "}, {crew: "A", extra: "x"}, {crew: "A", schedule: "other"}, {crew: "x".repeat(201)}]) {
    assert.ok(!accepts(input));
  }
});
