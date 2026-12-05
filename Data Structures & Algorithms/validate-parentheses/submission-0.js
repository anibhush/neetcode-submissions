class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
  const complement = {
    ")": "(",
    "}": "{",
    "]": "[",
  };
  let arr = [];
  [...s.split("")].forEach((c) => {
    if (arr.length > 0 && arr[arr.length - 1] === complement[c]) {
      arr.pop();
    } else {
      arr.push(c);
    }
  });
  if (arr.length === 0) return true;
  return false;
}
}
