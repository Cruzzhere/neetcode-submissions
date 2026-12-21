class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let setmap = new Set();
        for(let i=0 ; i < nums.length ; i++){
            setmap.add(nums[i])
        }
        if (setmap.size === nums.length )return false
        else return true
    }
}