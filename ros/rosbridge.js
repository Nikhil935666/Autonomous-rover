// ros/rosbridge.js

const ROSLIB = require('roslib');

const ros = new ROSLIB.Ros({
    url: 'ws://localhost:9090'
});

ros.on('connection', () => {
    console.log('Connected to ROS2');
});

const cmdVel = new ROSLIB.Topic({
    ros: ros,
    name: '/cmd_vel',
    messageType: 'geometry_msgs/Twist'
});

function moveForward() {
    const twist = new ROSLIB.Message({
        linear: { x: 1.0, y: 0, z: 0 },
        angular: { x: 0, y: 0, z: 0 }
    });

    cmdVel.publish(twist);
}

module.exports = { moveForward };