### Day 88: Jump Game

You are given an integer array `nums`. You are initially positioned at the array's **first index** (`0`), and each element in the array represents your **maximum jump length** at that position.

Return `true` if you can reach the **last index** (`nums.length - 1`), or `false` otherwise.

**Crucial Requirement:** A memoized top-down or bottom-up 1D DP checks every reachable landing spot from each index, which is $O(N^2)$ in the worst case (plain recursion without memoization is exponential). Instead, solve this using a **single-pass Greedy Frontier scan** tracking `maxReach` (the farthest index reachable so far) in **$O(N)$ time** and **$O(1)$ auxiliary space**.

**Examples**

```javascript
canJump([2, 3, 1, 1, 4]); // true: jump 1 step to index 1, then 3 steps to the last index
canJump([3, 2, 1, 0, 4]); // false: every path ends at index 3, which has jump length 0
canJump([0]);             // true: already at the last index
```

**Constraints**

- $1 \le \text{nums.length} \le 10^4$
- $0 \le \text{nums}[i] \le 10^5$
- **Time Complexity:** $O(N)$ where $N = \text{nums.length}$, a single linear scan with early exit.
- **Auxiliary Space Complexity:** $O(1)$, a single integer tracking the farthest reachable index.

**Starter Code**

```javascript
/**
 * @param {number[]} nums
 * @return {boolean}
 */
function canJump(nums) {
  // Write your code here
}
```

---

**Approach**

1. Keep `maxReach`, the farthest index reachable from the indices scanned so far, starting at `0`.
2. At each index `i`, return `false` if `i > maxReach`, because no earlier jump reaches it.
3. Otherwise set `maxReach = Math.max(maxReach, i + nums[i])`.
4. Return `true` as soon as `maxReach >= nums.length - 1`.

**Why the greedy choice works:** every index up to `maxReach` is reachable, since a jump can be shorter than its maximum. So it does not matter which path reached an index, only how far the frontier extends.

**Alternative:** scan backward with `goal = nums.length - 1`. Whenever `i + nums[i] >= goal`, set `goal = i`. The answer is `goal === 0`.
