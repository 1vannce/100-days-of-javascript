/**
 * Bitwise DP: ans[i] = ans[i >> 1] + (i & 1).
 * i >> 1 is smaller than i, so its count is already computed.
 * Time: O(N). Space: O(1) extra (only the output array).
 *
 * @param {number} n
 * @return {number[]}
 */
function countBits(n) {
  const ans = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    ans[i] = ans[i >> 1] + (i & 1);
  }
  return ans;
}

const testCases = [
  {
    name: "Small range n = 2 ([0, 1, 1])",
    n: 2,
    expected: [0, 1, 1],
  },
  {
    name: "Standard range n = 5 ([0, 1, 1, 2, 1, 2])",
    n: 5,
    expected: [0, 1, 1, 2, 1, 2],
  },
  {
    name: "Zero base case n = 0 ([0])",
    n: 0,
    expected: [0],
  },
  {
    name: "Power of two boundary n = 8",
    n: 8,
    expected: [0, 1, 1, 2, 1, 2, 2, 3, 1],
  },
  {
    name: "All-ones Mersenne boundary n = 15 (1111 in binary)",
    n: 15,
    expected: [0, 1, 1, 2, 1, 2, 2, 3, 1, 2, 2, 3, 2, 3, 3, 4],
  },
  {
    name: "Upper bound stress test n = 100,000",
    n: 100000,
    expected: Array.from({ length: 100001 }, (_, i) => {
      let count = 0;
      let x = i;
      while (x > 0) {
        x &= x - 1;
        count++;
      }
      return count;
    }),
  },
];

console.table(
  testCases.map(({ name, n, expected }) => {
    const start = performance.now();
    const result = countBits(n);
    const elapsedMs = (performance.now() - start).toFixed(4);
    const passed =
      Array.isArray(result) &&
      result.length === expected.length &&
      result.every((val, idx) => val === expected[idx]);

    return {
      Scenario: name,
      InputN: n,
      Length: Array.isArray(result) ? result.length : "Invalid",
      TimeMs: elapsedMs,
      Passed: passed ? "PASS" : "FAIL",
    };
  })
);
