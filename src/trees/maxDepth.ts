import { TreeNode } from "../utils/TreeNode";

/**
 * #104 Maximum Depth of Binary Tree (Easy)
 *
 * Given the root of a binary tree, return its maximum depth.
 * Maximum depth is the number of nodes along the longest path
 * from the root node down to the farthest leaf node.
 *
 * Time: O(n)  |  Space: O(h) where h = tree height
 */
export function maxDepth(root: TreeNode | null): number {
  if (root === null) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

/**
 * Iterative BFS version using level-order traversal.
 * Time: O(n)  |  Space: O(w) where w = max width of tree
 */
export function maxDepthBFS(root: TreeNode | null): number {
  if (root === null) return 0;

  let depth = 0;
  const queue: TreeNode[] = [root];

  while (queue.length > 0) {
    const levelSize = queue.length;
    depth++;

    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift()!;
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }

  return depth;
}

// Example: maxDepth([3,9,20,null,null,15,7]) => 3
