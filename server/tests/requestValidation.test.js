const test = require('node:test');
const assert = require('node:assert/strict');
const {
  validateOrderPayload,
  validateMenuItemPayload,
  validateFeedbackPayload
} = require('../utils/requestValidation');

test('order validator returns an allowlisted normalized payload', () => {
  const result = validateOrderPayload({
    customerName: '  Ali  ',
    tableNumber: 4,
    items: [{ name: '  Tea ', quantity: 2, unitPrice: 999 }],
    status: 'completed',
    isAdmin: true
  });
  assert.deepEqual(result.value, {
    customerName: 'Ali',
    tableNumber: 4,
    items: [{ name: 'Tea', quantity: 2 }]
  });
  assert.equal('status' in result.value, false);
  assert.equal('isAdmin' in result.value, false);
});

test('order validator rejects malformed numeric types and oversized item lists', () => {
  assert.ok(validateOrderPayload({ customerName: 'A', tableNumber: '4', items: [{ name: 'Tea', quantity: 1 }] }).error);
  assert.ok(validateOrderPayload({ customerName: 'A', tableNumber: 4, items: [{ name: 'Tea', quantity: '2' }] }).error);
  assert.ok(validateOrderPayload({ customerName: 'A', tableNumber: 4, items: [] }).error);
});

test('menu item validator rejects non-finite prices and strips unapproved fields', () => {
  const result = validateMenuItemPayload({ name: 'Tea', category: 'Drinks', price: 20, tags: ['hot'], isAdmin: true });
  assert.deepEqual(result.value, { name: 'Tea', category: 'Drinks', price: 20, tags: ['hot'] });
  assert.ok(validateMenuItemPayload({ name: 'Tea', category: 'Drinks', price: Infinity }).error);
});

test('feedback validator returns only approved fields', () => {
  const result = validateFeedbackPayload({ customerName: 'Ali', rating: 5, comment: 'Good', approved: true });
  assert.deepEqual(result.value, { customerName: 'Ali', rating: 5, comment: 'Good' });
  assert.ok(validateFeedbackPayload({ customerName: 'Ali', rating: '5' }).error);
});
