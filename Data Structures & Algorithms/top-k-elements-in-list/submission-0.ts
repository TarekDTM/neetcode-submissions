class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const seen = new Map<number, number>();
        for (let i = 0; i < nums.length; i++) {
            seen.set(nums[i], (seen.get(nums[i])! ?? 0) + 1);
        }
        const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);
        seen.forEach((count, num) => {
            buckets[count].push(num);
        });
        const result: number[] = [];
        for (let c = buckets.length - 1; c > 0 && k > result.length; c--) {
            for (const num of buckets[c]) {
                result.push(num);
                if (result.length === k) return result;
            }
        }
        return result;
    }
}
