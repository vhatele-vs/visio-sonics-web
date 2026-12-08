import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { describe, it } from "node:test";

import { isValidSanitySignature } from "../lib/security/sanityWebhook.ts";

const secret = "test-secret";
const body = JSON.stringify({ _type: "caseStudy", slug: "luxury-residence" });
const timestamp = String(Date.now());
const signature = createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("base64url");
const header = `t=${timestamp},v1=${signature}`;

describe("isValidSanitySignature", () => {
  it("accepts a correctly signed request", () => {
    assert.equal(isValidSanitySignature(body, header, secret), true);
  });

  it("rejects the wrong secret", () => {
    assert.equal(isValidSanitySignature(body, header, "other-secret"), false);
  });

  it("rejects a tampered body", () => {
    assert.equal(isValidSanitySignature(`${body} `, header, secret), false);
  });

  it("rejects a tampered signature", () => {
    const tampered = `t=${timestamp},v1=${signature.slice(0, -2)}AA`;
    assert.equal(isValidSanitySignature(body, tampered, secret), false);
  });

  it("rejects a tampered timestamp", () => {
    assert.equal(isValidSanitySignature(body, `t=${Number(timestamp) + 1},v1=${signature}`, secret), false);
  });

  it("rejects a missing header, an empty secret and malformed headers", () => {
    assert.equal(isValidSanitySignature(body, null, secret), false);
    assert.equal(isValidSanitySignature(body, header, ""), false);
    assert.equal(isValidSanitySignature(body, "nonsense", secret), false);
    assert.equal(isValidSanitySignature(body, `t=${timestamp},v1=abc`, secret), false);
  });
});
