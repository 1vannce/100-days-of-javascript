### Day 93: Non-overlapping Intervals

Given an array of intervals `intervals` where `intervals[i] = [start_i, end_i]`, return the minimum number of intervals you need to remove to make the rest of the intervals non-overlapping.

> **Note:** Intervals which only touch at a point are **non-overlapping**. For example, `[1, 2]` and `[2, 3]` are non-overlapping.

**Crucial Requirement:** Sorting by start time (`a[0] - b[0]`) fails whenever an early-starting interval spans across many shorter intervals (e.g., `[1, 100]` followed by `[2, 3], [4, 5], [6, 7]`). Instead, apply the **Earliest-Finish-Time Greedy Strategy**: sort intervals by their **end coordinate** (`a[1] - b[1]`) to leave maximum room for subsequent intervals, and count the minimum removals in **$O(N \log N)$ time** and **$O(1)$ auxiliary space** (excluding sort stack).

**Examples**

```javascript
eraseOverlapIntervals([[1, 2], [2, 3], [3, 4], [1, 3]]); // 1: remove [1, 3]
eraseOverlapIntervals([[1, 2], [1, 2], [1, 2]]);         // 2: remove two [1, 2]
eraseOverlapIntervals([[1, 2], [2, 3]]);                 // 0: touching endpoints are fine
```

**Constraints**

- `1 <= intervals.length <= 10^5`
- `intervals[i].length == 2`
- `-5 * 10^4 <= start_i < end_i <= 5 * 10^4`
- **Time Complexity:** $O(N \log N)$, dominated by sorting by end coordinate.
- **Auxiliary Space Complexity:** $O(1)$ extra scalar trackers (`prevEnd`, `removals`).

**Starter Code**

```javascript
/**
 * @param {number[][]} intervals
 * @return {number}
 */
function eraseOverlapIntervals(intervals) {
  // Write your code here
}
```

---

**Hints**

1. Minimizing removals is the same as maximizing the intervals **kept**: `removals = intervals.length - kept`.
2. When two intervals overlap, keep the one that **ends earlier**. It frees the timeline sooner. Sorting by end puts the best first pick at index 0.
3. Sweep once, tracking `prevEnd`. If `start < prevEnd`, remove the interval. Otherwise keep it and set `prevEnd = end`.
4. Use strict `<`: touching endpoints (`start === prevEnd`) do not overlap. This differs from Day 91, where they merged.
