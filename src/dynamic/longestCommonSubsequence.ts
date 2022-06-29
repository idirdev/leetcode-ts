/**
 * #1143 Longest Common Subsequence (Medium)
 *
 * Given two strings text1 and text2, return the length of their
 * longest common subsequence. If there is no common subsequence, return 0.
 *
 * A subsequence is a sequence that can be derived from another sequence
 * by deleting some or no elements without changing the order.
 *
 * Time: O(m * n)  |  Space: O(m * n)
 */
export function longestCommonSubsequence(text1: string, text2: string): number {
  const m = text1.length;
  const n = text2.length;

  // dp[i][j] = LCS length of text1[0..i-1] and text2[0..j-1]
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    new Array(n + 1).fill(0)
  );

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  return dp[m][n];
}

/**
 * Space-optimized version using only two rows.
 * Time: O(m * n)  |  Space: O(min(m, n))
 */
export function lcsOptimized(text1: string, text2: string): number {
  // Ensure text2 is the shorter string for space optimization
  if (text1.length < text2.length) {
    [text1, text2] = [text2, text1];
  }

  const n = text2.length;
  let prev = new Array(n + 1).fill(0);
  let curr = new Array(n + 1).fill(0);

  for (let i = 1; i <= text1.length; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        curr[j] = prev[j - 1] + 1;
      } else {
        curr[j] = Math.max(prev[j], curr[j - 1]);
      }
    }
    [prev, curr] = [curr, prev];
    curr.fill(0);
  }

  return prev[n];
}

/**
 * Returns the actual LCS string, not just the length.
 */
export function lcsString(text1: string, text2: string): string {
  const m = text1.length;
  const n = text2.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    new Array(n + 1).fill(0)
  );

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  // Backtrack to find the actual subsequence
  let i = m;
  let j = n;
  const chars: string[] = [];

  while (i > 0 && j > 0) {
    if (text1[i - 1] === text2[j - 1]) {
      chars.push(text1[i - 1]);
      i--;
      j--;
    } else if (dp[i - 1][j] > dp[i][j - 1]) {
      i--;
    } else {
      j--;
    }
  }

  return chars.reverse().join("");
}

// Example: longestCommonSubsequence("abcde", "ace") => 3  ("ace")
