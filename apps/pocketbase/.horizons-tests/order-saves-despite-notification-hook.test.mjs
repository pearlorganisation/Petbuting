import test from 'node:test';
import assert from 'node:assert/strict';

const PB = process.env.PB_URL;

test('anonymous custom order is still saved with personalisation intact', async () => {
  const sfx = Math.random().toString(36).slice(2, 8);
  const body = {
    order_ref: 'T-' + sfx,
    product_type: 'Custom Metal Pet Name Tag',
    customer_name: 'Test Customer ' + sfx,
    email: `cust-${sfx}@example.com`,
    phone: '0400000000',
    quantity: 2,
    personalization: { pet_name: 'Rex', front: 'REX', back: 'Call me' },
    instructions: 'Please engrave neatly',
  };
  const r = await fetch(`${PB}/api/collections/custom_orders/records`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const txt = await r.text();
  assert.equal(r.status, 200, `order creation must still succeed (notification must not break it). status=${r.status} body=${txt}`);
  const rec = JSON.parse(txt);
  assert.equal(rec.quantity, 2, `quantity expected 2, got ${rec.quantity}`);
  assert.equal(rec.personalization?.pet_name, 'Rex', `personalization lost: ${JSON.stringify(rec.personalization)}`);
  assert.equal(rec.instructions, body.instructions, `instructions expected ${body.instructions}, got ${rec.instructions}`);
});
