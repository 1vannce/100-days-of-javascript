### Day 86: Assign Cookies

Assume you are an awesome parent and want to give your children some cookies. But, you should give each child **at most one cookie**.

Each child `i` has a greed factor `g[i]`, which is the minimum size of a cookie that the child will be content with; and each cookie `j` has a size `s[j]`. If `s[j] >= g[i]`, we can assign the cookie `j` to the child `i`, and the child `i` will be content. Your goal is to maximize the number of your content children and output the maximum number.

**Crucial Requirement:** A brute-force matching or mismatched greedy pairing (such as giving the largest cookie to the least greedy child) wastes large cookies that could have satisfied greedier children later. Sort both arrays in ascending order and use a **two-pointer greedy scan** to pair the smallest sufficient cookie with the least greedy remaining child in **$O(N \log N + M \log M)$ time** and **$O(1)$ auxiliary space** (excluding sort stack space).

**Examples**

```javascript
findContentChildren([1, 2, 3], [1, 1]);          // 1: both cookies only satisfy greed 1
findContentChildren([1, 2], [1, 2, 3]);          // 2: every child can be satisfied
findContentChildren([10, 9, 8, 7], [5, 6, 7, 8]); // 2: cookies 7 and 8 satisfy children 7 and 8
```

**Constraints**

- $1 \le \text{g.length} \le 3 \times 10^4$
- $0 \le \text{s.length} \le 3 \times 10^4$
- $1 \le \text{g}[i], \text{s}[j] \le 2^{31} - 1$
- **Time Complexity:** $O(N \log N + M \log M)$ where $N = \text{g.length}$ and $M = \text{s.length}$.
- **Auxiliary Space Complexity:** $O(1)$ extra pointers (in-place numeric sort).

**Starter Code**

```javascript
/**
 * @param {number[]} g
 * @param {number[]} s
 * @return {number}
 */
function findContentChildren(g, s) {
  // Write your code here
}
```

---

**Approach**

1. **Sort** both arrays in ascending order with a numeric comparator (`(a, b) => a - b`). The default sort compares strings and puts `10` before `2`.
2. **Scan** cookies from smallest to largest, with `childIdx` pointing at the least greedy unsatisfied child.
3. If `s[cookieIdx] >= g[childIdx]`, the child is satisfied, so advance `childIdx`.
4. Advance `cookieIdx` either way. A cookie too small for this child is too small for every later child.
5. `childIdx` is the number of content children.
