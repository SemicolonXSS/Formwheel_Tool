'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const calculator = import('../modules/calculator.js');

test('calculator handles decimal input, nested parentheses and unary signs', async () => {
  const { calculate } = await calculator;
  assert.equal(calculate('008+2'), 10);
  assert.equal(calculate('-(2+3)*(4--.5)'), -22.5);
  assert.equal(calculate('12/3/2'), 2);
  assert.equal(calculate('1e-7*10'), 0.000001);
});

test('calculator reports undefined results and rejects unsupported or incomplete operators', async () => {
  const { calculate } = await calculator;
  for (const expression of ['', '1/0', '1/(2-2)+5', '2**3', '1//2', '(1+2', '2(3)', '1.2.3']) {
    assert.throws(() => calculate(expression), expression);
  }
});
