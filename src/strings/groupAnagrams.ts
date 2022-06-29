/**
 * #49 Group Anagrams (Medium)
 *
 * Given an array of strings strs, group the anagrams together.
 * An anagram is a word formed by rearranging the letters of another word,
 * using all the original letters exactly once.
 *
 * Time: O(n * k log k) where n = strs.length, k = max string length
 * Space: O(n * k)
 */
export function groupAnagrams(strs: string[]): string[][] {
  const map = new Map<string, string[]>();

  for (const str of strs) {
    // Sort characters to create a canonical key for anagram groups
    const key = str.split("").sort().join("");

    if (!map.has(key)) {
      map.set(key, []);
    }
    map.get(key)!.push(str);
  }

  return Array.from(map.values());
}

/**
 * Alternative using character frequency count (avoids sorting).
 * Time: O(n * k) where k = max string length
 */
export function groupAnagramsOptimal(strs: string[]): string[][] {
  const map = new Map<string, string[]>();

  for (const str of strs) {
    // Build a frequency key: "a2b1c3..." style
    const counts = new Array(26).fill(0);
    for (const char of str) {
      counts[char.charCodeAt(0) - 97]++;
    }
    const key = counts.join("#");

    if (!map.has(key)) {
      map.set(key, []);
    }
    map.get(key)!.push(str);
  }

  return Array.from(map.values());
}

// Example: groupAnagrams(["eat","tea","tan","ate","nat","bat"])
//   => [["eat","tea","ate"], ["tan","nat"], ["bat"]]
