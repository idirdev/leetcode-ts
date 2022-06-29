/**
 * #53 Maximum Subarray (Medium)
 *
 * Given an integer array nums, find the subarray with the
 * largest sum, and return its sum.
 *
 * Uses Kadane's Algorithm.
 * Time: O(n)  |  Space: O(1)
 */
export function maxSubArray(nums: number[]): number {
  if (nums.length === 0) throw new Error("Array must not be empty");

  let maxSum = nums[0];
  let currentSum = nums[0];

  for (let i = 1; i < nums.length; i++) {
    // Either extend the current subarray or start fresh at nums[i]
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum;
}

/**
 * Bonus: returns the actual subarray, not just the sum.
 */
export function maxSubArrayRange(nums: number[]): { sum: number; start: number; end: number } {
  if (nums.length === 0) throw new Error("Array must not be empty");

  let maxSum = nums[0];
  let currentSum = nums[0];
  let start = 0;
  let end = 0;
  let tempStart = 0;

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > currentSum + nums[i]) {
      currentSum = nums[i];
      tempStart = i;
    } else {
      currentSum += nums[i];
    }

    if (currentSum > maxSum) {
      maxSum = currentSum;
      start = tempStart;
      end = i;
    }
  }

  return { sum: maxSum, start, end };
}

// Example: maxSubArray([-2,1,-3,4,-1,2,1,-5,4]) => 6  (subarray [4,-1,2,1])
