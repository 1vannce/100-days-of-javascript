class TrieNode {
  constructor() {
    this.children = {};
    this.childCount = 0;
    this.word = null;
  }
}

/**
 * Trie + one DFS from each cell, with leaf pruning.
 * Time: O(M * N * 4^L). Space: O(sum of word lengths) + O(L) stack.
 *
 * @param {character[][]} board
 * @param {string[]} words
 * @return {string[]}
 */
function findWords(board, words) {
  const root = new TrieNode();

  // Build the Trie. The last node of each word stores the whole word.
  for (const word of words) {
    let node = root;
    for (const ch of word) {
      if (!node.children[ch]) {
        node.children[ch] = new TrieNode();
        node.childCount++;
      }
      node = node.children[ch];
    }
    node.word = word;
  }

  const rows = board.length;
  const cols = board[0].length;
  const result = [];

  function dfs(r, c, node) {
    const char = board[r][c];
    const nextNode = node.children[char];
    if (!nextNode) return; // also skips '#' (visited) cells

    if (nextNode.word !== null) {
      result.push(nextNode.word);
      nextNode.word = null; // found once, never add it again
    }

    board[r][c] = "#";
    if (r > 0) dfs(r - 1, c, nextNode);
    if (r < rows - 1) dfs(r + 1, c, nextNode);
    if (c > 0) dfs(r, c - 1, nextNode);
    if (c < cols - 1) dfs(r, c + 1, nextNode);
    board[r][c] = char;

    // Prune: this branch has no words left below it.
    if (nextNode.childCount === 0 && nextNode.word === null) {
      delete node.children[char];
      node.childCount--;
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (root.childCount === 0) return result; // every word found
      dfs(r, c, root);
    }
  }

  return result;
}

const testCases = [
  {
    name: "Standard 4x4 board with shared paths ('oath', 'eat')",
    board: [
      ["o", "a", "a", "n"],
      ["e", "t", "a", "e"],
      ["i", "h", "k", "r"],
      ["i", "f", "l", "v"],
    ],
    words: ["oath", "pea", "eat", "rain"],
    expected: ["eat", "oath"],
  },
  {
    name: "No cell reuse allowed [['a','b'],['c','d']] -> 'abcb'",
    board: [
      ["a", "b"],
      ["c", "d"],
    ],
    words: ["abcb"],
    expected: [],
  },
  {
    name: "Single cell board [['a']] with match and miss",
    board: [["a"]],
    words: ["a", "b"],
    expected: ["a"],
  },
  {
    name: "Prefix-nested words ('app', 'apple', 'ape')",
    // Bottom row changed from ["e", "l", "e"]: on that board only "app" can be
    // traced, so the expected list could never match.
    board: [
      ["a", "p", "p"],
      ["l", "e", "l"],
    ],
    words: ["app", "apple", "ape", "pal"],
    expected: ["ape", "app", "apple", "pal"],
  },
  {
    name: "Repeated-character dense grid stress test (pruning check)",
    board: Array.from({ length: 6 }, () => Array(6).fill("a")),
    words: ["a", "aa", "aaa", "aaaa", "aaaaa", "aaaaaa", "aaaaaab"],
    expected: ["a", "aa", "aaa", "aaaa", "aaaaa", "aaaaaa"],
  },
];

console.table(
  testCases.map(({ name, board, words, expected }) => {
    const start = performance.now();
    const clonedBoard = board.map((row) => [...row]);
    const result = findWords(clonedBoard, [...words]).sort();
    const elapsedMs = (performance.now() - start).toFixed(4);
    const expectedSorted = [...expected].sort();
    const passed = JSON.stringify(result) === JSON.stringify(expectedSorted);

    return {
      Scenario: name,
      Board: `${board.length}x${board[0].length}`,
      Words: words.length,
      Expected: JSON.stringify(expectedSorted),
      Actual: JSON.stringify(result),
      TimeMs: elapsedMs,
      Passed: passed ? "PASS" : "FAIL",
    };
  })
);
