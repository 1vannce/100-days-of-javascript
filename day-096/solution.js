/**
 * XOR reduction — O(N) time, O(1) auxiliary space.
 * @param {number[]} nums
 * @return {number}
 */
function singleNumber(nums) {
  let xorSum = 0;

  for (const num of nums) {
    xorSum ^= num;
  }

  return xorSum;
}

const testCases = [
  {
    name: "Standard 3-element pair [2, 2, 1]",
    nums: [2, 2, 1],
    expected: 1,
  },
  {
    name: "Unsorted interleaved pairs [4, 1, 2, 1, 2]",
    nums: [4, 1, 2, 1, 2],
    expected: 4,
  },
  {
    name: "Single element array [99]",
    nums: [99],
    expected: 99,
  },
  {
    name: "Negative integers and zero [-7, 0, 3, -7, 3]",
    nums: [-7, 0, 3, -7, 3],
    expected: 0,
  },
  {
    name: "Negative unique value [-15, 8, 8, -2, -2]",
    nums: [-15, 8, 8, -2, -2],
    expected: -15,
  },
  {
    name: "Large 20,001-element performance stress test",
    nums: [
      ...Array.from({ length: 10000 }, (_, i) => i + 1),
      424242,
      ...Array.from({ length: 10000 }, (_, i) => i + 1),
    ],
    expected: 424242,
  },
];

console.table(
  testCases.map(({ name, nums, expected }) => {
    const input = [...nums];
    const start = performance.now();
    const result = singleNumber(input);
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
