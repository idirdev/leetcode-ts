/**
 * #70 Climbing Stairs (Easy)
 *
 * You are climbing a staircase. It takes n steps to reach the top.
 * Each time you can either climb 1 or 2 steps.
 * In how many distinct ways can you climb to the top?
 *
 * This is essentially the Fibonacci sequence.
 * Time: O(n)  |  Space: O(1)
 */
export function climbStairs(n: number): number {
  if (n <= 2) return n;

  let prev2 = 1; // ways to reach step n-2
  let prev1 = 2; // ways to reach step n-1

  for (let i = 3; i <= n; i++) {
    const current = prev1 + prev2;
    prev2 = prev1;
    prev1 = current;
  }

  return prev1;
}

/**
 * Memoized recursive version for clarity.
 * Time: O(n)  |  Space: O(n)
 */
export function climbStairsMemo(n: number): number {
  const memo = new Map<number, number>();

  function dp(step: number): number {
    if (step <= 2) return step;
    if (memo.has(step)) return memo.get(step)!;

    const result = dp(step - 1) + dp(step - 2);
    memo.set(step, result);
    return result;
  }

  return dp(n);
}

// Example: climbStairs(5) => 8
// Ways: [1+1+1+1+1, 1+1+1+2, 1+1+2+1, 1+2+1+1, 2+1+1+1, 1+2+2, 2+1+2, 2+2+1]
