const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const port = 3000;

app.use(express.static("design files"));

io.on("connection", (socket) => {
    console.log("a user connected:", socket.id);

    socket.on("chat message", (msg) => {
        const msgData = { id: socket.id, msg };
        io.emit("chat message", msgData);
    });

    socket.on("disconnect", () => {
        console.log(" user disconnected:", socket.id);
    });
});

server.listen(port, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${port}`);
});
