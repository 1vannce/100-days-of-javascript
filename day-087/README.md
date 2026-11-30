### Day 87: Lemonade Change

At a lemonade stand, each lemonade costs `$5`. Customers are standing in a queue to buy from you and order one at a time (in the order specified by `bills`). Each customer will only buy one lemonade and pay with either a `$5`, `$10`, or `$20` bill. You must provide the correct change to each customer so that the net transaction is that the customer pays `$5`.

Note that you do not have any change in hand at first.

Given an integer array `bills` where `bills[i]` is the bill the `i`-th customer pays, return `true` if you can provide every customer with the correct change, or `false` otherwise.

**Crucial Requirement:** A `$20` customer needs `$15` back, either as **one `$10` + one `$5`** or as **three `$5` bills**. `$5` bills make change for both `$10` and `$20` customers, so always give **`$10 + $5` first** and keep the `$5` bills as long as possible. Solve it in a single pass with **$O(N)$ time** and **$O(1)$ auxiliary space**.

**Examples**

```javascript
lemonadeChange([5, 5, 5, 10, 20]);  // true: every customer gets correct change
lemonadeChange([5, 5, 10, 10, 20]); // false: only two $10 bills left for the final $15
lemonadeChange([10, 10]);           // false: no change for the first customer
```

**Constraints**

- $1 \le \text{bills.length} \le 10^5$
- `bills[i]` is `5`, `10`, or `20`.
- **Time Complexity:** $O(N)$ where $N = \text{bills.length}$.
- **Auxiliary Space Complexity:** $O(1)$. Two counters track the register. `$20` bills are never given as change, so they are not counted.

**Starter Code**

```javascript
/**
 * @param {number[]} bills
 * @return {boolean}
 */
function lemonadeChange(bills) {
  // Write your code here
}
```

---

**Approach**

1. Keep two counters, `five` and `ten`.
2. For a `$5` bill, increment `five`.
3. For a `$10` bill, return `false` if there is no `$5`. Otherwise decrement `five` and increment `ten`.
4. For a `$20` bill, give `$10 + $5` if possible, otherwise three `$5` bills, otherwise return `false`.
5. Return `true` after the whole queue is served.

**Why the greedy choice works:** a `$10` can only be used as change for a `$20`, while `$5` bills work for both `$10` and `$20`. Spending the `$10` first never leaves the register worse off.
