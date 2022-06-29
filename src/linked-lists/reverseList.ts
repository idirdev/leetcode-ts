import { ListNode } from "../utils/ListNode";

/**
 * #206 Reverse Linked List (Easy)
 *
 * Given the head of a singly linked list, reverse the list,
 * and return the reversed list.
 *
 * Time: O(n)  |  Space: O(1)
 */
export function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null;
  let current = head;

  while (current !== null) {
    const next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }

  return prev;
}

/**
 * Recursive version.
 * Time: O(n)  |  Space: O(n) stack
 */
export function reverseListRecursive(head: ListNode | null): ListNode | null {
  if (head === null || head.next === null) {
    return head;
  }

  const newHead = reverseListRecursive(head.next);
  head.next.next = head;
  head.next = null;

  return newHead;
}

// Example: reverseList([1,2,3,4,5]) => [5,4,3,2,1]
