import { ListNode } from "../utils/ListNode";

/**
 * #21 Merge Two Sorted Lists (Easy)
 *
 * Merge two sorted linked lists and return it as a sorted list.
 * The list should be made by splicing together the nodes of the first two lists.
 *
 * Time: O(n + m)  |  Space: O(1)
 */
export function mergeTwoLists(
  list1: ListNode | null,
  list2: ListNode | null
): ListNode | null {
  // Sentinel node simplifies edge cases
  const sentinel = new ListNode(-1);
  let current = sentinel;

  while (list1 !== null && list2 !== null) {
    if (list1.val <= list2.val) {
      current.next = list1;
      list1 = list1.next;
    } else {
      current.next = list2;
      list2 = list2.next;
    }
    current = current.next;
  }

  // Attach remaining nodes
  current.next = list1 ?? list2;

  return sentinel.next;
}

// Example: mergeTwoLists([1,2,4], [1,3,4]) => [1,1,2,3,4,4]
