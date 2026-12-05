class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, t) {
        let map = new Map();
        for(let i=0; i<nums.length; i++){
            if(map.has(t-nums[i])) return [map.get(t-nums[i]), i]
            map.set(nums[i], i)
        }
    }
}
