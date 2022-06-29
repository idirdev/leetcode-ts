/**
 * #322 Coin Change (Medium)
 *
 * Given an integer array coins representing coin denominations and an
 * integer amount, return the fewest number of coins needed to make up
 * that amount. If that amount cannot be made up, return -1.
 *
 * Bottom-up dynamic programming.
 * Time: O(amount * coins.length)  |  Space: O(amount)
 */
export function coinChange(coins: number[], amount: number): number {
  // dp[i] = minimum coins needed to make amount i
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;

  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (coin <= i && dp[i - coin] !== Infinity) {
        dp[i] = Math.min(dp[i], dp[i - coin] + 1);
      }
    }
  }

  return dp[amount] === Infinity ? -1 : dp[amount];
}

/**
 * Returns the actual coins used, not just the count.
 * Time: O(amount * coins.length)  |  Space: O(amount)
 */
export function coinChangeCoins(coins: number[], amount: number): number[] | null {
  const dp = new Array(amount + 1).fill(Infinity);
  const parent = new Array<number>(amount + 1).fill(-1);
  dp[0] = 0;

  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (coin <= i && dp[i - coin] + 1 < dp[i]) {
        dp[i] = dp[i - coin] + 1;
        parent[i] = coin;
      }
    }
  }

  if (dp[amount] === Infinity) return null;

  // Reconstruct the coins used
  const result: number[] = [];
  let remaining = amount;
  while (remaining > 0) {
    result.push(parent[remaining]);
    remaining -= parent[remaining];
  }

  return result;
}

// Example: coinChange([1, 5, 10, 25], 36) => 3  (25 + 10 + 1)
