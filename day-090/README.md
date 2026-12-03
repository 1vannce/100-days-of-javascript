### Day 90: Gas Station

There are `n` gas stations along a circular route, where the amount of gas at the `i`-th station is `gas[i]`.

You have a car with an unlimited gas tank and it costs `cost[i]` of gas to travel from the `i`-th station to its next `(i + 1)`-th station. You begin the journey with an empty tank at one of the gas stations.

Given two integer arrays `gas` and `cost`, return the starting gas station's index if you can travel around the circuit once in the clockwise direction, otherwise return `-1`. If there exists a solution, it is guaranteed to be unique.

**Crucial Requirement:** Testing every possible starting index and simulating a full circular trip takes $O(N^2)$ time. Instead, use a single-pass **Greedy Reset** scan leveraging two key invariants, total net fuel balance (`totalTank >= 0`) and local tank depletion (`currentTank < 0`), to solve this in **$O(N)$ time** and **$O(1)$ auxiliary space**.

**Examples**

```javascript
canCompleteCircuit([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]); // 3
canCompleteCircuit([2, 3, 4], [3, 4, 3]);             // -1: total gas 9 < total cost 10
canCompleteCircuit([5], [4]);                         // 0
```

**Constraints**

- **Time Complexity:** $O(N)$ where $N = \text{gas.length}$, a single linear scan through the stations.
- **Auxiliary Space Complexity:** $O(1)$, three scalars (`totalTank`, `currentTank`, `startIndex`).

**Starter Code**

```javascript
/**
 * @param {number[]} gas
 * @param {number[]} cost
 * @return {number}
 */
function canCompleteCircuit(gas, cost) {
  // Write your code here
}
```

---

**Approach**

1. If $\sum (\text{gas}[i] - \text{cost}[i]) < 0$, no start can work, so return `-1`.
2. Scan once, tracking `currentTank` from the current `startIndex`.
3. When `currentTank < 0` at station `i`, every station from `startIndex` through `i` is eliminated. Any station `m` in between was reached with a non-negative tank, which is at least as good as starting fresh at `m`, and the trip still failed at `i`. Set `startIndex = i + 1` and `currentTank = 0`.
4. After the scan, return `startIndex` if `totalTank >= 0`, otherwise `-1`.
