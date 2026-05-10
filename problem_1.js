function isValidParentheses(str) {
  const stack = [];
  const pairs = {
    '(': ')',
    '{': '}',
    '[': ']'
  };

  for (let char of str) {
   
    if (pairs[char]) {
      stack.push(char);
    } else {
    
      const last = stack.pop();
      if (pairs[last] !== char) {
        return false;
      }
    }
  }

  
  return stack.length === 0;
}

// Test cases
console.log(isValidParentheses("()"));       
console.log(isValidParentheses("([)]"));     
console.log(isValidParentheses("{[]}"));     