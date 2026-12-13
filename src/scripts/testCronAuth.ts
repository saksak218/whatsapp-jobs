import assert from "node:assert/strict";
import { isCronAuthorized } from "../utils/cronAuth.js";

const secret = "test-only-secret";
assert.equal(isCronAuthorized(`Bearer ${secret}`, secret), true);
assert.equal(isCronAuthorized(undefined, secret), false);
assert.equal(isCronAuthorized("Bearer wrong", secret), false);
assert.equal(isCronAuthorized("Bearer test-only-secrex", secret), false);
assert.equal(isCronAuthorized(secret, secret), false);
assert.equal(isCronAuthorized(["Bearer test-only-secret"], secret), false);
assert.equal(isCronAuthorized("Bearer test-only-secret", undefined), false);
assert.equal(isCronAuthorized("Bearer test-only-secret", " "), false);
console.log("Cron authorization regression tests passed.");
