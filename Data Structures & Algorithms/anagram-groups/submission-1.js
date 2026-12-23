class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let freqmap =  new Map();
        for(const str of strs){
            let wordhash = Array(26).fill(0);
            for(let i=0;i<str.length;i++){
                wordhash[str.charCodeAt(i)-'a'.charCodeAt(0)]++
            }
            wordhash = wordhash.join(',')
            if(!freqmap.has(wordhash)){
                freqmap.set(wordhash,[str])
            }else{
                freqmap.get(wordhash).push(str)
            }
        }
        return [...freqmap.values()]
    }
}
