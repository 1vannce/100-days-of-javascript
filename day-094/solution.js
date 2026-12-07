/**
 * Earliest-end greedy — O(N log N) time, O(1) auxiliary space.
 * @param {number[][]} points
 * @return {number}
 */
function findMinArrowShots(points) {
  if (points.length === 0) return 0;

  // Earliest right edge first: shoot there to hit the most later balloons.
  points.sort((a, b) => a[1] - b[1]);

  let arrows = 1;
  let arrowPos = points[0][1];

  for (let i = 1; i < points.length; i++) {
    // Touching (start === arrowPos) is still hit, so only strictly after needs a new arrow.
    if (points[i][0] > arrowPos) {
      arrows++;
      arrowPos = points[i][1];
    }
  }

  return arrows;
}

const testCases = [
  {
    name: "Standard overlapping pairs [[10,16],[2,8],[1,6],[7,12]]",
    points: [[10, 16], [2, 8], [1, 6], [7, 12]],
    expected: 2,
  },
  {
    name: "Completely disjoint balloons [[1,2],[3,4],[5,6],[7,8]]",
    points: [[1, 2], [3, 4], [5, 6], [7, 8]],
    expected: 4,
  },
  {
    name: "Boundary-touching chain [[1,2],[2,3],[3,4],[4,5]]",
    points: [[1, 2], [2, 3], [3, 4], [4, 5]],
    expected: 2,
  },
  {
    name: "32-bit signed integer extreme bounds (overflow guard)",
    points: [
      [-2147483646, -2147483645],
      [2147483646, 2147483647],
    ],
    expected: 2,
  },
  {
    name: "Single balloon edge case [[5,10]]",
    points: [[5, 10]],
    expected: 1,
  },
  {
    name: "All balloons share one common intersection point",
    points: [[1, 10], [2, 9], [3, 8], [4, 7], [5, 6]],
    expected: 1,
  },
];

console.table(
  testCases.map(({ name, points, expected }) => {
    const start = performance.now();
    const cloned = points.map((pair) => [...pair]);
    const result = findMinArrowShots(cloned);
    const elapsedMs = (performance.now() - start).toFixed(4);
    const passed = result === expected;

    return {
      Scenario: name,
      Balloons: points.length,
      Expected: expected,
      Actual: result,
      TimeMs: elapsedMs,
      Passed: passed ? "PASS" : "FAIL",
    };
  })
);
