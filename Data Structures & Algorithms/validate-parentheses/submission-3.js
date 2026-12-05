class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
  const complement = {
    "]": "[",
    "}": "{",
    ")": "(",
  };
  const arr = [];
  for (const c of s) {
    if (complement[c]) {
      if (arr.pop() !== complement[c]) {
        return false;
      }
    } else {
      arr.push(c);
    }
  }
  return arr.length === 0;
}
}
