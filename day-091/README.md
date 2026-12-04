### Day 91: Merge Intervals

Given an array of `intervals` where `intervals[i] = [start_i, end_i]`, merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.

**Crucial Requirement:** Comparing every pair of intervals takes $O(N^2)$ time and struggles with transitive overlaps (A overlaps B, B overlaps C, so all three collapse into one). Sort the intervals by start time (`a[0] - b[0]`) first, then do a single linear sweep comparing each interval's start against the end of the last merged interval, in **$O(N \log N)$ time** and **$O(N)$ auxiliary space**.

**Examples**

```javascript
merge([[1, 3], [2, 6], [8, 10], [15, 18]]); // [[1, 6], [8, 10], [15, 18]]
merge([[1, 4], [4, 5]]);                    // [[1, 5]]: touching endpoints overlap
merge([[1, 10], [2, 3], [4, 5], [6, 7]]);   // [[1, 10]]: inner intervals are swallowed
```

**Constraints**

- **Time Complexity:** $O(N \log N)$, dominated by sorting by start coordinate.
- **Auxiliary Space Complexity:** $O(N)$ for the merged output (plus $O(\log N)$ sort stack space).

**Starter Code**

```javascript
/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
function merge(intervals) {
  // Write your code here
}
```

---

**Approach**

1. Sort a copy of the intervals by start time. Overlapping intervals now sit next to each other.
2. Start `merged` with a copy of the first interval.
3. For each next interval, compare its start with the end of the last merged interval. If `start <= last[1]` they overlap (touching counts), so set `last[1] = Math.max(last[1], end)`. Using `Math.max` keeps `[1, 10]` then `[2, 3]` from shrinking to `[1, 3]`.
4. Otherwise it is disjoint, so push it onto `merged`.
