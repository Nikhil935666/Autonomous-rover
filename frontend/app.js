// const socket = io("http://localhost:3000");
// const canvas = document.getElementById("map");
// const ctx = canvas.getContext("2d");

// socket.on("update", data => {
//     drawMap(data.map, data.position);
// });

// function drawMap(grid, rover) {
//     const size = 20;

//     ctx.clearRect(0, 0, 400, 400);

//     for (let i = 0; i < grid.length; i++) {
//         for (let j = 0; j < grid.length; j++) {
//             ctx.strokeRect(i * size, j * size, size, size);

//             if (grid[i][j] === 1) {
//                 ctx.fillRect(i * size, j * size, size, size);
//             }
//         }
//     }

//     // rover
//     ctx.fillStyle = "red";
//     ctx.fillRect(rover.x * size, rover.y * size, size, size);
// }
const socket = io("http://localhost:3000");

const canvas = document.getElementById("map");
const ctx = canvas.getContext("2d");

socket.on("update", (data) => {
    drawMap(data.map, data.position);
});

function drawMap(grid, rover) {
    const size = 20;
    ctx.clearRect(0, 0, 400, 400);

    for (let i = 0; i < grid.length; i++) {
        for (let j = 0; j < grid.length; j++) {

            ctx.strokeRect(i * size, j * size, size, size);

            if (grid[i][j] === 1) {
                ctx.fillStyle = "black";
                ctx.fillRect(i * size, j * size, size, size);
            }
        }
    }

    // rover position
    ctx.fillStyle = "red";
    ctx.fillRect(rover.x * size, rover.y * size, size, size);
}