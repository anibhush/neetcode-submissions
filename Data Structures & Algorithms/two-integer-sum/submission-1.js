class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, t) {
        let map = {};
        for(let i=0; i<nums.length; i++){
            if(map[t-nums[i]] !== undefined) return [map[t-nums[i]], i]
            map[nums[i]] =  i
        }
    }
}
