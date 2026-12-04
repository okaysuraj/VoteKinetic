import { test, expect } from '@playwright/test';
import { serializeResults } from '../src/utils/results';
import { parseLocalDateTime } from '../src/utils/format';

test('CSV exports preserve names with quotes and neutralize spreadsheet formulas', () => {
  const report = { data: { candidates: [{ name: 'Alex "A", Morgan', votes: 12, percentage: 75 }, { name: '=SUM(1,2)', votes: 4, percentage: 25 }] } };
  expect(serializeResults(report, 'CSV')).toBe('"Candidate","Votes","Percentage"\r\n"Alex ""A"", Morgan","12","75"\r\n"\'=SUM(1,2)","4","25"');
  expect(JSON.parse(serializeResults(report, 'JSON'))).toEqual(report);
});

test('scheduling rejects impossible calendar dates and preserves local time', () => {
  expect(parseLocalDateTime('2026-02-30 09:00')).toBeUndefined();
  expect(parseLocalDateTime('2027-01-01 25:30')).toBeUndefined();
  const date = parseLocalDateTime('2027-01-01 09:30');
  expect(date?.getFullYear()).toBe(2027);
  expect(date?.getHours()).toBe(9);
  expect(date?.getMinutes()).toBe(30);
});
