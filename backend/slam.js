

class SLAM {
    constructor(size = 20) {
        this.grid = Array.from({ length: size }, () => Array(size).fill(0));
    }

    markObstacle(x, y) {
        if (this.grid[x] && this.grid[x][y] !== undefined) {
            this.grid[x][y] = 1;
        }
    }

    getMap() {
        return this.grid;
    }
}

module.exports = SLAM;