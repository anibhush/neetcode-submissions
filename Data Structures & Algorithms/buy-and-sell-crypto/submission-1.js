class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(p) {
        let l = p.length;
        let minPrice = p[0]
        let maxProfit = Number.MIN_SAFE_INTEGER;
        for(let i=1;i<l;i++){
            let currProfit = p[i]-minPrice;
            maxProfit = maxProfit<currProfit? currProfit: maxProfit;
            minPrice = minPrice>p[i]? p[i]: minPrice;

        }
        return maxProfit<0?0:maxProfit;
    }
}
