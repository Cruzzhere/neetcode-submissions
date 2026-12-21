class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let maps= new Map();
        for(let i=0 ; i<nums.length ; i++){
            if (maps.has(nums[i])) return true
            maps.set(nums[i], true)
        }
        return false
    }
}