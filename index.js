const express = require("express");
const http = require("http");
const {Server} = require("socket.io");
const app = express();
const server = http.createServer(app);
const io = new Server(server);

const port = 3000
app.use(express.static("design files"));

io.on("connection", (socket) => {
    console.log("a user connected");
    socket.on("chat message", (msg) => {
        io.emit("chat message", msg);
    });

    socket.on("disconnect", () => {
        console.log("a user disconnected");
    });
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})