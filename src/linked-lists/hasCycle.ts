import { ListNode } from "../utils/ListNode";

/**
 * #141 Linked List Cycle (Easy)
 *
 * Given head, the head of a linked list, determine if the linked list has a cycle.
 * Uses Floyd's tortoise and hare algorithm.
 *
 * Time: O(n)  |  Space: O(1)
 */
export function hasCycle(head: ListNode | null): boolean {
  if (head === null || head.next === null) return false;

  let slow: ListNode | null = head;
  let fast: ListNode | null = head.next;

  while (slow !== fast) {
    if (fast === null || fast.next === null) {
      return false;
    }
    slow = slow!.next;
    fast = fast.next.next;
  }

  return true;
}

/**
 * #142 Linked List Cycle II (Medium)
 *
 * Returns the node where the cycle begins, or null if no cycle.
 * Time: O(n)  |  Space: O(1)
 */
export function detectCycle(head: ListNode | null): ListNode | null {
  if (head === null || head.next === null) return null;

  let slow: ListNode | null = head;
  let fast: ListNode | null = head;

  // Phase 1: Detect cycle using Floyd's algorithm
  while (fast !== null && fast.next !== null) {
    slow = slow!.next;
    fast = fast.next.next;
    if (slow === fast) break;
  }

  if (fast === null || fast.next === null) return null;

  // Phase 2: Find the start of the cycle
  slow = head;
  while (slow !== fast) {
    slow = slow!.next;
    fast = fast!.next;
  }

  return slow;
}
