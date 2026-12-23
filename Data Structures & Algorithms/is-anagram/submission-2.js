class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length != t.length) return false
        let mp = new Map();
        let arr = []
        arr.push(s)
        arr.push(t)
        for (const word of arr){
            let wordhash= Array(26).fill(0);
            for(let i=0;i<word.length;i++){
                wordhash[word.charCodeAt(i)-'a'.charCodeAt(0)]++
            }
            wordhash = wordhash.join(',')
            if(mp.has(wordhash)){
                return true
            }
            mp.set(wordhash,word)
        }
        return false
    }
}
