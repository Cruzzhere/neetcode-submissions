class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        
        let mp = new Map();
        for (let i = 0; i < nums.length; i++) {
            mp.set(nums[i],(mp.get(nums[i]) || 0) + 1);
        }
        let bucket = [];
        for(let j = 0;j<nums.length + 1 ; j++){
            bucket.push([])
        }
        for(let [key,count] of mp){
            bucket[count].push(key)
        }
        let res =[]
        for (let l = bucket.length -1 ; l>=0;l--){
            if(bucket[l].length !==0 ) res = [...res,...bucket[l]]
        }
        return res.splice(0,k)
    }
}
