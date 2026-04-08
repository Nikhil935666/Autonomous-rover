// backend/server.js

const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const Rover = require('./rover');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

//app.use(express.static('../frontend'));
const path = require('path');

app.use(express.static(path.join(__dirname, '../frontend')));
io.on('connection', (socket) => {
    console.log("Client connected");

    const rover = new Rover(io);
    rover.start();
});

server.listen(3000, () => {
    console.log("🚀 Server running on http://localhost:3000");
});