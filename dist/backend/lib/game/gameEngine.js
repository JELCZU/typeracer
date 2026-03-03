"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRound = getRound;
exports.getPlayers = getPlayers;
exports.addPlayer = addPlayer;
exports.removePlayer = removePlayer;
exports.updateProgress = updateProgress;
exports.tickRound = tickRound;
exports.checkRoundWinner = checkRoundWinner;
const metrics_1 = require("./metrics");
const ROUND_DURATION_MS = 20000;
const sentences = [
    "The quick brown fox jumps over the lazy dog",
    "Typing fast requires practice and patience",
    "Next generation web apps require solid architecture",
];
let currentRound = createNewRound();
let players = {};
function createNewRound() {
    const sentence = sentences[Math.floor(Math.random() * sentences.length)];
    return {
        sentence,
        endsAt: Date.now() + ROUND_DURATION_MS,
    };
}
function getRound() {
    return currentRound;
}
function getPlayers() {
    return Object.values(players);
}
function addPlayer(id, name) {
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
function removePlayer(id) {
    delete players[id];
}
function updateProgress(id, text) {
    const player = players[id];
    if (!player)
        return;
    const { wpm, accuracy } = (0, metrics_1.calculateMetrics)(text, currentRound.sentence, currentRound.endsAt);
    player.progress = text;
    player.wpm = wpm;
    player.accuracy = accuracy;
}
// Przy nowej rundzie resetujemy progress/WPM/Accuracy, ale nie usuwamy graczy
// Przekazujemy io, żeby emitować event do klientów
function tickRound(io) {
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
function checkRoundWinner() {
    let winner = null;
    for (const player of Object.values(players)) {
        if (player.progress === currentRound.sentence) {
            if (!winner || player.wpm > winner.wpm) {
                winner = player;
            }
        }
    }
    return winner;
}
