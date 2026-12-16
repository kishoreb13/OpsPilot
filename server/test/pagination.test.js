import test from 'node:test';
import assert from 'node:assert/strict';
import { pagination } from '../src/utils/pagination.js';

test('pagination applies safe defaults', () => {
  assert.deepEqual(pagination({}), { page: 1, limit: 10, skip: 0 });
});

test('pagination clamps maximum page size', () => {
  assert.deepEqual(pagination({ page: '3', limit: '500' }), {
    page: 3, limit: 100, skip: 200
  });
});

test('pagination handles invalid and infinite values', () => {
  assert.deepEqual(pagination({ page: 'not-a-number', limit: 'Infinity' }), {
    page: 1, limit: 10, skip: 0
  });
});

test('pagination clamps negative values and floors decimals', () => {
  assert.deepEqual(pagination({ page: '-2.8', limit: '4.9' }), {
    page: 1, limit: 4, skip: 0
  });
});
