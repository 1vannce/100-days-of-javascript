/**
 * Greedy two-pointer scan — O(N log N + M log M) time, O(1) auxiliary space
 * (excluding sort internals). Sorts both input arrays in place.
 * @param {number[]} g
 * @param {number[]} s
 * @return {number}
 */
function findContentChildren(g, s) {
  g.sort((a, b) => a - b);
  s.sort((a, b) => a - b);

  let childIdx = 0; // also the number of content children

  for (let cookieIdx = 0; cookieIdx < s.length && childIdx < g.length; cookieIdx++) {
    // A cookie too small for this child is too small for all later ones.
    if (s[cookieIdx] >= g[childIdx]) childIdx++;
  }

  return childIdx;
}

const testCases = [
  { name: "More children than cookies ([1,2,3], [1,1])", g: [1, 2, 3], s: [1, 1], expected: 1 },
  { name: "Sufficient cookies for all children ([1,2], [1,2,3])", g: [1, 2], s: [1, 2, 3], expected: 2 },
  { name: "Unsorted arrays requiring sort ([10,9,8,7], [5,6,7,8])", g: [10, 9, 8, 7], s: [5, 6, 7, 8], expected: 2 },
  { name: "Empty cookie jar edge case ([1,2,3], [])", g: [1, 2, 3], s: [], expected: 0 },
  { name: "All cookies too small ([5,6,7], [1,2,3,4])", g: [5, 6, 7], s: [1, 2, 3, 4], expected: 0 },
  // Lexicographical sort would fail on 10 vs 2.
  { name: "Numeric sort comparator check (multi-digit values)", g: [2, 10, 20], s: [1, 9, 15], expected: 2 },
];

console.table(
  testCases.map(({ name, g, s, expected }) => {
    const start = performance.now();
    const result = findContentChildren([...g], [...s]);
    const elapsedMs = (performance.now() - start).toFixed(4);
    const passed = result === expected;

    return {
      Scenario: name,
      Children: g.length,
      Cookies: s.length,
      Expected: expected,
      Actual: result,
      TimeMs: elapsedMs,
      Passed: passed ? "PASS" : "FAIL",
    };
  })
);
