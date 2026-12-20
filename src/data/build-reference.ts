/**
 * One reference timestamp for build-time voucher availability and exports.
 * Set SOURCE_DATE_EPOCH for reproducible offline builds; otherwise the build
 * uses the time at which this module is first evaluated.
 */
const readEpoch = (): Date => {
  const runtime = globalThis as unknown as {
    process?: { env?: Record<string, string | undefined> };
  };
  const raw = runtime['process']?.['env']?.['SOURCE_DATE_EPOCH'];
  if (raw && /^\d+$/.test(raw)) {
    const epoch = Number(raw);
    if (Number.isFinite(epoch)) {
      const parsed = new Date(epoch * 1000);
      if (!Number.isNaN(parsed.getTime())) return parsed;
    }
  }
  return new Date();
};

export const BUILD_REFERENCE_DATE = readEpoch();
export const BUILD_REFERENCE_TIMESTAMP = BUILD_REFERENCE_DATE.toISOString();
export const BUILD_REFERENCE_ISO = BUILD_REFERENCE_TIMESTAMP.slice(0, 10);
