### Day 95: Task Scheduler

You are given an array of CPU tasks, each labeled with a letter from `'A'` to `'Z'`, and a non-negative integer `n`. Each CPU interval can be idle or complete one task. Tasks can be done in any order, but there must be a gap of at least `n` intervals between two tasks with the same label.

Return the **minimum number of CPU intervals** required to complete all tasks.

**Crucial Requirement:** Simulating the clock with a Max-Heap and a cooldown queue works in $O(T \log 26)$ time (where $T$ is total intervals), but degrades when `n` is huge and task counts are skewed. Instead, derive the **Greedy Frame-Packing Formula** in $O(N)$ time (where $N$ = `tasks.length`) and $O(1)$ auxiliary space (a fixed 26-element frequency array).

**Examples**

```javascript
leastInterval(["A", "A", "A", "B", "B", "B"], 2); // 8: A B idle A B idle A B
leastInterval(["A", "C", "A", "B", "D", "B"], 1); // 6: A B C D A B
leastInterval(["A", "A", "A", "B", "B", "B"], 3); // 10: A B idle idle A B idle idle A B
```

**Constraints**

- `tasks[i]` is an uppercase English letter (`'A'`-`'Z'`).
- **Time Complexity:** $O(N)$, one pass to count frequencies, then $O(26)$ arithmetic.
- **Auxiliary Space Complexity:** $O(1)$, a fixed 26-slot array (`new Array(26).fill(0)`).

**Starter Code**

```javascript
/**
 * @param {character[]} tasks
 * @param {number} n
 * @return {number}
 */
function leastInterval(tasks, n) {
  // Write your code here
}
```

---

**Hints**

1. Count frequencies with `freq[task.charCodeAt(0) - 65]++`. Find `maxFreq` (highest frequency) and `maxCount` (how many tasks share `maxFreq`).
2. Place the most frequent task(s) first: `maxFreq - 1` full frames of width `n + 1`, then a tail row of `maxCount` tasks. Total slots: `(maxFreq - 1) * (n + 1) + maxCount`.
3. If there are so many different tasks that they fill every idle slot, no idle time is needed and the answer is just `tasks.length`. Combine both with `Math.max(tasks.length, frameSlots)`.
