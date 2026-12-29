class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let mp = new Map();
        for (let i =0 ;i<nums.length ;i++){
            const  rem = target - nums[i] // change from let to const significantly increases the runtime
            if(mp.has(rem)){
                return [mp.get(rem),i]
            } 
            mp.set(nums[i],i)
        }
    }
}
