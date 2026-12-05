class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        s = [...s.toLowerCase()].filter((c)=>(c.charCodeAt(0)>=97 && c.charCodeAt(0)<=123) || (c.charCodeAt(0)>=48 && c.charCodeAt(0)<=57));
        console.log(s)
        for(let i=0; i<(s.length/2); i++){
            if(s[i]!==s[s.length-1-i]) return false;
        }
        return true;
    }
}
