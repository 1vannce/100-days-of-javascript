class TrieNode {
  constructor() {
    this.children = new Array(26).fill(null);
    this.isEnd = false;
  }
}

/**
 * Prefix tree with 26-slot nodes — O(L) per operation.
 */
class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  /**
   * @param {string} word
   * @return {void}
   */
  insert(word) {
    let node = this.root;
    for (let i = 0; i < word.length; i++) {
      const idx = word.charCodeAt(i) - 97;
      if (!node.children[idx]) node.children[idx] = new TrieNode();
      node = node.children[idx];
    }
    node.isEnd = true;
  }

  /**
   * @param {string} word
   * @return {boolean}
   */
  search(word) {
    const node = this._findNode(word);
    return node !== null && node.isEnd;
  }

  /**
   * @param {string} prefix
   * @return {boolean}
   */
  startsWith(prefix) {
    return this._findNode(prefix) !== null;
  }

  _findNode(str) {
    let node = this.root;
    for (let i = 0; i < str.length; i++) {
      const idx = str.charCodeAt(i) - 97;
      if (!node.children[idx]) return null;
      node = node.children[idx];
    }
    return node;
  }
}

const testCases = [
  {
    name: "Standard insert, exact search, and prefix distinction",
    ops: ["insert", "search", "search", "startsWith", "insert", "search"],
    args: ["apple", "apple", "app", "app", "app", "app"],
    expected: [undefined, true, false, true, undefined, true],
  },
  {
    name: "Disjoint words and non-existent queries",
    ops: ["insert", "insert", "search", "startsWith", "startsWith"],
    args: ["hello", "world", "hell", "wor", "xyz"],
    expected: [undefined, undefined, false, true, false],
  },
  {
    name: "Single character words and prefixes",
    ops: ["insert", "search", "startsWith", "search"],
    args: ["a", "a", "a", "ab"],
    expected: [undefined, true, true, false],
  },
  {
    name: "Overlapping prefix chain ('a' -> 'ab' -> 'abc')",
    ops: ["insert", "insert", "insert", "search", "search", "search", "startsWith"],
    args: ["abc", "ab", "a", "a", "ab", "abc", "abcd"],
    expected: [undefined, undefined, undefined, true, true, true, false],
  },
  {
    name: "Empty trie queries before any insertion",
    ops: ["search", "startsWith"],
    args: ["test", "t"],
    expected: [false, false],
  },
];

console.table(
  testCases.map(({ name, ops, args, expected }) => {
    const start = performance.now();
    const trie = new Trie();
    const actual = ops.map((op, i) => trie[op](args[i]));
    const elapsedMs = (performance.now() - start).toFixed(4);
    const passed = actual.every((val, idx) => val === expected[idx]);

    return {
      Scenario: name,
      Operations: ops.length,
      Expected: JSON.stringify(expected),
      Actual: JSON.stringify(actual),
      TimeMs: elapsedMs,
      Passed: passed ? "PASS" : "FAIL",
    };
  })
);
