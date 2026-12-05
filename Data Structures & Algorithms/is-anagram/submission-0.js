class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let arr = new Array(26).fill(0);
        for(let c of s){
            arr[c.charCodeAt(0)-97] += 1
        }
        for(let c of t){
            if(arr[c.charCodeAt(0)-97]<=0) return false;
            arr[c.charCodeAt(0)-97] -= 1
        }
        return arr.filter((n) => n!=0).length === 0
    }
}
