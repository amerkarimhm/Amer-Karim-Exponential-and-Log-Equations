import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import E from '../lib.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const libSource = readFileSync(path.join(root, 'lib.js'), 'utf8');
const pageSource = readFileSync(path.join(root, 'index.html'), 'utf8');

const near = (got, want, tol) => Math.abs(got - want) <= tol;

test('two to the x equals eight gives three', () => {
  const r = E.solveExponential({ base: 2, rhs: 8 });
  assert.ok(near(r.x, 3, 1e-12));
  assert.ok(r.gap < 1e-12);
});

test('the exponential with e gives the natural log', () => {
  assert.ok(near(E.solveExponential({ base: Math.E, rhs: 10 }).x, Math.log(10), 1e-12));
});

test('two to the two x plus one equals thirty two gives two', () => {
  const r = E.solveExponentialShifted({ base: 2, k: 2, c: 1, rhs: 32 });
  assert.ok(near(r.x, 2, 1e-12));
  assert.ok(near(r.power, 5, 1e-12));
  assert.ok(r.gap < 1e-12);
});

test('log base two of x equals five gives thirty two', () => {
  const r = E.solveLog({ base: 2, rhs: 5 });
  assert.ok(near(r.x, 32, 1e-12));
  assert.ok(near(r.check, 5, 1e-12));
});

test('log base ten of three x minus two equals one gives four', () => {
  const r = E.solveLogShifted({ base: 10, k: 3, c: -2, rhs: 1 });
  assert.ok(near(r.x, 4, 1e-12));
  assert.ok(near(r.argument, 10, 1e-12));
  assert.ok(near(r.check, 1, 1e-12));
});

test('every answer put back in gives the original number', () => {
  const a = E.solveExponential({ base: 3, rhs: 20 });
  assert.ok(near(a.check, 20, 1e-9));
  const b = E.solveExponentialShifted({ base: 5, k: -2, c: 4, rhs: 7 });
  assert.ok(near(b.check, 7, 1e-9));
  const c = E.solveLog({ base: 7, rhs: -2 });
  assert.ok(near(c.check, -2, 1e-12));
});

test('every refusal carries its Arabic message', () => {
  assert.throws(() => E.solveExponential({ base: 0, rhs: 8 }), /الأساس لازم يكون أكبر من صفر/);
  assert.throws(() => E.solveExponential({ base: 1, rhs: 8 }), /الأساس مش ممكن يكون واحد/);
  assert.throws(() => E.solveExponential({ base: 2, rhs: 0 }), /الطرف التاني لازم يكون أكبر من صفر/);
  assert.throws(() => E.solveExponentialShifted({ base: 2, k: 0, c: 1, rhs: 8 }), /معامل x مش ممكن يكون صفر/);
  assert.throws(() => E.solveLog({ base: -2, rhs: 3 }), /الأساس لازم يكون أكبر من صفر/);
  assert.throws(() => E.solveLogShifted({ base: 10, k: 0, c: 1, rhs: 1 }), /معامل x مش ممكن يكون صفر/);
});

test('a negative result is allowed, since x can be negative', () => {
  const r = E.solveExponential({ base: 2, rhs: 0.25 });
  assert.ok(near(r.x, -2, 1e-12));
});

test('the library works in a bare context with no module object', () => {
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(libSource, sandbox);
  assert.ok(sandbox.ExpLog);
  assert.ok(near(sandbox.ExpLog.solveExponential({ base: 2, rhs: 8 }).x, 3, 1e-12));
});

test('the page loads the same library the tests run', () => {
  const tags = pageSource.match(/<script src="lib\.js[^"]*"><\/script>/g) || [];
  assert.equal(tags.length, 1);
  assert.ok(pageSource.includes('ExpLog.solveExponential'));
  assert.ok(pageSource.includes('ExpLog.solveExponentialShifted'));
  assert.ok(pageSource.includes('ExpLog.solveLog'));
  assert.ok(pageSource.includes('ExpLog.solveLogShifted'));
  assert.ok(!/Math\.log\(b\) \/ Math\.log\(a\)/.test(pageSource), 'the page must not take its own logs');
  assert.ok(/[\u0600-\u06FF]/.test(libSource), 'the messages the page shows are Arabic');
});
