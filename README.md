# Amer Karim · Exponential and Log Equations

`a^(kx+c) = b` and `log_a(kx+c) = b`, solved by taking logs and by exponentiating, with the answer put back in to check. In Arabic.

**Live:** https://amerkarimhm.github.io/Amer-Karim-Exponential-and-Log-Equations/

## What it does

1. **The exponential.** `a^(kx + c) = b` gives `x = (log b / log a − c) / k`, and with `k = 1`, `c = 0` it is the simple `aˣ = b`. The power and the substituted result are shown beside the answer, with the gap between them.
2. **The logarithmic.** `log_a(kx + c) = b` gives `x = (a^b − c) / k`, and the argument `kx + c` is shown so the domain condition can be seen: it has to stay positive.
3. **The check.** Every answer is put back through the original equation, so a solution that does not satisfy it would show a gap rather than being printed as correct.

A base of zero or one, a right-hand side of zero or below on the exponential side, and a zero coefficient of `x` are all refused in Arabic instead of producing a division by zero.

## The library

`lib.js` is a UMD module: the page loads it with a `<script>` tag and the tests import the same file.

```js
ExpLog.solveExponential({ base: 2, rhs: 8 })                    // x = 3
ExpLog.solveExponentialShifted({ base: 2, k: 2, c: 1, rhs: 32 }) // x = 2
ExpLog.solveLog({ base: 2, rhs: 5 })                             // x = 32
ExpLog.solveLogShifted({ base: 10, k: 3, c: -2, rhs: 1 })        // x = 4, argument 10
```

## Tests

```bash
npm test
```

Ten tests with the built-in `node:test` runner: two to the x equals eight, the natural log case, the shifted exponential, the simple logarithm, the shifted logarithm, three answers put back in, six refusals with their Arabic messages, a negative solution being allowed, the library in a bare `vm` context, and the page loading that same library without taking its own logs.

CI runs the suite on Node 18, 20 and 22 on every push.

MIT © Amer Karim
