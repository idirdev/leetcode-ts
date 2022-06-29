import { TreeNode } from "../utils/TreeNode";

/**
 * #102 Binary Tree Level Order Traversal (Medium)
 *
 * Given the root of a binary tree, return the level order traversal
 * of its nodes' values (i.e., from left to right, level by level).
 *
 * Time: O(n)  |  Space: O(n)
 */
export function levelOrder(root: TreeNode | null): number[][] {
  if (root === null) return [];

  const result: number[][] = [];
  const queue: TreeNode[] = [root];

  while (queue.length > 0) {
    const levelSize = queue.length;
    const level: number[] = [];

    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift()!;
      level.push(node.val);

      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }

    result.push(level);
  }

  return result;
}

/**
 * Recursive DFS version.
 * Time: O(n)  |  Space: O(n)
 */
export function levelOrderDFS(root: TreeNode | null): number[][] {
  const result: number[][] = [];

  function dfs(node: TreeNode | null, depth: number): void {
    if (node === null) return;

    // Create new level array if needed
    if (result.length === depth) {
      result.push([]);
    }

    result[depth].push(node.val);
    dfs(node.left, depth + 1);
    dfs(node.right, depth + 1);
  }

  dfs(root, 0);
  return result;
}

// Example: levelOrder([3,9,20,null,null,15,7]) => [[3],[9,20],[15,7]]
