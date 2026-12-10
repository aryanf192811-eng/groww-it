// node --test: the lead script parses, and the morning summary picks the right rows.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const { pending } = new Function(`${readFileSync('google/leads.gs', 'utf8')}; return { pending };`)();
const row = (name, status, due = '') => ['2026-12-01T00:00:00Z', name, '9', '', '', 'website', 'yes', status, '', due];

test('waiting and due leads are picked; closed, future and empty rows are not', () => {
  const p = pending([row('header', 'Status'), row('blank', ''), row('new', 'New'), row('due', 'Quoted', '2026-12-09'),
    row('later', 'Contacted', '2026-12-20'), row('won', 'Won', '2026-12-01'), row('', '')], new Date('2026-12-10T09:00:00'));
  assert.deepEqual(p.waiting.map((r) => r[1]), ['blank', 'new']);
  assert.deepEqual(p.due.map((r) => r[1]), ['due']);
});
