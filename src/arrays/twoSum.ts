/**
 * #1 Two Sum (Easy)
 *
 * Given an array of integers nums and an integer target,
 * return indices of the two numbers such that they add up to target.
 *
 * Time: O(n)  |  Space: O(n)
 */
export function twoSum(nums: number[], target: number): [number, number] {
  const seen = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    const j = seen.get(complement);

    if (j !== undefined) {
      return [j, i];
    }

    seen.set(nums[i], i);
  }

  throw new Error("No two sum solution found");
}

// Example: twoSum([2, 7, 11, 15], 9) => [0, 1]
