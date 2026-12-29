import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateEmi, toMonths, validateAmount, validateRate, validateTenure } from '../src/utils/loan.js';

const close = (a, b) => assert.ok(Math.abs(a - b) < 0.01, `${a} != ${b}`);

test('standard EMI: 5,00,000 at 10% for 60 months', () => {
  const r = calculateEmi(500000, 10, 60);
  close(r.emi, 10623.52);
  close(r.totalInterest, 137411.34);
  close(r.totalPayment, 637411.34);
});

test('zero interest splits the principal evenly', () => {
  const r = calculateEmi(120000, 0, 12);
  close(r.emi, 10000);
  assert.equal(r.totalInterest, 0);
});

test('decimal rate: 1,00,000 at 8.5% for 12 months', () => close(calculateEmi(100000, 8.5, 12).emi, 8721.98));

test('maximum limits stay finite', () => {
  const r = calculateEmi(100000000, 50, 360);
  assert.ok(Object.values(r).every(Number.isFinite));
});

test('years convert to months', () => {
  assert.equal(toMonths(5, 'years'), 60);
  assert.equal(toMonths(5, 'months'), 5);
});

test('amount validation', () => {
  for (const bad of ['', '  ', '0', '0.01', '999.99', '.', '-5', 'abc', '1e5', '5,000', 'Infinity', '100000001']) {
    assert.notEqual(validateAmount(bad), '', `accepted "${bad}"`);
  }
  for (const ok of ['1000', '500000.', '100000000']) assert.equal(validateAmount(ok), '');
});

test('rate validation', () => {
  for (const bad of ['', '-1', '50.001', '8%', '.']) assert.notEqual(validateRate(bad), '', `accepted "${bad}"`);
  for (const ok of ['0', '.5', '8.', '8.75', '50']) assert.equal(validateRate(ok), '');
});

test('tenure validation', () => {
  for (const bad of ['', '0', '-2', '1.5', 'x']) assert.notEqual(validateTenure(bad, 'years'), '');
  assert.equal(validateTenure('30', 'years'), '');
  assert.notEqual(validateTenure('31', 'years'), '');
  assert.equal(validateTenure('360', 'months'), '');
  assert.notEqual(validateTenure('361', 'months'), '');
});
