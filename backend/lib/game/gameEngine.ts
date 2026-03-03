// src/lib/game/gameEngine.ts
import { Server } from "socket.io";
import { Player, RoundState } from "../../types/game";
import { calculateMetrics } from "./metrics";

const ROUND_DURATION_MS = 20000;

const sentences = [
  "The quick brown fox jumps over the lazy dog",
  "Typing fast requires practice and patience",
  "Next generation web apps require solid architecture",
];

let currentRound: RoundState = createNewRound();
let players: Record<string, Player> = {};

function createNewRound(): RoundState {
  const sentence = sentences[Math.floor(Math.random() * sentences.length)];
  return {
    sentence,
    endsAt: Date.now() + ROUND_DURATION_MS,
  };
}

export function getRound() {
  return currentRound;
}

export function getPlayers(): Player[] {
  return Object.values(players);
}

export function addPlayer(id: string, name: string) {
  if (!players[id]) {
    players[id] = {
      id,
      name,
      progress: "",
      wpm: 0,
      accuracy: 1,
    };
  }
}

export function removePlayer(id: string) {
  delete players[id];
}

export function updateProgress(id: string, text: string) {
  const player = players[id];
  if (!player) return;

  const { wpm, accuracy } = calculateMetrics(
    text,
    currentRound.sentence,
    currentRound.endsAt,
  );

  player.progress = text;
  player.wpm = wpm;
  player.accuracy = accuracy;
}

// Przy nowej rundzie resetujemy progress/WPM/Accuracy, ale nie usuwamy graczy
// Przekazujemy io, żeby emitować event do klientów
export function tickRound(io: Server) {
  if (Date.now() > currentRound.endsAt) {
    const winner = checkRoundWinner();
    if (winner) {
      console.log(`Round winner: ${winner.name}`);
      // emitujemy zwycięzcę do wszystkich graczy
      io.emit("roundWinner", winner.name);
    }

    // reset rundy
    currentRound = createNewRound();
    players = {};
    // aktualizujemy wszystkich graczy i nową rundę
    io.emit("roundUpdate", currentRound);
    io.emit("playersUpdate", getPlayers());
  }
}
export function checkRoundWinner() {
  let winner: Player | null = null;

  for (const player of Object.values(players)) {
    if (player.progress === currentRound.sentence) {
      if (!winner || player.wpm > winner.wpm) {
        winner = player;
      }
    }
  }

  return winner;
}
