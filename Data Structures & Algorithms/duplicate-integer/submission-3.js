class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let sp = new Set();
         for(let num of nums){
            if(sp.has(num)) return true
            sp.add(num)
         }
         return false
    }
}
