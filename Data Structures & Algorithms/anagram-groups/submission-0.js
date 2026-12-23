class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let sortedStr = strs.map((a) => a.split("").sort().join("")); 
        let mp = new Map();

        for (let i = 0; i < strs.length; i++) {
            if (!mp.has(sortedStr[i])) {
                mp.set(sortedStr[i], [strs[i]]);
            } else {
                mp.get(sortedStr[i]).push(strs[i]);
            }
        }
     return [...mp.values()]
    }

}
