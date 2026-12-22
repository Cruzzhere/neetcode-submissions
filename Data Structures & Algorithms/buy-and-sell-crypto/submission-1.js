class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let profit = 0;
        let min = prices[0];
        for(let i=0  ; i<prices.length;i++){
            min = Math.min( prices[i], min)
            const diff = prices[i] - min;
            profit = Math.max(diff,profit) 
        }
        return profit
    }
}
