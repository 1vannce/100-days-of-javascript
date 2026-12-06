/**
 * Earliest-finish-time greedy — O(N log N) time, O(1) auxiliary space.
 * @param {number[][]} intervals
 * @return {number}
 */
function eraseOverlapIntervals(intervals) {
  if (intervals.length === 0) return 0;

  // Earliest end first: the first interval is always safe to keep.
  intervals.sort((a, b) => a[1] - b[1]);

  let removals = 0;
  let prevEnd = intervals[0][1];

  for (let i = 1; i < intervals.length; i++) {
    if (intervals[i][0] < prevEnd) {
      // Overlap: drop the current one (its end >= prevEnd).
      removals++;
    } else {
      // Disjoint, or touching at a point: keep it.
      prevEnd = intervals[i][1];
    }
  }

  return removals;
}

const testCases = [
  {
    name: "Single spanning overlap [[1,2],[2,3],[3,4],[1,3]]",
    intervals: [[1, 2], [2, 3], [3, 4], [1, 3]],
    expected: 1,
  },
  {
    name: "Identical duplicate intervals [[1,2],[1,2],[1,2]]",
    intervals: [[1, 2], [1, 2], [1, 2]],
    expected: 2,
  },
  {
    name: "Touching endpoints are non-overlapping [[1,2],[2,3]]",
    intervals: [[1, 2], [2, 3]],
    expected: 0,
  },
  {
    name: "Long umbrella interval trap [[1,100],[2,3],[4,5],[6,7]]",
    intervals: [[1, 100], [2, 3], [4, 5], [6, 7]],
    expected: 1,
  },
  {
    name: "Negative coordinates and chained overlaps",
    intervals: [
      [-52, 31], [-73, -26], [82, 97], [-65, -11], [-62, -49], [95, 99],
      [58, 95], [-31, 49], [66, 98], [-63, 2], [30, 47], [-40, -26],
    ],
    expected: 7,
  },
  {
    name: "Single interval edge case [[0,10]]",
    intervals: [[0, 10]],
    expected: 0,
  },
];

console.table(
  testCases.map(({ name, intervals, expected }) => {
    const start = performance.now();
    const cloned = intervals.map((pair) => [...pair]);
    const result = eraseOverlapIntervals(cloned);
    const elapsedMs = (performance.now() - start).toFixed(4);
    const passed = result === expected;

    return {
      Scenario: name,
      Count: intervals.length,
      Expected: expected,
      Actual: result,
      TimeMs: elapsedMs,
      Passed: passed ? "PASS" : "FAIL",
    };
  })
);
