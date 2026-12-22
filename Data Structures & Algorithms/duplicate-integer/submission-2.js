class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let setmap = new Set();
        nums.forEach((num)=>setmap.add(num))
        if (setmap.size === nums.length )return false
        else return true
    }
}