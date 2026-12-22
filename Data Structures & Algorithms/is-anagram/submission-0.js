class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let countT = new Map();
        let countS = new Map();
        if (s.length != t.length) return false;

        for (let i = 0; i < s.length; i++) {
            countS.set(s[i], 1 + (countS.get(s[i]) || 0));
            countT.set(t[i], 1 + (countT.get(t[i]) || 0));
        }

        for (let [char, count] of countS) {
            if (count !== countT.get(char)) return false;
        }
        return true;
    }
}
