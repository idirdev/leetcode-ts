/**
 * #238 Product of Array Except Self (Medium)
 *
 * Given an integer array nums, return an array answer such that answer[i]
 * is equal to the product of all the elements of nums except nums[i].
 * Must run in O(n) time without using division.
 *
 * Time: O(n)  |  Space: O(1) extra (output array not counted)
 */
export function productExceptSelf(nums: number[]): number[] {
  const n = nums.length;
  const result = new Array<number>(n);

  // First pass: result[i] = product of all elements to the left of i
  result[0] = 1;
  for (let i = 1; i < n; i++) {
    result[i] = result[i - 1] * nums[i - 1];
  }

  // Second pass: multiply by product of all elements to the right of i
  let rightProduct = 1;
  for (let i = n - 1; i >= 0; i--) {
    result[i] *= rightProduct;
    rightProduct *= nums[i];
  }

  return result;
}

// Example: productExceptSelf([1,2,3,4]) => [24,12,8,6]
