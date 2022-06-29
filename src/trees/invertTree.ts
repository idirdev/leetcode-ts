import { TreeNode } from "../utils/TreeNode";

/**
 * #226 Invert Binary Tree (Easy)
 *
 * Given the root of a binary tree, invert the tree, and return its root.
 * Inverting means swapping left and right children at every node.
 *
 * Time: O(n)  |  Space: O(h) where h = tree height
 */
export function invertTree(root: TreeNode | null): TreeNode | null {
  if (root === null) return null;

  // Swap left and right subtrees
  const temp = root.left;
  root.left = root.right;
  root.right = temp;

  // Recursively invert children
  invertTree(root.left);
  invertTree(root.right);

  return root;
}

/**
 * Iterative version using BFS.
 * Time: O(n)  |  Space: O(w) where w = max width
 */
export function invertTreeIterative(root: TreeNode | null): TreeNode | null {
  if (root === null) return null;

  const queue: TreeNode[] = [root];

  while (queue.length > 0) {
    const node = queue.shift()!;

    // Swap children
    const temp = node.left;
    node.left = node.right;
    node.right = temp;

    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }

  return root;
}

// Example: invertTree([4,2,7,1,3,6,9]) => [4,7,2,9,6,3,1]
