import { timingSafeEqual } from "node:crypto";

/** Fail closed; trust only the configured bearer credential, never caller-supplied metadata. */
export function isCronAuthorized(
  authorization: string | string[] | undefined,
  configuredSecret: string | undefined,
): boolean {
  const secret = configuredSecret?.trim();
  if (!secret || typeof authorization !== "string") return false;
  const expected = Buffer.from(`Bearer ${secret}`, "utf8");
  const actual = Buffer.from(authorization, "utf8");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
