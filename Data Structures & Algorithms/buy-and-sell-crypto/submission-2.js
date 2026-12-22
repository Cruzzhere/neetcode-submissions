class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let l = 0 // l = buy
        let r = 1 // r = sell
        let maxProfit = 0
        for (let i = 1;i<prices.length ; i++){
            // is it profitable
            if(prices[l]<prices[r]) {
                const profit = prices[r]-prices[l]
                maxProfit = Math.max(maxProfit,profit)
            }else{
                l = r
            }
            r++

        }
        return maxProfit
    }
}
