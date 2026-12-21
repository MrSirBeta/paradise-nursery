import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { configureStore } from '@reduxjs/toolkit';

const vite = await createServer({
  server: { middlewareMode: true, hmr: false },
  optimizeDeps: { noDiscovery: true }
});
after(() => vite.close());

const {
  default: cart, addItem, removeItem, updateQuantity, selectCount, selectTotal
} = await vite.ssrLoadModule('/src/CartSlice.jsx');
const { plants } = await vite.ssrLoadModule('/src/ProductList.jsx');
const store = () => configureStore({ reducer: { cart } });
const [first, second] = plants;

test('three categories with six distinct plants and photos each', () => {
  const groups = new Set(plants.map(p => p.group));
  assert.equal(groups.size, 3);
  for (const group of groups) {
    assert.equal(plants.filter(plant => plant.group === group).length, 6);
  }
  for (const field of ['id', 'name', 'es', 'image']) {
    assert.equal(new Set(plants.map(p => p[field])).size, 18);
  }
  for (const p of plants) {
    assert.ok(p.price > 0 && p.description && p.descriptionEs);
    assert.match(p.image, /^data:image\/webp;base64,/);
  }
});

test('a new cart has no items or charges', () => {
  const state = store().getState();
  assert.equal(selectCount(state), 0);
  assert.equal(selectTotal(state), 0);
});

test('adding an existing product increments just that line', () => {
  const s = store();
  s.dispatch(addItem(first));
  s.dispatch(addItem(first));
  assert.equal(s.getState().cart.items.length, 1);
  assert.equal(selectCount(s.getState()), 2);
  assert.equal(selectTotal(s.getState()), first.price * 2);
});

test('totals reflect quantity changes and removing one product', () => {
  const s = store();
  s.dispatch(addItem(first));
  s.dispatch(addItem(second));
  s.dispatch(updateQuantity({ id: first.id, quantity: 2 }));
  assert.equal(selectCount(s.getState()), 3);
  assert.equal(selectTotal(s.getState()), 2 * first.price + second.price);
  s.dispatch(updateQuantity({ id: first.id, quantity: 1 }));
  assert.equal(selectTotal(s.getState()), first.price + second.price);
  s.dispatch(removeItem(second.id));
  assert.equal(selectCount(s.getState()), 1);
  assert.equal(selectTotal(s.getState()), first.price);
});

test('zero removes the last item and it can be added again', () => {
  const s = store();
  s.dispatch(addItem(first));
  s.dispatch(updateQuantity({ id: first.id, quantity: 0 }));
  assert.equal(selectCount(s.getState()), 0);
  assert.equal(selectTotal(s.getState()), 0);
  s.dispatch(addItem(first));
  assert.equal(selectCount(s.getState()), 1);
});

test('invalid quantities and unknown IDs leave the cart unchanged', () => {
  const s = store();
  s.dispatch(addItem(first));
  const before = s.getState();
  for (const quantity of [-2, 0.5, NaN, Infinity]) {
    s.dispatch(updateQuantity({ id: first.id, quantity }));
  }
  s.dispatch(updateQuantity({ id: 'unknown', quantity: 4 }));
  assert.deepEqual(s.getState(), before);
});
