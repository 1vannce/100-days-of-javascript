### Day 92: Insert Interval

You are given an array of non-overlapping intervals `intervals` where `intervals[i] = [start_i, end_i]` represent the start and the end of the `i`-th interval, sorted in ascending order by `start_i`. You are also given an interval `newInterval = [start, end]`.

Insert `newInterval` into `intervals` so that `intervals` is still sorted by `start_i` and still has no overlapping intervals (merge overlapping intervals if necessary). Return `intervals` after the insertion.

> You don't need to modify `intervals` in place. You can make a new array and return it.

**Crucial Requirement:** Appending `newInterval` and re-running yesterday's `merge()` works, but wastes $O(N \log N)$ time re-sorting an already sorted list. Because `intervals` is already sorted and non-overlapping, use a single-pass **three-phase linear scan** in strict **$O(N)$ time** and **$O(N)$ auxiliary space**.

**Examples**

```javascript
insert([[1, 3], [6, 9]], [2, 5]);
// [[1, 5], [6, 9]]: [2, 5] overlaps [1, 3]

insert([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]);
// [[1, 2], [3, 10], [12, 16]]: [4, 8] overlaps [3, 5], [6, 7], and [8, 10]

insert([], [5, 7]);
// [[5, 7]]: inserting into an empty list returns just the new interval
```

**Constraints**

- `intervals` is sorted by `start_i` in ascending order.
- **Time Complexity:** $O(N)$ where `N = intervals.length`, one linear pass with no re-sorting.
- **Auxiliary Space Complexity:** $O(N)$ for the result array.

**Starter Code**

```javascript
/**
 * @param {number[][]} intervals
 * @param {number[]} newInterval
 * @return {number[][]}
 */
function insert(intervals, newInterval) {
  // Write your code here
}
```

---

**Approach**

1. Walk `intervals` with one pointer `i` and an output array `result`.
2. **Phase 1, before:** while `intervals[i][1] < start`, the interval ends before the new one starts, so push it as is.
3. **Phase 2, overlap:** while `intervals[i][0] <= end`, the interval overlaps (touching counts). Grow the new interval with `Math.min` on the start and `Math.max` on the end. Then push the grown interval once.
4. **Phase 3, after:** every remaining interval starts after the new one ends, so push them as is.

**Bonus:** for a huge `N`, binary search can find the Phase 1 and Phase 2 boundaries in $O(\log N)$, but building `result` is still $O(N)$.
