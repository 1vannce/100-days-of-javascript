/**
 * Sort by start, then one linear sweep — O(N log N) time, O(N) auxiliary space.
 * @param {number[][]} intervals
 * @return {number[][]}
 */
function merge(intervals) {
  if (intervals.length === 0) return [];

  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const merged = [[...sorted[0]]];

  for (let i = 1; i < sorted.length; i++) {
    const last = merged[merged.length - 1];
    const [start, end] = sorted[i];

    if (start <= last[1]) {
      // Overlap (touching counts): extend, never shrink.
      last[1] = Math.max(last[1], end);
    } else {
      merged.push([start, end]);
    }
  }

  return merged;
}

const testCases = [
  {
    name: "Standard overlapping pairs [[1,3],[2,6],[8,10],[15,18]]",
    intervals: [
      [1, 3],
      [2, 6],
      [8, 10],
      [15, 18],
    ],
    expected: [
      [1, 6],
      [8, 10],
      [15, 18],
    ],
  },
  {
    name: "Touching boundary endpoints [[1,4],[4,5]]",
    intervals: [
      [1, 4],
      [4, 5],
    ],
    expected: [[1, 5]],
  },
  {
    name: "Unsorted intervals with complete containment",
    intervals: [
      [2, 3],
      [4, 5],
      [6, 7],
      [1, 10],
    ],
    expected: [[1, 10]],
  },
  {
    name: "Single interval edge case [[5,9]]",
    intervals: [[5, 9]],
    expected: [[5, 9]],
  },
  {
    name: "Completely disjoint intervals",
    intervals: [
      [10, 12],
      [1, 3],
      [5, 8],
    ],
    expected: [
      [1, 3],
      [5, 8],
      [10, 12],
    ],
  },
  {
    name: "Zero-length point intervals [[0,0],[0,0],[1,1]]",
    intervals: [
      [0, 0],
      [0, 0],
      [1, 1],
    ],
    expected: [
      [0, 0],
      [1, 1],
    ],
  },
];

console.table(
  testCases.map(({ name, intervals, expected }) => {
    const start = performance.now();
    // Deep clone intervals to avoid mutating test fixture
    const cloned = intervals.map((pair) => [...pair]);
    const result = merge(cloned);
    const elapsedMs = (performance.now() - start).toFixed(4);
    const passed = JSON.stringify(result) === JSON.stringify(expected);

    return {
      Scenario: name,
      Count: intervals.length,
      Expected: JSON.stringify(expected),
      Actual: JSON.stringify(result),
      TimeMs: elapsedMs,
      Passed: passed ? "PASS" : "FAIL",
    };
  })
);
