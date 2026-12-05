class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(p) {
        let l = p.length;
        let minArr = new Array(l);
        minArr[0] = p[0];
        for(let i=1;i<l;i++){
            minArr[i] = p[i]<minArr[i-1]? p[i]: minArr[i-1]
        }
        let maxProfit = Number.MIN_SAFE_INTEGER;
        for(let i=0;i<l;i++){
            let currProfit = p[i]-minArr[i];
            maxProfit = maxProfit<currProfit? currProfit: maxProfit;
        }
        return maxProfit;
    }
}
