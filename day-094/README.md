### Day 94: Minimum Number of Arrows to Burst Balloons

Balloons are taped onto a flat wall (the XY-plane). `points[i] = [x_start, x_end]` is the horizontal diameter of balloon `i`. You do not know the y-coordinates.

Arrows are shot straight up from points on the x-axis. An arrow shot at `x` bursts a balloon if `x_start <= x <= x_end`, and keeps going, so it can burst many balloons. Return the **minimum number of arrows** needed to burst all balloons.

> **Note:** Unlike Day 93, touching endpoints share an arrow. One arrow at `x = 2` bursts both `[1, 2]` and `[2, 3]`.

**Crucial Requirement:** Sort the balloons by their **end coordinate** (`a[1] - b[1]`) and greedily place each arrow at the right edge of the earliest-ending unburst balloon, in **$O(N \log N)$ time** and **$O(1)$ auxiliary space** (excluding sort stack).

**Examples**

```javascript
findMinArrowShots([[10, 16], [2, 8], [1, 6], [7, 12]]); // 2: arrows at x = 6 and x = 11
findMinArrowShots([[1, 2], [3, 4], [5, 6], [7, 8]]);    // 4: one arrow per balloon
findMinArrowShots([[1, 2], [2, 3], [3, 4], [4, 5]]);    // 2: arrows at x = 2 and x = 4
```

**Constraints**

- **Time Complexity:** $O(N \log N)$, dominated by sorting by end coordinate.
- **Auxiliary Space Complexity:** $O(1)$ extra scalar trackers (`arrows`, `arrowPos`).

**Starter Code**

```javascript
/**
 * @param {number[][]} points
 * @return {number}
 */
function findMinArrowShots(points) {
  // Write your code here
}
```

---

**Hints**

1. The balloon with the smallest right edge must be burst by an arrow at some `x <= x_end`. Shooting at exactly `x_end` reaches the most later balloons.
2. In JavaScript, `a[1] - b[1]` is safe. In languages with 32-bit integers it can overflow (for example `-2147483646` vs `2147483646`), so compare with `<` and `>` there.
3. Sweep once, tracking `arrowPos`. If `start > arrowPos`, shoot a new arrow at this balloon's end. Otherwise it is already burst.
4. Use strict `>`: touching endpoints (`start === arrowPos`) share the arrow. This is the mirror of Day 93, where `start < prevEnd` meant a removal.
