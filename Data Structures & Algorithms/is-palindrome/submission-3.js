class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let i = 0; 
        let j = s.length - 1;

        const isAlphanumeric = (char) => {
            const code = char.charCodeAt(0);
            return (code >= 97 && code <= 122) || // a-z
                   (code >= 65 && code <= 90)  || // A-Z
                   (code >= 48 && code <= 57);   // 0-9
        };

        while (i < j) {
            while (i < j && !isAlphanumeric(s[i])) {
                i++;
            }
            while (i < j && !isAlphanumeric(s[j])) {
                j--;
            }

            if (s[i].toLowerCase() !== s[j].toLowerCase()) {
                return false;
            }
            
            i++;
            j--;
        }
        return true;
    }
}
