### Day 98: Implement Trie (Prefix Tree)

A trie (pronounced "try") or prefix tree is a tree data structure used to efficiently store and retrieve keys in a dataset of strings. Applications include autocomplete and spellchecking.

Implement the `Trie` class:

- `Trie()` initializes the trie object.
- `void insert(String word)` inserts the string `word` into the trie.
- `boolean search(String word)` returns `true` if `word` was inserted before, and `false` otherwise.
- `boolean startsWith(String prefix)` returns `true` if a previously inserted word has the prefix `prefix`, and `false` otherwise.

**Crucial Requirement:** Storing words in a flat array needs $O(N \cdot L)$ scanning for prefix queries, and a `Set` gives $O(L)$ exact lookup but degrades to $O(N \cdot L)$ for `startsWith`. Build a 26-branch prefix tree (fixed `Array(26)` nodes or compact `Object`/`Map` children) so `insert`, `search`, and `startsWith` all run in strict $O(L)$ time and $O(1)$ auxiliary space per operation.

**Examples**

```javascript
const trie = new Trie();
trie.insert("apple");
trie.search("apple");   // true
trie.search("app");     // false (only a prefix, not marked as end-of-word)
trie.startsWith("app"); // true
trie.insert("app");
trie.search("app");     // true (now marked as end-of-word)
```

**Constraints**

- `1 <= word.length, prefix.length <= 2000`
- `word` and `prefix` consist only of lowercase English letters (`'a'`-`'z'`).
- At most $3 \times 10^4$ calls in total to `insert`, `search`, and `startsWith`.
- **Time Complexity:** $O(L)$ per operation, where $L$ is the length of `word` or `prefix`.
- **Space Complexity:** $O(T)$ total, where $T$ is the number of shared prefix nodes across all inserted words.

**Starter Code**

```javascript
class TrieNode {
  constructor() {
    // Initialize child pointers and end-of-word flag
  }
}

class Trie {
  constructor() {
    // Initialize root TrieNode
  }

  /**
   * @param {string} word
   * @return {void}
   */
  insert(word) {
    // Write your code here
  }

  /**
   * @param {string} word
   * @return {boolean}
   */
  search(word) {
    // Write your code here
  }

  /**
   * @param {string} prefix
   * @return {boolean}
   */
  startsWith(prefix) {
    // Write your code here
  }
}
```

---

**Hints**

1. Each `TrieNode` needs a child mapping (`new Array(26).fill(null)` indexed by `charCodeAt(i) - 97`, or `Object.create(null)`) and a boolean `isEnd` flag that separates a complete word from a mere prefix.
2. `search` and `startsWith` walk the same path. Write one helper (for example `_findNode(str)`) that returns the last node or `null`.
3. `search` returns `node !== null && node.isEnd`; `startsWith` returns `node !== null`.
4. A fixed `Array(26)` with `charCodeAt(i) - 97` avoids a string-key hash lookup per character and keeps node shapes predictable in V8.
