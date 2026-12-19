import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BUILD_REFERENCE_DATE, BUILD_REFERENCE_ISO, BUILD_REFERENCE_TIMESTAMP } from '../src/data/build-reference.ts';
import { splitVouchersByExpiry, VOUCHERS, zonedTimeToUtcMs, type VoucherBuckets } from '../src/data/vouchers.ts';

let checks = 0;
const check = (assertion: () => void) => {
  assertion();
  checks += 1;
};
const ids = (bucket: VoucherBuckets, key: keyof VoucherBuckets) => bucket[key].map((voucher) => voucher.id);
const at = (iso: string) => splitVouchersByExpiry(VOUCHERS, new Date(iso));

check(() => assert.match(BUILD_REFERENCE_TIMESTAMP, /^\d{4}-\d{2}-\d{2}T/));
check(() => assert.equal(BUILD_REFERENCE_ISO, BUILD_REFERENCE_TIMESTAMP.slice(0, 10)));
check(() => assert.ok(!Number.isNaN(BUILD_REFERENCE_DATE.getTime())));

// Normal active day: only the conditional APCR offer is active.
const normal = at('2026-12-19T12:00:00Z');
check(() => assert.deepEqual(ids(normal, 'active'), ['apcr-2026']));
check(() => assert.deepEqual(ids(normal, 'redemption').sort(), ['cee-ai-get-certified-2026', 'q2-2026-professional-specialty-retake', 'reinvent-2026-in-person'].sort()));
check(() => assert.deepEqual(ids(normal, 'expired'), ['aif2cloud-2026']));

// APCR ends at 17:00 Pacific (PST in December = 2027-01-01T01:00Z).
check(() => assert.equal(zonedTimeToUtcMs('2026-12-31', '17:00', 'America/Los_Angeles'), Date.parse('2027-01-01T01:00:59.999Z')));
check(() => assert.deepEqual(ids(at('2026-12-31T16:30:00-08:00'), 'active'), ['apcr-2026']));
check(() => assert.deepEqual(ids(at('2027-01-01T00:30:00Z'), 'active'), ['apcr-2026']));
check(() => assert.deepEqual(ids(at('2027-01-01T01:00:30Z'), 'active'), ['apcr-2026']));
check(() => assert.deepEqual(ids(at('2027-01-01T01:01:00Z'), 'active'), []));
check(() => assert.ok(ids(at('2027-01-01T01:01:00Z'), 'expired').includes('apcr-2026')));
check(() => assert.equal(zonedTimeToUtcMs('2026-12-31', '17:00', 'UTC'), Date.parse('2026-12-31T17:00:59.999Z')));
check(() => assert.equal(zonedTimeToUtcMs('not-a-date', '17:00', 'UTC'), null));
check(() => assert.equal(zonedTimeToUtcMs('2026-12-31', '25:00', 'UTC'), null));

// re:Invent expires 23:59 Pacific on 2027-01-31 (PST = 2027-02-01T07:59Z).
check(() => assert.equal(zonedTimeToUtcMs('2027-01-31', '23:59', 'America/Los_Angeles'), Date.parse('2027-02-01T07:59:59.999Z')));
check(() => assert.ok(ids(at('2027-02-01T07:00:00Z'), 'redemption').includes('reinvent-2026-in-person')));
check(() => assert.ok(ids(at('2027-02-01T08:00:00Z'), 'expired').includes('reinvent-2026-in-person')));

// Q2 purchase closed 16:00 UTC, but redemption stays open through the retake deadline.
check(() => assert.ok(ids(at('2026-04-14T23:59:00Z'), 'redemption').includes('q2-2026-professional-specialty-retake')));
check(() => assert.ok(ids(at('2026-04-15T00:00:00Z'), 'redemption').includes('q2-2026-professional-specialty-retake')));
check(() => assert.ok(ids(at('2026-06-30T16:00:00Z'), 'redemption').includes('q2-2026-professional-specialty-retake')));
check(() => assert.ok(ids(at('2026-12-31T23:59:00Z'), 'redemption').includes('q2-2026-professional-specialty-retake')));
check(() => assert.ok(ids(at('2027-04-30T23:59:00Z'), 'redemption').includes('q2-2026-professional-specialty-retake')));
check(() => assert.ok(ids(at('2027-05-01T00:00:00Z'), 'expired').includes('q2-2026-professional-specialty-retake')));

// Closed-to-new-purchases CEE voucher remains redeemable through 2027-01-30.
check(() => assert.ok(ids(at('2027-01-30T23:59:00Z'), 'redemption').includes('cee-ai-get-certified-2026')));
check(() => assert.ok(ids(at('2027-01-31T00:00:00Z'), 'expired').includes('cee-ai-get-certified-2026')));

// An upcoming active offer does not become active before its start day.
const sample = VOUCHERS.find((voucher) => voucher.id === 'apcr-2026');
assert.ok(sample);
const future = [{ ...sample, availabilityStatus: 'upcoming' as const, startsAt: '2026-12-20', expiresAt: '2026-12-31' }];
check(() => assert.deepEqual(splitVouchersByExpiry(future, new Date('2026-12-19T23:59:59Z')).active, []));
check(() => assert.equal(splitVouchersByExpiry(future, new Date('2026-12-19T23:59:59Z')).upcoming.length, 1));
check(() => assert.equal(splitVouchersByExpiry(future, new Date('2026-12-20T00:00:00Z')).active.length, 1));

// All voucher pages and exports use the shared build reference instead of per-page clocks.
const voucherTable = readFileSync(new URL('../src/components/VoucherTable.astro', import.meta.url), 'utf8');
const markdownExport = readFileSync(new URL('../src/lib/markdown-export.ts', import.meta.url), 'utf8');
const pages = ['active', 'archive', 'index'].map((name) =>
  readFileSync(new URL(`../src/content/docs/vouchers/${name}.mdx`, import.meta.url), 'utf8')
);
check(() => assert.match(voucherTable, /BUILD_REFERENCE_DATE/));
check(() => assert.match(markdownExport, /BUILD_REFERENCE_DATE/));
for (const page of pages) {
  check(() => assert.doesNotMatch(page, /referenceDate=\{new Date\(\)\}/));
  check(() => assert.doesNotMatch(page, /new Date\(\)/));
}

// Invalid reference dates never activate an offer.
const invalid = splitVouchersByExpiry(VOUCHERS, new Date('not-a-date'));
check(() => assert.equal(invalid.active.length, 0));
check(() => assert.equal(invalid.redemption.length, 0));

console.log(`voucher tests passed (${checks} assertions)`);
