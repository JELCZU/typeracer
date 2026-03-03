"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const http_1 = __importDefault(require("http"));
const socket_io_1 = require("socket.io");
const gameEngine_1 = require("./lib/game/gameEngine");
const app = (0, express_1.default)();
const server = http_1.default.createServer(app);
const io = new socket_io_1.Server(server, {
    cors: {
        origin: "http://localhost:3000", // Twój frontend
        methods: ["GET", "POST"],
        credentials: true,
    },
    transports: ["websocket", "polling"], // wymusza obsługę websocket + fallback
});
io.on("connection", (socket) => {
    console.log("Nowy klient podłączony", socket.id);
    socket.emit("roundUpdate", (0, gameEngine_1.getRound)());
    socket.emit("playersUpdate", (0, gameEngine_1.getPlayers)());
    socket.on("join", (name) => {
        (0, gameEngine_1.addPlayer)(socket.id, name);
        io.emit("playersUpdate", (0, gameEngine_1.getPlayers)());
    });
    socket.on("progress", (text) => {
        (0, gameEngine_1.updateProgress)(socket.id, text);
        io.emit("playersUpdate", (0, gameEngine_1.getPlayers)());
    });
    socket.on("disconnect", () => {
        (0, gameEngine_1.removePlayer)(socket.id);
        io.emit("playersUpdate", (0, gameEngine_1.getPlayers)());
    });
});
setInterval(() => {
    (0, gameEngine_1.tickRound)(io); // przekaż io do tickRound
}, 1000);
server.listen(3001, () => {
    console.log("Backend Socket.IO running on http://localhost:3001");
});
