### Day 96: Single Number

Given a non-empty array of integers `nums`, every element appears twice except for one. Find and return that single element.

**Crucial Requirement:** Use Bitwise XOR (`^`) to solve this in **$O(N)$ time** with **$O(1)$ auxiliary space**. A `Set`, `Map`, or frequency counter requires $O(N)$ extra space, while sorting takes $O(N \log N)$ time.

**Examples**

```javascript
singleNumber([2, 2, 1]);       // 1
singleNumber([4, 1, 2, 1, 2]); // 4
singleNumber([-7, 3, -7]);    // 3
```

**Constraints**

- `1 <= nums.length <= 3 * 10^4`
- `-3 * 10^4 <= nums[i] <= 3 * 10^4`
- The performance stress test uses `424242`, outside this value range but within the signed 32-bit range used by JavaScript bitwise operators.
- Every element appears twice except one element, which appears once.
- **Time Complexity:** $O(N)$, one pass through the array.
- **Auxiliary Space Complexity:** $O(1)$, one 32-bit accumulator.

**Starter Code**

```javascript
/**
 * @param {number[]} nums
 * @return {number}
 */
function singleNumber(nums) {
  // Write your code here
}
```

---

**Hints**

1. XOR is self-inverse: `a ^ a === 0`.
2. Zero is the identity: `a ^ 0 === a`.
3. XOR is commutative and associative, so paired values cancel regardless of order.
4. Start an accumulator at `0`, XOR each number into it once, and return the result.
5. JavaScript bitwise operators convert operands to signed 32-bit integers. The given values fit, and negative values cancel correctly without extra handling.
