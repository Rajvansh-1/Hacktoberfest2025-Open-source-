/**
 * @param {number[][]} grid
 * @return {number}
 */
var  = function (grid) {
    const rows = grid.length, cols = grid[0].length;
    // Below can be updated to take any source and destination. Just update it
    const src = [0, 0], destination = [rows - 1, cols - 1];

    // ❗ Blocked start or end
    if (grid[0][0] !== 0 || grid[rows - 1][cols - 1] !== 0) return -1;

    // ✅ Special case: 1x1 grid and cell is unblocked
    if (rows === 1 && cols === 1 && grid[0][0] === 0) return 1;

    const distance = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
    const queue = [[0, 0, 0]]; // [distance, row, col];
    let index = 0;

    while (index < queue.length) {
        const [dist, row, col] = queue[index++];

        // Visit all 8 directions
        const directions = [[-1, 0], [-1, 1], [0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1]]; // Top, right-top-dig, right, right-bottom-dig, bottom, left-bottom-dig, left, left-top-diag

        // Visit all direction and mark its didtance
        const newDistance = dist + 1;
        for (let i = 0; i < directions.length; i++) {
            const newRow = row + directions[i][0];
            const newCol = col + directions[i][1];

            if (newRow < rows && newRow >= 0 && newCol < cols && newCol >= 0 // valid row and col
                && grid[newRow][newCol] == 0) {
                if (newRow == destination[0] && newCol == destination[1]) return newDistance + 1;
                if (newDistance < distance[newRow][newCol]) {
                    distance[newRow][newCol] = newDistance;
                    queue.push([newDistance, newRow, newCol]);
                }
            }
        }
    }
    return -1;
};
