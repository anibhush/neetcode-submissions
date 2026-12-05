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
  const strArr = [...s.split("")];
  const arr = [];
  for (const c of strArr) {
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
