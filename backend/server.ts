import express from "express";
import http from "http";
import { Server } from "socket.io";
import {
  addPlayer,
  getPlayers,
  getRound,
  removePlayer,
  tickRound,
  updateProgress,
} from "./lib/game/gameEngine";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000", // Twój frontend
    methods: ["GET", "POST"],
    credentials: true,
  },
  transports: ["websocket", "polling"], // wymusza obsługę websocket + fallback
});

io.on("connection", (socket) => {
  console.log("Nowy klient podłączony", socket.id);

  socket.emit("roundUpdate", getRound());
  socket.emit("playersUpdate", getPlayers());

  socket.on("join", (name: string) => {
    addPlayer(socket.id, name);
    io.emit("playersUpdate", getPlayers());
  });

  socket.on("progress", (text: string) => {
    updateProgress(socket.id, text);
    io.emit("playersUpdate", getPlayers());
  });

  socket.on("disconnect", () => {
    removePlayer(socket.id);
    io.emit("playersUpdate", getPlayers());
  });
});

setInterval(() => {
  tickRound(io); // przekaż io do tickRound
}, 1000);

server.listen(3001, () => {
  console.log("Backend Socket.IO running on http://localhost:3001");
});
