### Day 97: Counting Bits

Given an integer `n`, return an array `ans` of length `n + 1` such that for each `i` (`0 <= i <= n`), `ans[i]` is the number of `1`'s in the binary representation of `i`.

**Crucial Requirement:** Calling `.toString(2)` or running an inner 32-bit shift loop (`while (x > 0)`) for every integer from `0` to `n` takes O(N log N) time and allocates unnecessary strings. Instead, exploit the binary structure of integers (`i >> 1` or `i & (i - 1)`) using Bitwise Dynamic Programming to compute all `n + 1` counts in a single linear pass of O(N) time and O(1) auxiliary space (excluding the required output array).

**Examples**

```javascript
// Example 1:
countBits(2);
// Output: [0, 1, 1]
// Explanation:
// 0 --> 0   (0 ones)
// 1 --> 1   (1 one)
// 2 --> 10  (1 one)

// Example 2:
countBits(5);
// Output: [0, 1, 1, 2, 1, 2]
// Explanation:
// 0 --> 0    (0)
// 1 --> 1    (1)
// 2 --> 10   (1)
// 3 --> 11   (2)
// 4 --> 100  (1)
// 5 --> 101  (2)

// Example 3:
countBits(0);
// Output: [0]
// Explanation: Base case for n = 0.
```

**Constraints**

- **Time Complexity:** O(N), a single linear pass from 1 to `n` with O(1) bitwise operations per index.
- **Auxiliary Space Complexity:** O(1) extra space (only the output array `ans` of size `n + 1` is allocated).

**Starter Code**

```javascript
/**
 * @param {number} n
 * @return {number[]}
 */
function countBits(n) {
  // Write your code here
}
```

---

**Hints**

1. **Right-shift recurrence (`i >> 1`).** Shifting `i` right by 1 bit drops its least significant bit (`i & 1`). Since `i >> 1` is smaller than `i`, its count is already computed, so `ans[i] = ans[i >> 1] + (i & 1)`. Example for `i = 5` (`101`): `5 >> 1` is `2` (1 bit) plus `5 & 1` (1) = 2.
2. **Brian Kernighan's lowest-set-bit recurrence (`i & (i - 1)`).** Subtracting 1 flips the rightmost `1` to `0`, so `i & (i - 1)` clears the lowest set bit. Therefore `ans[i] = ans[i & (i - 1)] + 1`.
3. **Clean linear implementation.**

```javascript
const ans = new Array(n + 1).fill(0);
for (let i = 1; i <= n; i++) {
  ans[i] = ans[i >> 1] + (i & 1);
}
return ans;
```
