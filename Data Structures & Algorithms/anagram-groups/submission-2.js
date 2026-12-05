class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let agmMap = new Map()
        for(const s of strs){
            let arr = new Array(26).fill(0);
            for(let i=0;i<s.length;i++){
                const index = s[i].toLowerCase().charCodeAt(0) - 97;
                arr[index]+=1
            }
            let key = arr.reduce((ac, e, i)=> {
                ac = e!=0? ac+String.fromCharCode(97+i)+e:ac;
                return ac;
            }, '')
            // console.log(s,key)
            const val = agmMap.get(key);
            if(!!val){
                val.push(s);
                agmMap.set(key, val)
            }
            else{
                agmMap.set(key, new Array(s))
            }
        }
        return [...agmMap.values()]
    }
}
