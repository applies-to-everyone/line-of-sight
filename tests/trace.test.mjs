import { test } from 'node:test';
import assert from 'node:assert/strict';
import { core } from './load-core.mjs';

// A small graph: a -> b -> d, a -> c -> d, d -> e -> f, x -> c (side input), u -> a (upstream), d -> g
function graph(pairs) {
  const ins = new Map(), outs = new Map();
  for (const [s, t] of pairs) {
    if (!outs.has(s)) outs.set(s, []); outs.get(s).push(t);
    if (!ins.has(t)) ins.set(t, []); ins.get(t).push(s);
  }
  return { ins: (x) => ins.get(x) || [], outs: (x) => outs.get(x) || [] };
}
const G = graph([['a','b'],['b','d'],['a','c'],['c','d'],['d','e'],['e','f'],['x','c'],['u','a'],['d','g']]);
const lv = (r) => Object.fromEntries([...r.lv].sort());

test('finds every line item between From and To, with columns pointing right', () => {
  const r = core.traceBetween(['a'], ['e'], G.ins, G.outs);
  assert.equal(r.connected, true);
  assert.deepEqual([...r.path].sort(), ['a','b','c','d','e']);
  assert.deepEqual(lv(r), { a: 0, b: 1, c: 1, d: 2, e: 3 });
  assert.equal(r.steps, 3);
  assert.equal(r.paths, 2);
});

test('lists side inputs that feed the path from outside it', () => {
  const r = core.traceBetween(['a'], ['e'], G.ins, G.outs);
  assert.deepEqual([...r.side.keys()], ['x']);
  assert.deepEqual(r.side.get('x'), ['c']);
});

test('adds upstream of From and downstream of To at the requested depth', () => {
  const r = core.traceBetween(['a'], ['d'], G.ins, G.outs, { up: 1, dn: 1 });
  assert.equal(r.role.get('u'), 'up');
  assert.equal(r.lv.get('u'), -1);
  assert.equal(r.role.get('e'), 'down');
  assert.equal(r.role.get('g'), 'down');
  assert.equal(r.lv.get('e'), 3);
  assert.equal(r.role.has('f'), false);
  assert.equal(r.dnMore, true);
});

test('reports when From does not feed To', () => {
  const r = core.traceBetween(['e'], ['a'], G.ins, G.outs);
  assert.equal(r.connected, false);
  assert.equal(r.path.size, 0);
});

test('From only gives the impact: everything downstream', () => {
  const r = core.traceBetween(['c'], [], G.ins, G.outs, { dn: Infinity });
  assert.equal(r.mode, 'from');
  assert.deepEqual([...r.lv.keys()].sort(), ['c','d','e','f','g']);
});

test('To only gives the sources: everything upstream', () => {
  const r = core.traceBetween([], ['d'], G.ins, G.outs, { up: Infinity });
  assert.equal(r.mode, 'to');
  assert.deepEqual([...r.lv.keys()].sort(), ['a','b','c','d','u','x']);
});

test('several From and To items, and one that is not linked', () => {
  const r = core.traceBetween(['b', 'x', 'f'], ['d'], G.ins, G.outs);
  assert.equal(r.connected, true);
  assert.deepEqual([...r.path].sort(), ['b','c','d','x']);
  assert.deepEqual(r.unlinked, ['f']);
});

test('a loop (PREVIOUS) does not stop the trace', () => {
  const L = graph([['a','b'],['b','c'],['c','b'],['c','d']]);
  const r = core.traceBetween(['a'], ['d'], L.ins, L.outs);
  assert.equal(r.connected, true);
  assert.equal(r.loop, true);
  assert.deepEqual([...r.path].sort(), ['a','b','c','d']);
  assert.ok(r.lv.get('d') > r.lv.get('c') && r.lv.get('c') > r.lv.get('b'));
});

test('caps very large upstream or downstream sets', () => {
  const pairs = []; for (let i = 0; i < 50; i++) pairs.push(['root', 'n' + i]);
  const W = graph(pairs);
  const r = core.traceBetween(['root'], [], W.ins, W.outs, { dn: Infinity, cap: 10 });
  assert.equal(r.dnTruncated, true);
  assert.equal(r.lv.size, 11);
});

test('your own DISCO prefix rules win over the built-in ones', () => {
  const { rules, errors } = core.parseLayerRules('FIN = Calculation\n# comment\nRPT = output\nINP01X = System\nbad line\nABC = Nope');
  assert.equal(errors.length, 2);
  core.setLayerRules(rules);
  try {
    assert.equal(core.layerOf('FIN01 Revenue'), 'Calculation');
    assert.equal(core.layerOf('RPT02 Board Pack'), 'Output');
    assert.equal(core.layerOf('INP01X Special'), 'System');
    assert.equal(core.layerOf('INP01 Assumptions'), 'Input');
  } finally { core.setLayerRules([]); }
  assert.equal(core.layerOf('FIN01 Revenue'), 'Other');
});
