

class Solution {
    sortedArrayToBST(nums) {
        const len = nums.length;
        if(len === 0){
            return null;
        }
        let mid = Math.floor(len/2)
        let root = new TreeNode(nums[mid],
                    this.sortedArrayToBST(nums.slice(0,mid)),
                    this.sortedArrayToBST(nums.slice(mid+1,len))
                    )
        return root;
    }
}
