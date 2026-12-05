class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        if(n===0 || n===1 || n===2) return n;
        let prev1 = 1, prev2 = 2, curr;
        for(let i=3; i<=n;i++){
            curr = prev1+prev2;
            prev1 = prev2;
            prev2 = curr;
        }
        return curr;
    }
}
