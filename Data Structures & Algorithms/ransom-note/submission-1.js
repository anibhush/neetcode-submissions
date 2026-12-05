class Solution {
    /**
     * @param {string} ransomNote
     * @param {string} magazine
     * @return {boolean}
     */
    canConstruct(ransomNote, magazine) {
        const arr = new Array(26).fill(0);
        for(let i=0; i<magazine.length; i++){
            arr[magazine[i].charCodeAt(0)-97] += 1 
        }
        for(let i=0; i<ransomNote.length; i++){
            let index = ransomNote[i].charCodeAt(0)-97;
            arr[index] -= 1 
            if(arr[index]<0) return false
        }
        return true;
    }
}
