import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cleanLines, count, moroccanPhone, orderRef, setLine, total } from '../src/scripts/basket-core.ts';
import { drinks, shopDrinks } from '../src/data/drinks.ts';

const cat = new Map([['shai/mint', { price: 96 }], ['wright/key-west', { price: 220 }]]);

test('a stored basket keeps only lines we still sell', () => {
  const raw = [{ id: 'shai/mint', qty: 2 }, { id: 'gone/x', qty: 1 }, { id: 'shai/mint', qty: 5 }, { id: 'wright/key-west', qty: '3' }, null, { id: 'shai/mint' }];
  assert.deepEqual(cleanLines(raw, cat, 20), [{ id: 'shai/mint', qty: 2 }, { id: 'wright/key-west', qty: 3 }]);
  assert.deepEqual(cleanLines('nonsense', cat, 20), []);
});

test('quantities stay between 1 and the limit, and 0 removes the line', () => {
  let b = setLine([], 'shai/mint', 99, 20);
  assert.equal(b[0].qty, 20);
  b = setLine(b, 'wright/key-west', 1, 20);
  assert.equal(total(b, cat), 20 * 96 + 220);
  assert.equal(count(b), 21);
  assert.deepEqual(setLine(b, 'shai/mint', 0, 20), [{ id: 'wright/key-west', qty: 1 }]);
});

test('Moroccan phone numbers', () => {
  for (const ok of ['06 12 34 56 78', '0612345678', '+212 612-345678', '00212612345678', '+212 0612345678', '0522 12 34 56']) {
    assert.match(moroccanPhone(ok) ?? '', /^\+212[5-7]\d{8}$/, ok);
  }
  for (const bad of ['', '12345', '0412345678', '+33612345678', '06123456789']) assert.equal(moroccanPhone(bad), null, bad);
});

test('order numbers are dated and readable', () => {
  assert.match(orderRef(new Date(2027, 0, 5), () => 0.5), /^SH-270105-[A-Z2-9]{5}$/);
});

test('shop rules: twelve to a pack, Wright by the bottle, no Niaama', () => {
  for (const d of shopDrinks) {
    assert.equal(d.pack, d.slug === 'wright' ? 1 : 12, d.slug);
    assert.ok(d.price > 0, d.slug);
  }
  assert.ok(!shopDrinks.some((d) => d.slug === 'niaama'));
  assert.ok(drinks.some((d) => d.slug === 'niaama'));
});
