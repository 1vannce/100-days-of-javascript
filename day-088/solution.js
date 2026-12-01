/**
 * Greedy frontier scan — O(N) time, O(1) auxiliary space.
 * @param {number[]} nums
 * @return {boolean}
 */
function canJump(nums) {
  const last = nums.length - 1;
  let maxReach = 0; // every index up to maxReach is reachable

  for (let i = 0; i <= last; i++) {
    if (i > maxReach) return false; // stranded before reaching i

    maxReach = Math.max(maxReach, i + nums[i]);
    if (maxReach >= last) return true;
  }

  return false; // unreachable for non-empty input
}

const testCases = [
  { name: "Standard reachable path [2, 3, 1, 1, 4]", nums: [2, 3, 1, 1, 4], expected: true },
  { name: "Zero-trap bottleneck at index 3 [3, 2, 1, 0, 4]", nums: [3, 2, 1, 0, 4], expected: false },
  { name: "Single element already at goal [0]", nums: [0], expected: true },
  { name: "Immediate zero at start on multi-element array [0, 2, 3]", nums: [0, 2, 3], expected: false },
  { name: "Jumping cleanly over a zero trap [2, 0, 0]", nums: [2, 0, 0], expected: true },
  { name: "Large 10,000-element worst-case slow step test", nums: [...Array.from({ length: 9999 }, () => 1), 0], expected: true },
];

console.table(
  testCases.map(({ name, nums, expected }) => {
    const start = performance.now();
    const result = canJump([...nums]);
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
