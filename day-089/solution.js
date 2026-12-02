/**
 * Implicit BFS over jump levels — O(N) time, O(1) auxiliary space.
 * @param {number[]} nums
 * @return {number}
 */
function jump(nums) {
  const last = nums.length - 1;
  let jumps = 0;
  let currentEnd = 0; // right edge of the indices reachable in `jumps` jumps
  let farthest = 0; // right edge of the indices reachable in one more jump

  // Stop before `last`: arriving there needs no further jump.
  for (let i = 0; i < last; i++) {
    farthest = Math.max(farthest, i + nums[i]);

    if (i === currentEnd) {
      jumps++;
      currentEnd = farthest;
      if (currentEnd >= last) break;
    }
  }

  return jumps;
}

const testCases = [
  { name: "Standard 5-element path [2, 3, 1, 1, 4]", nums: [2, 3, 1, 1, 4], expected: 2 },
  { name: "Zero obstacle bypass [2, 3, 0, 1, 4]", nums: [2, 3, 0, 1, 4], expected: 2 },
  { name: "Single element already at destination [0]", nums: [0], expected: 0 },
  { name: "Single giant jump from start [10, 1, 1, 1, 1]", nums: [10, 1, 1, 1, 1], expected: 1 },
  { name: "Step-by-step unit jumps [1, 1, 1, 1, 1]", nums: [1, 1, 1, 1, 1], expected: 4 },
  { name: "Large 10,000-element performance test", nums: Array.from({ length: 10000 }, (_, i) => (i === 0 ? 2 : 1)), expected: 9998 },
];

console.table(
  testCases.map(({ name, nums, expected }) => {
    const start = performance.now();
    const result = jump([...nums]);
    const elapsedMs = (performance.now() - start).toFixed(4);
    const passed = result === expected;

    return {
      Scenario: name,
      Length: nums.length,
      Expected: expected,
      Actual: result,
      TimeMs: elapsedMs,
      Passed: passed ? "PASS" : "FAIL",
    };
  })
);
