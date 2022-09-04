import { describe, it, expect } from "vitest";
import { twoSum } from "./arrays/twoSum";
import { maxSubArray, maxSubArrayRange } from "./arrays/maxSubarray";
import { merge } from "./arrays/mergeIntervals";
import { productExceptSelf } from "./arrays/productExceptSelf";
import { isValid } from "./strings/validParentheses";
import { lengthOfLongestSubstring } from "./strings/longestSubstring";
import { groupAnagrams } from "./strings/groupAnagrams";
import { reverseList, reverseListRecursive } from "./linked-lists/reverseList";
import { mergeTwoLists } from "./linked-lists/mergeTwoLists";
import { hasCycle } from "./linked-lists/hasCycle";
import { maxDepth } from "./trees/maxDepth";
import { invertTree } from "./trees/invertTree";
import { climbStairs } from "./dynamic/climbStairs";
import { coinChange } from "./dynamic/coinChange";
import { longestCommonSubsequence } from "./dynamic/longestCommonSubsequence";
import { ListNode } from "./utils/ListNode";
import { TreeNode } from "./utils/TreeNode";

// ============ Arrays ============
describe("twoSum", () => {
  it("finds two indices that sum to target", () => {
    expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
  });
  it("handles middle elements", () => {
    expect(twoSum([3, 2, 4], 6)).toEqual([1, 2]);
  });
  it("handles duplicate values", () => {
    expect(twoSum([3, 3], 6)).toEqual([0, 1]);
  });
});

describe("maxSubArray", () => {
  it("classic case", () => {
    expect(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])).toBe(6);
  });
  it("all positive", () => {
    expect(maxSubArray([1, 2, 3, 4])).toBe(10);
  });
  it("single negative", () => {
    expect(maxSubArray([-3])).toBe(-3);
  });
  it("all negative picks least negative", () => {
    expect(maxSubArray([-3, -1, -2])).toBe(-1);
  });
});

describe("mergeIntervals", () => {
  it("merges overlapping intervals", () => {
    expect(merge([[1,3],[2,6],[8,10],[15,18]])).toEqual([[1,6],[8,10],[15,18]]);
  });
  it("merges touching intervals", () => {
    expect(merge([[1,4],[4,5]])).toEqual([[1,5]]);
  });
  it("no overlap returns same", () => {
    expect(merge([[1,2],[3,4]])).toEqual([[1,2],[3,4]]);
  });
});

describe("productExceptSelf", () => {
  it("basic case", () => {
    expect(productExceptSelf([1,2,3,4])).toEqual([24,12,8,6]);
  });
  it("with zero", () => {
    expect(productExceptSelf([0,1,2,3])).toEqual([6,0,0,0]);
  });
});

// ============ Strings ============
describe("isValid (parentheses)", () => {
  it("valid nested brackets", () => {
    expect(isValid("()[]{}")).toBe(true);
    expect(isValid("({[]})")).toBe(true);
  });
  it("invalid ordering", () => {
    expect(isValid("([)]")).toBe(false);
  });
  it("empty string is valid", () => {
    expect(isValid("")).toBe(true);
  });
  it("unmatched open bracket", () => {
    expect(isValid("{")).toBe(false);
  });
});

describe("lengthOfLongestSubstring", () => {
  it("classic abcabcbb", () => {
    expect(lengthOfLongestSubstring("abcabcbb")).toBe(3);
  });
  it("all same chars", () => {
    expect(lengthOfLongestSubstring("bbbbb")).toBe(1);
  });
  it("empty string", () => {
    expect(lengthOfLongestSubstring("")).toBe(0);
  });
  it("no repeats", () => {
    expect(lengthOfLongestSubstring("abcdef")).toBe(6);
  });
});

describe("groupAnagrams", () => {
  it("groups anagrams correctly", () => {
    const result = groupAnagrams(["eat","tea","tan","ate","nat","bat"]);
    expect(result.length).toBe(3);
    const sorted = result.map(g => [...g].sort()).sort((a, b) => a.join("").localeCompare(b.join("")));
    expect(sorted.find(g => g.includes("bat"))).toBeDefined();
  });
  it("single word", () => {
    expect(groupAnagrams(["a"])).toEqual([["a"]]);
  });
});

// ============ Linked Lists ============
describe("reverseList", () => {
  it("reverses a list iteratively", () => {
    const head = ListNode.fromArray([1,2,3,4,5]);
    expect(ListNode.toArray(reverseList(head))).toEqual([5,4,3,2,1]);
  });
  it("reverses a list recursively", () => {
    const head = ListNode.fromArray([1,2,3]);
    expect(ListNode.toArray(reverseListRecursive(head))).toEqual([3,2,1]);
  });
  it("single node", () => {
    const head = ListNode.fromArray([1]);
    expect(ListNode.toArray(reverseList(head))).toEqual([1]);
  });
});

describe("mergeTwoLists", () => {
  it("merges two sorted lists", () => {
    const l1 = ListNode.fromArray([1,2,4]);
    const l2 = ListNode.fromArray([1,3,4]);
    expect(ListNode.toArray(mergeTwoLists(l1, l2))).toEqual([1,1,2,3,4,4]);
  });
  it("empty + list", () => {
    expect(ListNode.toArray(mergeTwoLists(null, ListNode.fromArray([1,2])))).toEqual([1,2]);
  });
});

describe("hasCycle", () => {
  it("detects no cycle", () => {
    const head = ListNode.fromArray([1,2,3]);
    expect(hasCycle(head)).toBe(false);
  });
  it("null list has no cycle", () => {
    expect(hasCycle(null)).toBe(false);
  });
});

// ============ Trees ============
describe("maxDepth", () => {
  it("depth of balanced tree", () => {
    const root = TreeNode.fromArray([3,9,20,null,null,15,7]);
    expect(maxDepth(root)).toBe(3);
  });
  it("single node", () => {
    expect(maxDepth(new TreeNode(1))).toBe(1);
  });
  it("null tree", () => {
    expect(maxDepth(null)).toBe(0);
  });
});

describe("invertTree", () => {
  it("inverts a binary tree", () => {
    const root = TreeNode.fromArray([4,2,7,1,3,6,9]);
    const inverted = invertTree(root);
    expect(TreeNode.toArray(inverted)).toEqual([4,7,2,9,6,3,1]);
  });
  it("null returns null", () => {
    expect(invertTree(null)).toBe(null);
  });
});

// ============ Dynamic Programming ============
describe("climbStairs", () => {
  it("n=1 -> 1 way", () => {
    expect(climbStairs(1)).toBe(1);
  });
  it("n=2 -> 2 ways", () => {
    expect(climbStairs(2)).toBe(2);
  });
  it("n=5 -> 8 ways", () => {
    expect(climbStairs(5)).toBe(8);
  });
  it("n=10 -> 89 ways", () => {
    expect(climbStairs(10)).toBe(89);
  });
});

describe("coinChange", () => {
  it("basic case", () => {
    expect(coinChange([1,5,11], 15)).toBe(3);
  });
  it("impossible amount returns -1", () => {
    expect(coinChange([2], 3)).toBe(-1);
  });
  it("amount 0 requires 0 coins", () => {
    expect(coinChange([1,2,5], 0)).toBe(0);
  });
});

describe("longestCommonSubsequence", () => {
  it("classic abcde vs ace", () => {
    expect(longestCommonSubsequence("abcde", "ace")).toBe(3);
  });
  it("abc vs abc is 3", () => {
    expect(longestCommonSubsequence("abc", "abc")).toBe(3);
  });
  it("abc vs def is 0", () => {
    expect(longestCommonSubsequence("abc", "def")).toBe(0);
  });
});
