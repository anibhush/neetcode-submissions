class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        
  let l = s.length - 1,
    i = 0;
  while (i < l) {
    while (
      i < l &&
      !(
        (s[i] >= "a" && s[i] <= "z") ||
        (s[i] >= "A" && s[i] <= "Z") ||
        (s[i] >= "0" && s[i] <= "9")
      )
    ) {
      i++;
    }
    while (
      i < l &&
      !(
        (s[l] >= "a" && s[l] <= "z") ||
        (s[l] >= "A" && s[l] <= "Z") ||
        (s[l] >= "0" && s[l] <= "9")
      )
    ) {
      l--;
    }

    if (s[i].toLowerCase() !== s[l].toLowerCase()) {
      return false;
    }
    i++;
    l--;
  }
  return true;

    }
}
