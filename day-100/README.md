### Day 100: LRU Cache (Capstone)

Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.

Implement the `LRUCache` class:

- `LRUCache(int capacity)` Initialize the LRU cache with positive size `capacity`.
- `int get(int key)` Return the value of the `key` if the key exists, otherwise return `-1`.
- `void put(int key, int value)` Update the value of the `key` if the key exists. Otherwise, add the key-value pair to the cache. If the number of keys exceeds the `capacity` from this operation, evict the least recently used key.

**Crucial Requirement:** Both `get` and `put` must run in O(1) average time complexity. Searching an array or scanning timestamps takes O(N) time and will fail under heavy throughput. Combine a Hash Map (`Map`) for O(1) key-to-node lookup with a Doubly Linked List (anchored by sentinel `head` and `tail` dummy nodes) for O(1) head insertion and tail eviction. (Note: While JavaScript's built-in `Map` preserves insertion order, implementing the Doubly Linked List explicitly demonstrates the true low-level memory-pointer architecture expected in systems interviews!)

**Examples**

```javascript
const lRUCache = new LRUCache(2);
lRUCache.put(1, 1); // cache is {1=1}
lRUCache.put(2, 2); // cache is {1=1, 2=2}
lRUCache.get(1);    // returns 1 (key 1 becomes most recently used -> {2=2, 1=1})
lRUCache.put(3, 3); // LRU key was 2, evicts key 2 -> cache is {1=1, 3=3}
lRUCache.get(2);    // returns -1 (not found)
lRUCache.put(4, 4); // LRU key was 1, evicts key 1 -> cache is {3=3, 4=4}
lRUCache.get(1);    // returns -1 (not found)
lRUCache.get(3);    // returns 3
lRUCache.get(4);    // returns 4
```

**Constraints**

- At most `2 * 10^5` calls will be made to `get` and `put`.
- **Time Complexity:** O(1) for both `get` and `put`.
- **Auxiliary Space Complexity:** O(`capacity`) to store at most `capacity` key-node mappings and doubly linked nodes.

**Starter Code**

```javascript
class DLLNode {
  constructor(key = 0, val = 0) {
    this.key = key;
    this.val = val;
    this.prev = null;
    this.next = null;
  }
}

class LRUCache {
  /**
   * @param {number} capacity
   */
  constructor(capacity) {
    // Initialize capacity, Map, and sentinel head/tail pointers
  }

  /**
   * @param {number} key
   * @return {number}
   */
  get(key) {
    // Write your code here
  }

  /**
   * @param {number} key
   * @param {number} value
   * @return {void}
   */
  put(key, value) {
    // Write your code here
  }
}
```

---

**Hints**

1. **Sentinel dummy nodes eliminate null-pointer edge cases.** In your constructor, link two permanent dummy nodes: `this.head` (Most Recently Used boundary) and `this.tail` (Least Recently Used boundary). With both always present, inserting right after `head` or removing right before `tail` never needs `if (!node.prev)` or `if (!node.next)` checks.

```javascript
this.head = new DLLNode();
this.tail = new DLLNode();
this.head.next = this.tail;
this.tail.prev = this.head;
```

2. **Two atomic pointer helpers (`_remove` and `_insertAtFront`).**

```javascript
_remove(node) {
  node.prev.next = node.next;
  node.next.prev = node.prev;
}

_insertAtFront(node) {
  node.next = this.head.next;
  node.prev = this.head;
  this.head.next.prev = node;
  this.head.next = node;
}
```

3. **Why `DLLNode` must store `key` as well as `val`.** When `this.cache.size > this.capacity`, grab the LRU node with `const lru = this.tail.prev;`, detach it with `this._remove(lru)`, and delete its entry with `this.cache.delete(lru.key)`. Without `lru.key` on the node, you could not know which key to remove from `this.cache` in O(1) time.
4. **Watch out for falsy values (`0`).** Use `if (!this.cache.has(key)) return -1;` rather than `if (!val)`, so valid stored values of `0` are returned correctly.

---

Congratulations on completing all 100 Days of your JavaScript Data Structures & Algorithms challenge, from fundamental arrays and linked lists through trees, graphs, backtracking, dynamic programming, greedy scheduling, bit manipulation, and systems design!
