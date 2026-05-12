/**
 * Valid Parentheses
 * @param {string} s - string containing only '(', ')', '{', '}', '[', ']'
 * @return {boolean} true if valid, false otherwise
 */
function isValidParentheses(s) {
  const stack = [];
  const pairs = {
    '(': ')',
    '{': '}',
    '[': ']'
  };

  for (let i = 0; i < s.length; i++) {
    const char = s[i];

    if (pairs[char]) {
      // It's an opening bracket → push onto stack
      stack.push(char);
    } else {
      // It's a closing bracket
      if (stack.length === 0) return false; // nothing to match
      const last = stack.pop();
      if (pairs[last] !== char) return false; // mismatched type
    }
  }

  // If stack is empty, all brackets matched correctly
  return stack.length === 0;
}

// ---------- Test Cases (console.log output) ----------
console.log('Test 1: "()" →', isValidParentheses("()"));           // true
console.log('Test 2: "()[]{}" →', isValidParentheses("()[]{}"));   // true
console.log('Test 3: "(]" →', isValidParentheses("(]"));           // false
console.log('Test 4: "([)]" →', isValidParentheses("([)]"));       // false
console.log('Test 5: "{[]}" →', isValidParentheses("{[]}"));       // true