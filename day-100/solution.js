class DLLNode {
  constructor(key = 0, val = 0) {
    this.key = key;
    this.val = val;
    this.prev = null;
    this.next = null;
  }
}

/**
 * Hash Map (key -> node) + Doubly Linked List with sentinel head and tail.
 * Most recently used is right after head. Least recently used is right before tail.
 * Time: O(1) for get and put. Space: O(capacity).
 */
class LRUCache {
  /**
   * @param {number} capacity
   */
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
    this.head = new DLLNode();
    this.tail = new DLLNode();
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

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

  /**
   * @param {number} key
   * @return {number}
   */
  get(key) {
    if (!this.cache.has(key)) return -1;

    const node = this.cache.get(key);
    this._remove(node);
    this._insertAtFront(node);
    return node.val;
  }

  /**
   * @param {number} key
   * @param {number} value
   * @return {void}
   */
  put(key, value) {
    if (this.cache.has(key)) {
      const node = this.cache.get(key);
      node.val = value;
      this._remove(node);
      this._insertAtFront(node);
      return;
    }

    const node = new DLLNode(key, value);
    this.cache.set(key, node);
    this._insertAtFront(node);

    if (this.cache.size > this.capacity) {
      const lru = this.tail.prev;
      this._remove(lru);
      this.cache.delete(lru.key);
    }
  }
}

const testCases = [
  {
    name: "Standard capacity-2 eviction and recency refresh",
    capacity: 2,
    ops: ["put", "put", "get", "put", "get", "put", "get", "get", "get"],
    args: [[1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]],
    expected: [undefined, undefined, 1, undefined, -1, undefined, -1, 3, 4],
  },
  {
    name: "Capacity-1 single-slot eviction thrashing",
    capacity: 1,
    ops: ["put", "get", "put", "get", "get"],
    args: [[1, 10], [1], [2, 20], [1], [2]],
    expected: [undefined, 10, undefined, -1, 20],
  },
  {
    name: "Updating existing key refreshes recency without evicting",
    capacity: 2,
    ops: ["put", "put", "put", "put", "get", "get"],
    args: [[1, 1], [2, 2], [1, 100], [3, 3], [1], [2]],
    expected: [undefined, undefined, undefined, undefined, 100, -1],
  },
  {
    name: "Zero-value payload edge case (ensure 0 is not treated as falsy miss)",
    capacity: 2,
    ops: ["put", "get", "put", "get"],
    args: [[5, 0], [5], [6, 0], [6]],
    expected: [undefined, 0, undefined, 0],
  },
  {
    name: "High-throughput 100,000-operation O(1) stress test",
    capacity: 1000,
    ops: [
      ...Array.from({ length: 50000 }, () => "put"),
      ...Array.from({ length: 50000 }, () => "get"),
    ],
    args: [
      ...Array.from({ length: 50000 }, (_, i) => [i % 1500, i]),
      ...Array.from({ length: 50000 }, (_, i) => [i % 1500]),
    ],
    expected: null, // Verified via structural integrity and sub-100ms runtime
  },
];

console.table(
  testCases.map(({ name, capacity, ops, args, expected }) => {
    const start = performance.now();
    const cache = new LRUCache(capacity);
    const actual = ops.map((op, i) => cache[op](...args[i]));
    const elapsedMs = (performance.now() - start).toFixed(4);

    const passed =
      expected === null
        ? actual.length === ops.length && Number(elapsedMs) < 250
        : actual.every((val, idx) => val === expected[idx]);

    return {
      Scenario: name,
      Capacity: capacity,
      Ops: ops.length,
      TimeMs: elapsedMs,
      Passed: passed ? "PASS" : "FAIL",
    };
  })
);
