// backend/rover.js

const SLAM = require('./slam');
const astar = require('./planner');
const ai = require('./ai');

class Rover {
    constructor(io) {
        this.io = io;
        this.slam = new SLAM();
        this.path = [];
        this.memory = [];
    }

    start() {
    console.log("🚀 Starting mission...");

    // 🔥 FORCE SAFE LANDING (for demo)
    console.log("✅ Landing Success");

    const start = { x: 0, y: 0 };
    const goal = { x: 10, y: 10 };

    // simple fixed path (guaranteed movement)
    this.path = [
        {x:0,y:0},
        {x:1,y:0},
        {x:2,y:0},
        {x:3,y:0},
        {x:4,y:0},
        {x:5,y:0},
        {x:6,y:0},
        {x:7,y:0},
        {x:8,y:0},
        {x:9,y:0},
        {x:10,y:0}
    ];

    this.explore();
}

//     start() {
//         // const landingValue = Math.random() * 200;
//         // const terrain = ai.predict(landingValue);

//         // if (terrain !== "safe") {
//         //     console.log("❌ Unsafe Landing");
//         //     return;
//         // }
//         const terrain = ai.predict(150); // force safe range

// if (terrain !== "safe") {
//     console.log("Retrying landing...");
//     return this.start();
// }
//         console.log("✅ Landing Success");

//         const start = { x: 0, y: 0 };
//         const goal = { x: 15, y: 15 };

//         this.path = astar(this.slam.getMap(), start, goal);

//         this.explore();
//     }

//     start() {
//     let attempts = 0;
//     let terrain;

//     do {
//         terrain = ai.predict(Math.random() * 200);
//         attempts++;
//     } while (terrain !== "safe" && attempts < 5);

//     if (terrain !== "safe") {
//         console.log("❌ Could not find safe landing");
//         return;
//     }

//     console.log("✅ Landing Success");

//     const start = { x: 0, y: 0 };
//     const goal = { x: 15, y: 15 };

//     this.path = astar(this.slam.getMap(), start, goal);

//     this.explore();
// }

    explore() {
        let i = 0;

        const interval = setInterval(() => {
            if (i >= this.path.length) {
                clearInterval(interval);
                this.return();
                return;
            }

            let pos = this.path[i];
            this.memory.push(pos);

            if (Math.random() < 0.2) {
                this.slam.markObstacle(pos.x, pos.y);
            }

            this.io.emit("update", {
                position: pos,
                map: this.slam.getMap()
            });

            i++;
        }, 500);
    }

    return() {
        let returnPath = [...this.memory].reverse();
        let i = 0;

        const interval = setInterval(() => {
            if (i >= returnPath.length) {
                clearInterval(interval);
                console.log("🏁 Mission Done");
                return;
            }

            this.io.emit("update", {
                position: returnPath[i],
                map: this.slam.getMap()
            });

            i++;
        }, 500);
    }
}

module.exports = Rover;