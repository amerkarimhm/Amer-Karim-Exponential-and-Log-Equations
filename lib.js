/*
 * Exponential and logarithmic equations, solved by taking logs or by exponentiating, and checked by substitution.
 * Every number on the page comes from this file, and the tests run this file.
 * Amer Karim - MIT
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ExpLog = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function fail(message) {
    throw new Error(message);
  }

  function positive(value, message) {
    var v = Number(value);
    if (!isFinite(v) || v <= 0) fail(message);
    return v;
  }

  function number(value, message) {
    var v = Number(value);
    if (!isFinite(v)) fail(message);
    return v;
  }

  function checkBase(base) {
    var b = positive(base, 'الأساس لازم يكون أكبر من صفر');
    if (Math.abs(b - 1) < 1e-12) fail('الأساس مش ممكن يكون واحد');
    return b;
  }

  // a^x = b, so x = ln b / ln a.
  function solveExponential(options) {
    var a = checkBase(options.base);
    var b = positive(options.rhs, 'الطرف التاني لازم يكون أكبر من صفر');
    var x = Math.log(b) / Math.log(a);
    return { x: x, check: Math.pow(a, x), gap: Math.abs(Math.pow(a, x) - b) };
  }

  // a^(k x + c) = b.
  function solveExponentialShifted(options) {
    var a = checkBase(options.base);
    var b = positive(options.rhs, 'الطرف التاني لازم يكون أكبر من صفر');
    var k = number(options.k, 'معامل x لازم يكون رقم');
    if (Math.abs(k) < 1e-12) fail('معامل x مش ممكن يكون صفر');
    var c = number(options.c, 'الحد الثابت لازم يكون رقم');
    var power = Math.log(b) / Math.log(a);
    var x = (power - c) / k;
    return { x: x, power: power, check: Math.pow(a, k * x + c), gap: Math.abs(Math.pow(a, k * x + c) - b) };
  }

  // log_a x = b, so x = a^b.
  function solveLog(options) {
    var a = checkBase(options.base);
    var b = number(options.rhs, 'الطرف التاني لازم يكون رقم');
    var x = Math.pow(a, b);
    return { x: x, check: Math.log(x) / Math.log(a), gap: Math.abs(Math.log(x) / Math.log(a) - b) };
  }

  // log_a (k x + c) = b.
  function solveLogShifted(options) {
    var a = checkBase(options.base);
    var b = number(options.rhs, 'الطرف التاني لازم يكون رقم');
    var k = number(options.k, 'معامل x لازم يكون رقم');
    if (Math.abs(k) < 1e-12) fail('معامل x مش ممكن يكون صفر');
    var c = number(options.c, 'الحد الثابت لازم يكون رقم');
    var inside = Math.pow(a, b);
    var x = (inside - c) / k;
    var argument = k * x + c;
    if (argument <= 0) fail('الداخل في اللوغاريتم لازم يكون أكبر من صفر');
    return { x: x, argument: argument, check: Math.log(argument) / Math.log(a), gap: Math.abs(Math.log(argument) / Math.log(a) - b) };
  }

  return {
    solveExponential: solveExponential,
    solveExponentialShifted: solveExponentialShifted,
    solveLog: solveLog,
    solveLogShifted: solveLogShifted
  };
});
