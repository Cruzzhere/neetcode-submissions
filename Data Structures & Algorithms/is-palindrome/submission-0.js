class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let l = 0;
    let r = s.length - 1;

    let findAlphanum = (c) => {
        const code = c.charCodeAt(0);
        const isLowercase = code >= 97 && code <= 122;
        const isUppercase = code >= 65 && code <= 90;
        const isDigit = code >= 48 && code <= 57;
        return isLowercase || isUppercase || isDigit;
    };

    while (l < r) {
        // Skip non-alphanumeric characters from the left
        while (l < r && !findAlphanum(s[l])) {
            l++;
        }
        // Skip non-alphanumeric characters from the right
        while (l < r && !findAlphanum(s[r])) {
            r--;
        }

        // Compare characters (case-insensitive)
        if (s[l].toLowerCase() !== s[r].toLowerCase()) {
            return false;
        }

        l++;
        r--;
    }

    return true;

    }
}
