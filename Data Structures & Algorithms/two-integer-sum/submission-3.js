class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let mp = new Map();
        for (let i =0 ;i<nums.length ;i++){
            const  remainder = target - nums[i]
            if(mp.has(remainder)){
                const indexneed = [mp.get(remainder),i]
                return indexneed
            } 
            mp.set(nums[i],i)
        }
    }
}
