### Day 89: Jump Game II

You are given a **0-indexed** array of integers `nums` of length `n`. You are initially positioned at index `0`.

Each element `nums[i]` is the maximum length of a forward jump from index `i`. From index `i` you can jump to any index `i + j` where:

- $0 \le j \le \text{nums}[i]$
- $i + j < n$

Return the **minimum number of jumps** to reach index `n - 1`. The test cases are generated so that index `n - 1` is reachable.

**Crucial Requirement:** A bottom-up 1D DP (`dp[i]` = minimum jumps to reach index `i`) checks up to `nums[i]` forward indices per step, which is $O(N^2)$ in the worst case. Instead, treat the array as implicit **Breadth-First Search (BFS) levels** and solve it in a single pass with **$O(N)$ time** and **$O(1)$ auxiliary space**.

**Examples**

```javascript
jump([2, 3, 1, 1, 4]); // 2: jump 1 step to index 1, then 3 steps to the last index
jump([2, 3, 0, 1, 4]); // 2
jump([0]);             // 0: already at the last index
```

**Constraints**

- $1 \le \text{nums.length} \le 10^4$
- $0 \le \text{nums}[i] \le 1000$
- It is guaranteed that you can reach `nums[n - 1]`.
- **Time Complexity:** $O(N)$ where $N = \text{nums.length}$, a single linear pass up to index `n - 2`.
- **Auxiliary Space Complexity:** $O(1)$, three integers (`jumps`, `currentEnd`, `farthest`).

**Starter Code**

```javascript
/**
 * @param {number[]} nums
 * @return {number}
 */
function jump(nums) {
  // Write your code here
}
```

---

**Approach**

Group indices by the fewest jumps needed to reach them. Jump 0 is index `0`, jump 1 is indices `1` to `nums[0]`, and each later level is the new indices reachable from the level before it.

1. Keep `jumps` (jumps committed), `currentEnd` (right edge of the current level), and `farthest` (farthest index reachable so far), all starting at `0`.
2. Scan `i` from `0` to `n - 2`, setting `farthest = Math.max(farthest, i + nums[i])`.
3. When `i === currentEnd`, the current level is used up: increment `jumps` and set `currentEnd = farthest`.
4. Stop early once `currentEnd >= n - 1`, then return `jumps`.

**Why the loop stops before the last index:** if `currentEnd` is exactly `n - 1`, processing that index would count one jump too many.
