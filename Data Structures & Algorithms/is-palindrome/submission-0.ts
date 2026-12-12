class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */

 isAlphaNum(c: string): boolean {
    return /[a-zA-Z0-9]/.test(c);
}
 isPalindrome(s: string): boolean {
    let left = 0;
    let right = s.length - 1;

    while (left < right) {
        // Skip characters that aren't letters or digits
        while (left < right && !this.isAlphaNum(s[left])) left++;
        while (left < right && !this.isAlphaNum(s[right])) right--;

        if (s[left].toLowerCase() !== s[right].toLowerCase()) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}
}
