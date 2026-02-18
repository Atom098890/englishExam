import { createHash } from "crypto";

const RUBRIC_VERSION = 1;

export function generateCacheKey(
  text: string,
  targetBand: number,
  reviewMode: "economical" | "deep"
): string {
  const normalized = text.trim().toLowerCase().replace(/\s+/g, " ");
  const payload = `${normalized}|${targetBand}|${reviewMode}|v${RUBRIC_VERSION}`;
  return createHash("sha256").update(payload).digest("hex");
}

export { RUBRIC_VERSION };
