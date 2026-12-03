/**
 * Greedy reset scan — O(N) time, O(1) auxiliary space.
 * @param {number[]} gas
 * @param {number[]} cost
 * @return {number}
 */
function canCompleteCircuit(gas, cost) {
  let totalTank = 0; // net fuel over the whole circuit
  let currentTank = 0; // net fuel since `startIndex`
  let startIndex = 0;

  for (let i = 0; i < gas.length; i++) {
    const net = gas[i] - cost[i];
    totalTank += net;
    currentTank += net;

    // Stations startIndex..i can't be a valid start; try the next one.
    if (currentTank < 0) {
      startIndex = i + 1;
      currentTank = 0;
    }
  }

  return totalTank >= 0 ? startIndex : -1;
}

const testCases = [
  {
    name: "Standard 5-station clockwise loop",
    gas: [1, 2, 3, 4, 5],
    cost: [3, 4, 5, 1, 2],
    expected: 3,
  },
  {
    name: "Global fuel deficit impossible loop",
    gas: [2, 3, 4],
    cost: [3, 4, 3],
    expected: -1,
  },
  {
    name: "Single station sufficient fuel edge case",
    gas: [5],
    cost: [4],
    expected: 0,
  },
  {
    name: "Single station insufficient fuel edge case",
    gas: [2],
    cost: [3],
    expected: -1,
  },
  {
    name: "Multiple greedy resets before valid late start",
    gas: [3, 1, 1, 5],
    cost: [4, 2, 2, 2],
    expected: 3,
  },
  {
    name: "Exact zero net fuel balance across 100,000 stations",
    gas: [...Array(99999).fill(1), 100000],
    cost: [...Array(99999).fill(2), 1],
    expected: 99999,
  },
];

console.table(
  testCases.map(({ name, gas, cost, expected }) => {
    const start = performance.now();
    const result = canCompleteCircuit([...gas], [...cost]);
    const elapsedMs = (performance.now() - start).toFixed(4);
    const passed = result === expected;

    return {
      Scenario: name,
      Stations: gas.length,
      Expected: expected,
      Actual: result,
      TimeMs: elapsedMs,
      Passed: passed ? "PASS" : "FAIL",
    };
  })
);
