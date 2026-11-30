/**
 * Greedy single pass — O(N) time, O(1) auxiliary space.
 * @param {number[]} bills
 * @return {boolean}
 */
function lemonadeChange(bills) {
  let five = 0;
  let ten = 0; // $20 bills are never given as change, so they are not counted

  for (const bill of bills) {
    if (bill === 5) {
      five++;
    } else if (bill === 10) {
      if (five === 0) return false;
      five--;
      ten++;
    } else if (ten > 0 && five > 0) {
      // Spend the $10 first: $5 bills are the more flexible change.
      ten--;
      five--;
    } else if (five >= 3) {
      five -= 3;
    } else {
      return false;
    }
  }

  return true;
}

const testCases = [
  { name: "Standard exact register flow [5, 5, 5, 10, 20]", bills: [5, 5, 5, 10, 20], expected: true },
  { name: "Depleted $5 bills on final $20 [5, 5, 10, 10, 20]", bills: [5, 5, 10, 10, 20], expected: false },
  { name: "Immediate change failure on first customer [10, 10]", bills: [10, 10], expected: false },
  // At the $20, spending $10 + $5 leaves two $5s for the next two $10s.
  { name: "Greedy $10+$5 preservation vs three $5s fallback", bills: [5, 5, 5, 5, 10, 20, 10, 10], expected: true },
  { name: "Three $5s fallback when no $10 is available [5, 5, 5, 20]", bills: [5, 5, 5, 20], expected: true },
  { name: "Large 100,000 customer queue stress test", bills: [...Array(50000).fill(5), ...Array(50000).fill(10)], expected: true },
];

console.table(
  testCases.map(({ name, bills, expected }) => {
    const start = performance.now();
    const result = lemonadeChange([...bills]);
    const elapsedMs = (performance.now() - start).toFixed(4);
    const passed = result === expected;

    return {
      Scenario: name,
      Customers: bills.length,
      Expected: expected,
      Actual: result,
      TimeMs: elapsedMs,
      Passed: passed ? "PASS" : "FAIL",
    };
  })
);
