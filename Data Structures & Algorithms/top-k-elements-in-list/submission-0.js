class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let countMap = new Map();
        for (const n of nums){
            countMap.has(n)? countMap.set(n,countMap.get(n)+1) : countMap.set(n,1)
        }
        countMap = new Map([...countMap.entries()].sort((a,b) => b[1]-a[1]))
        return [...countMap.keys()].splice(0,k);
    }
}
