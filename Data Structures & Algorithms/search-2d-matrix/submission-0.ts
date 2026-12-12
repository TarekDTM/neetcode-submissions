class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
 const rows = matrix.length;
  const cols = matrix[0]?.length ?? 0;
  const memo: boolean[][] = Array.from({ length: rows }, () =>
    new Array(cols).fill(false)
  );
   function solve(x: number,y: number) : boolean {
     if (x >= rows || y >= cols ) return false
     if(memo[x][y]) return false
     memo[x][y] = true
     if (matrix[x][y]  === target ) return true
 

return solve(x, y + 1) || solve(x + 1, y);


   }
   return solve(0, 0);
  
      }
}
