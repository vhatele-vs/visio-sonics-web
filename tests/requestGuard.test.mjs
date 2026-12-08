import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { isRateLimited, rememberSubmission, wasRecentlySubmitted } from "../lib/security/requestGuard.ts";

describe("isRateLimited", () => {
  it("allows up to the limit and then blocks", () => {
    const now = 1_000_000;
    for (let i = 0; i < 3; i += 1) {
      assert.equal(isRateLimited("limit-block", 3, 60_000, now + i), false);
    }
    assert.equal(isRateLimited("limit-block", 3, 60_000, now + 10), true);
  });

  it("allows requests again once the window has passed", () => {
    const now = 2_000_000;
    for (let i = 0; i < 2; i += 1) isRateLimited("limit-window", 2, 1_000, now);
    assert.equal(isRateLimited("limit-window", 2, 1_000, now + 500), true);
    assert.equal(isRateLimited("limit-window", 2, 1_000, now + 1_500), false);
  });

  it("tracks each key separately", () => {
    const now = 3_000_000;
    isRateLimited("limit-a", 1, 60_000, now);
    assert.equal(isRateLimited("limit-a", 1, 60_000, now + 1), true);
    assert.equal(isRateLimited("limit-b", 1, 60_000, now + 1), false);
  });
});

describe("duplicate submission guard", () => {
  it("only flags a fingerprint after it was remembered, and only within the window", () => {
    const now = 4_000_000;
    assert.equal(wasRecentlySubmitted("dup-1", 120_000, now), false);
    rememberSubmission("dup-1", now);
    assert.equal(wasRecentlySubmitted("dup-1", 120_000, now + 60_000), true);
    assert.equal(wasRecentlySubmitted("dup-1", 120_000, now + 121_000), false);
    assert.equal(wasRecentlySubmitted("dup-2", 120_000, now), false);
  });
});
