class Solution {
    /**
     * @param {number[]} arr
     * @return {number}
     */
    findLucky(arr) {
    
        let ans = -1;
        let map = new Map();
        for(let i=0; i<arr.length; i++){
            if(map.has(arr[i])){
                map.set(arr[i], map.get(arr[i])+1)
            }
            else {
                  map.set(arr[i], 1)
            }
        }
        for(const [k,v] of map){
                // console.log(k,v,ans)
                if(k===v){
                    ans = Math.max(ans, k)
                }
            }
        return ans
    }
}
