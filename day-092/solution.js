/**
 * Three-phase linear scan — O(N) time, O(N) auxiliary space.
 * @param {number[][]} intervals
 * @param {number[]} newInterval
 * @return {number[][]}
 */
function insert(intervals, newInterval) {
  const n = intervals.length;
  const result = [];
  let [start, end] = newInterval;
  let i = 0;

  // Phase 1: intervals that end strictly before the new one starts.
  while (i < n && intervals[i][1] < start) {
    result.push(intervals[i]);
    i++;
  }

  // Phase 2: intervals that overlap (touching counts). Grow the new interval.
  while (i < n && intervals[i][0] <= end) {
    start = Math.min(start, intervals[i][0]);
    end = Math.max(end, intervals[i][1]);
    i++;
  }
  result.push([start, end]);

  // Phase 3: intervals that start strictly after the new one ends.
  while (i < n) {
    result.push(intervals[i]);
    i++;
  }

  return result;
}

const testCases = [
  {
    name: "Single overlap merge [[1,3],[6,9]] + [2,5]",
    intervals: [
      [1, 3],
      [6, 9],
    ],
    newInterval: [2, 5],
    expected: [
      [1, 5],
      [6, 9],
    ],
  },
  {
    name: "Multi-interval cascade merge + [4,8]",
    intervals: [
      [1, 2],
      [3, 5],
      [6, 7],
      [8, 10],
      [12, 16],
    ],
    newInterval: [4, 8],
    expected: [
      [1, 2],
      [3, 10],
      [12, 16],
    ],
  },
  {
    name: "Empty intervals list edge case [] + [5,7]",
    intervals: [],
    newInterval: [5, 7],
    expected: [[5, 7]],
  },
  {
    name: "Insert strictly before all intervals",
    intervals: [
      [4, 6],
      [8, 10],
    ],
    newInterval: [1, 2],
    expected: [
      [1, 2],
      [4, 6],
      [8, 10],
    ],
  },
  {
    name: "Insert strictly after all intervals",
    intervals: [
      [1, 3],
      [5, 7],
    ],
    newInterval: [9, 12],
    expected: [
      [1, 3],
      [5, 7],
      [9, 12],
    ],
  },
  {
    name: "Insert cleanly inside a gap without overlapping",
    intervals: [
      [1, 2],
      [7, 9],
    ],
    newInterval: [4, 5],
    expected: [
      [1, 2],
      [4, 5],
      [7, 9],
    ],
  },
  {
    name: "Touching endpoints merge [[1,2],[5,6]] + [2,5]",
    intervals: [
      [1, 2],
      [5, 6],
    ],
    newInterval: [2, 5],
    expected: [[1, 6]],
  },
  {
    name: "New interval swallows everything",
    intervals: [
      [2, 3],
      [4, 5],
    ],
    newInterval: [0, 10],
    expected: [[0, 10]],
  },
];

console.table(
  testCases.map(({ name, intervals, newInterval, expected }) => {
    const start = performance.now();
    const clonedIntervals = intervals.map((pair) => [...pair]);
    const result = insert(clonedIntervals, [...newInterval]);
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
