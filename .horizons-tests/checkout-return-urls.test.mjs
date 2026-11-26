import test from 'node:test';
import assert from 'node:assert/strict';

const m = await loadAppModule('apps/web/src/components/builder/blocks/EcommerceCart.jsx');

test('checkout success and cancel URLs are valid strings', () => {
  const ok = m.getCheckoutSuccessUrl([]);
  assert.equal(typeof ok, 'string', `success URL should be a string, got ${typeof ok}: ${ok}`);
  assert.ok(ok.length > 0, `success URL must not be empty, got '${ok}'`);
  const cancel = m.getCheckoutCancelUrl();
  assert.equal(typeof cancel, 'string', `cancel URL should be a string, got ${typeof cancel}: ${cancel}`);
  assert.ok(cancel.length > 0, `cancel URL must not be empty, got '${cancel}'`);
});
