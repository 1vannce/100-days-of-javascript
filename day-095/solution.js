/**
 * Greedy frame packing — O(N) time, O(1) auxiliary space.
 * @param {character[]} tasks
 * @param {number} n
 * @return {number}
 */
function leastInterval(tasks, n) {
  const freq = new Array(26).fill(0);
  for (const task of tasks) freq[task.charCodeAt(0) - 65]++;

  let maxFreq = 0;
  let maxCount = 0;
  for (const f of freq) {
    if (f > maxFreq) {
      maxFreq = f;
      maxCount = 1;
    } else if (f === maxFreq && f > 0) {
      maxCount++;
    }
  }

  // maxFreq - 1 full frames of width n + 1, plus a tail of maxCount tasks.
  // If other tasks overflow the idle slots, no idle is needed: tasks.length.
  return Math.max(tasks.length, (maxFreq - 1) * (n + 1) + maxCount);
}

const testCases = [
  {
    name: "Standard dual-bottleneck with idle slots (['A','A','A','B','B','B'], n=2)",
    tasks: ["A", "A", "A", "B", "B", "B"],
    n: 2,
    expected: 8,
  },
  {
    name: "Zero idle slots needed when tasks overflow frames (n=1)",
    tasks: ["A", "C", "A", "B", "D", "B"],
    n: 1,
    expected: 6,
  },
  {
    name: "Wide cooldown window requiring double idle gaps (n=3)",
    tasks: ["A", "A", "A", "B", "B", "B"],
    n: 3,
    expected: 10,
  },
  {
    name: "Zero cooldown edge case (n=0)",
    tasks: ["A", "A", "A", "B", "B", "C"],
    n: 0,
    expected: 6,
  },
  {
    name: "Single task repeated multiple times (['Z','Z','Z','Z'], n=2)",
    tasks: ["Z", "Z", "Z", "Z"],
    n: 2,
    expected: 10, // Z _ _ Z _ _ Z _ _ Z
  },
  {
    name: "Three-way tie for max frequency (['A','A','B','B','C','C'], n=1)",
    tasks: ["A", "A", "B", "B", "C", "C"],
    n: 1,
    expected: 6, // A B C A B C
  },
  {
    name: "Overflow beyond frame width (maxFreq=3, n=1, 8 distinct tasks)",
    tasks: ["A", "A", "A", "B", "C", "D", "E", "F"],
    n: 1,
    expected: 8, // Frame formula yields 5, but all 8 tasks must still execute!
  },
];

console.table(
  testCases.map(({ name, tasks, n, expected }) => {
    const start = performance.now();
    const result = leastInterval([...tasks], n);
    const elapsedMs = (performance.now() - start).toFixed(4);
    const passed = result === expected;

    return {
      Scenario: name,
      Tasks: tasks.length,
      Cooldown: n,
      Expected: expected,
      Actual: result,
      TimeMs: elapsedMs,
      Passed: passed ? "PASS" : "FAIL",
    };
  })
);
