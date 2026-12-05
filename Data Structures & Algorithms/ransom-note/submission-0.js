class Solution {
    /**
     * @param {string} ransomNote
     * @param {string} magazine
     * @return {boolean}
     */
    canConstruct(ransomNote, magazine) {
        const arrM = new Array(26).fill(0);
        const arrR = new Array(26).fill(0);
        for(let i=0; i<magazine.length; i++){
            arrM[magazine[i].charCodeAt(0)-97] += 1 
        }
        for(let i=0; i<ransomNote.length; i++){
            arrR[ransomNote[i].charCodeAt(0)-97] += 1 
        }
        for(let i=0; i<26; i++){
            if(arrR[i]>arrM[i]) return false;
        }
        return true;
    }
}
