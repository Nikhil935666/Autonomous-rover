
function heuristic(a, b) {
    return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

function astar(grid, start, goal) {
    let open = [start];
    let came = {};
    let visited = new Set();

    while (open.length) {
        let current = open.shift();

        if (current.x === goal.x && current.y === goal.y) {
            let path = [];
            while (current) {
                path.push(current);
                current = came[`${current?.x},${current?.y}`];
            }
            return path.reverse();
        }

        visited.add(`${current.x},${current.y}`);

        for (let d of [[1,0],[-1,0],[0,1],[0,-1]]) {
            let nx = current.x + d[0];
            let ny = current.y + d[1];

            if (
                nx >= 0 && ny >= 0 &&
                nx < grid.length && ny < grid.length &&
                grid[nx][ny] === 0 &&
                !visited.has(`${nx},${ny}`)
            ) {
                came[`${nx},${ny}`] = current;
                open.push({ x: nx, y: ny });
            }
        }
    }

    return [];
}

module.exports = astar;