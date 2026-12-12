class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
      const first = s.split('').sort()
       const second = t.split('').sort()
        if(first.length != second.length) {
            return false
        }    
      for(let i = 0; i < first.length; i++) {
        console.log(first[i],second[i])
    
        if(first[i] !== second[i]) {
            return false
        }
      }
      return true
    }
}
