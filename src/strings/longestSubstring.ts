/**
 * #3 Longest Substring Without Repeating Characters (Medium)
 *
 * Given a string s, find the length of the longest substring
 * without repeating characters.
 *
 * Uses sliding window technique.
 * Time: O(n)  |  Space: O(min(n, charset))
 */
export function lengthOfLongestSubstring(s: string): number {
  const charIndex = new Map<string, number>();
  let maxLen = 0;
  let left = 0;

  for (let right = 0; right < s.length; right++) {
    const char = s[right];

    // If character was seen and is within current window, shrink from left
    if (charIndex.has(char) && charIndex.get(char)! >= left) {
      left = charIndex.get(char)! + 1;
    }

    charIndex.set(char, right);
    maxLen = Math.max(maxLen, right - left + 1);
  }

  return maxLen;
}

// Example: lengthOfLongestSubstring("abcabcbb") => 3  ("abc")
// Example: lengthOfLongestSubstring("pwwkew")   => 3  ("wke")
