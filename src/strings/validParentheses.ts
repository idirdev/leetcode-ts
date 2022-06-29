/**
 * #20 Valid Parentheses (Easy)
 *
 * Given a string s containing just the characters '(', ')', '{', '}', '[' and ']',
 * determine if the input string is valid.
 *
 * An input string is valid if:
 *   - Open brackets are closed by the same type of brackets.
 *   - Open brackets are closed in the correct order.
 *   - Every close bracket has a corresponding open bracket of the same type.
 *
 * Time: O(n)  |  Space: O(n)
 */
export function isValid(s: string): boolean {
  const stack: string[] = [];
  const pairs: Record<string, string> = {
    ")": "(",
    "}": "{",
    "]": "[",
  };

  for (const char of s) {
    if (char === "(" || char === "{" || char === "[") {
      stack.push(char);
    } else {
      const expected = pairs[char];
      if (stack.length === 0 || stack.pop() !== expected) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

// Example: isValid("({[]})") => true
// Example: isValid("([)]")  => false
