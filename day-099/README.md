### Day 99: Word Search II

Given an `m x n` `board` of characters and a list of strings `words`, return all words on the board.

Each word must be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same letter cell may not be used more than once in a word.

**Crucial Requirement:** Running a separate grid DFS for every word in `words` takes $O(W \cdot M \cdot N \cdot 4^L)$ time and fails on large dictionaries with shared prefixes (`["aaaaaaa", "aaaaaaab", ...]`). Instead, insert all words into a Trie so a single DFS traversal searches for all dictionary words simultaneously, and apply leaf-node pruning (deleting matched words and dead Trie branches on the fly) to solve this in $O(M \cdot N \cdot 4^L)$ worst-case time and $O(\sum L_i)$ auxiliary space.

**Examples**

```javascript
// Example 1:
findWords(
  [
    ["o", "a", "a", "n"],
    ["e", "t", "a", "e"],
    ["i", "h", "k", "r"],
    ["i", "f", "l", "v"],
  ],
  ["oath", "pea", "eat", "rain"]
);
// Output: ["oath", "eat"] (order of returned words does not matter)

// Example 2:
findWords(
  [
    ["a", "b"],
    ["c", "d"],
  ],
  ["abcb"]
);
// Output: []
// Explanation: Cell 'b' cannot be reused twice in the same path.

// Example 3:
findWords([["a"]], ["a", "b"]);
// Output: ["a"]
```

**Constraints**

- `m == board.length`
- `n == board[i].length`
- `1 <= m, n <= 12`
- `board[i][j]` is a lowercase English letter.
- `1 <= words.length <= 3 * 10^4`
- `1 <= words[i].length <= 10`
- `words[i]` consists of lowercase English letters.
- All the strings of `words` are unique.
- **Time Complexity:** $O(M \cdot N \cdot 4^L)$ where $L \le 10$ is max word length, dramatically accelerated by Trie pruning.
- **Auxiliary Space Complexity:** $O(\sum L_i)$ for storing the Trie nodes plus $O(L)$ recursion stack depth.

**Starter Code**

```javascript
/**
 * @param {character[][]} board
 * @param {string[]} words
 * @return {string[]}
 */
function findWords(board, words) {
  // Write your code here
}
```

---

**Hints**

1. **Store full words on terminal Trie nodes.** Instead of a boolean `isEnd = true`, store `node.word = word` at the end of each inserted word. When the grid DFS hits `nextNode.word !== null`, push it into the results and set `nextNode.word = null`. This prevents duplicate results without a `Set`.
2. **In-place visited marking (`'#'`).** Save `const char = board[r][c];`, overwrite `board[r][c] = '#'`, explore the 4 neighbors (`[r+1, c]`, `[r-1, c]`, `[r, c+1]`, `[r, c-1]`), and restore `board[r][c] = char` when backtracking.
3. **Dynamic Trie leaf pruning.** On dense boards (like a grid of all `'a'`s), once a word is found and its Trie branch has no remaining children, delete it from its parent so already-discovered paths are never re-explored:

```javascript
if (nextNode.childCount === 0 && nextNode.word === null) {
  delete node.children[char];
  node.childCount--;
}
```
