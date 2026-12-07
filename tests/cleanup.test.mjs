import { test } from 'node:test';
import assert from 'node:assert/strict';
import { core } from './load-core.mjs';
import { csv, parse } from './helpers.mjs';

const model = () => {
  const r = parse(csv([
    ['Module', 'Line Item', 'Formula', 'Parent', 'Style', 'Format'],
    ['INP01 Inputs', 'Rate', '', '', '', 'Number'],
    ['INP01 Inputs', 'Old Input', '', '', '', 'Number'],
    ['CAL01 Calc', 'Base', 'INP01 Inputs.Rate * 2', '', '', 'Number'],
    ['CAL01 Calc', 'Dead A', 'Base + 1', '', '', 'Number'],
    ['CAL01 Calc', 'Dead B', 'Dead A * 2', '', '', 'Number'],
    ['CAL01 Calc', 'Heading', '', '', 'Heading 1', 'No Data'],
    ['CAL01 Calc', 'Total', 'Base', '', '', 'Number'],
    ['CAL01 Calc', 'Child', 'Base', 'Total', '', 'Number'],
    ['CAL02 Unused', 'X', 'INP01 Inputs.Rate', '', '', 'Number'],
    ['CAL02 Unused', 'Y', 'X', '', '', 'Number'],
    ['REP01 Report', 'Shown', 'CAL01 Calc.Total', '', '', 'Number'],
    ['REP01 Report', 'Lonely', 'CAL01 Calc.Child', '', '', 'Number'],
  ]));
  const byName = r.mods; byName.forEach((m) => { m.layer = core.layerOf(m.name); });
  return { items: r.items, byName, edges: r.edges };
};
const names = (rows) => rows.map((x) => x.it.module + '.' + x.it.name).sort();

test('finds unreferenced line items and dead chains', () => {
  const c = core.deleteCandidates(model(), []);
  assert.deepEqual(names(c.strong), ['CAL01 Calc.Dead B', 'CAL02 Unused.Y']);
  assert.deepEqual(names(c.chain), ['CAL01 Calc.Dead A', 'CAL02 Unused.X']);
  assert.deepEqual(c.modules.map((x) => x.m.name), ['CAL02 Unused']);
});

test('keeps parents, headings, output modules and what they use', () => {
  const c = core.deleteCandidates(model(), []);
  const all = names([...c.strong, ...c.chain]);
  for (const k of ['CAL01 Calc.Total', 'CAL01 Calc.Heading', 'CAL01 Calc.Base', 'CAL01 Calc.Child', 'REP01 Report.Shown']) assert.ok(!all.includes(k), k);
  assert.ok(names(c.check).includes('REP01 Report.Lonely'));
  assert.ok(names(c.check).includes('INP01 Inputs.Old Input'));
});

test('a page list keeps what is shown on a page', () => {
  const pages = core.parsePageList(csv([['Page', 'Module', 'Line Item'], ['Board', 'CAL02 Unused', 'Y'], ['Ops', 'CAL01 Calc', '']]));
  assert.equal(pages.length, 2);
  const c = core.deleteCandidates(model(), pages);
  assert.deepEqual(names([...c.strong, ...c.chain]), []);
  assert.equal(c.kept.page > 0, true);
});

test('page list needs a Module column', () => {
  assert.throws(() => core.parsePageList('Page,Thing\nA,B'), /Module/);
});

test('flags a change in dimensions or time scale between two line items', () => {
  const r = parse(csv([
    ['Module', 'Line Item', 'Formula', 'Applies To', 'Time Scale'],
    ['A', 'x', '', 'Cost Centre, Account', 'Month'],
    ['B', 'y', 'A.x[SUM: Map]', 'Cost Centre', 'Quarter'],
    ['B', 'z', 'y', 'Cost Centre', 'Quarter'],
  ]));
  const [x, y, z] = r.items;
  const d = core.dimChange(x, y, r.mods);
  assert.deepEqual(d.lost, ['Account']);
  assert.deepEqual(d.ts, ['Month', 'Quarter']);
  assert.equal(core.dimChange(y, z, r.mods), null);
});
