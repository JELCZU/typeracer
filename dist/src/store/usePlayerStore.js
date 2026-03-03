"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.usePlayerStore = void 0;
const zustand_1 = require("zustand");
exports.usePlayerStore = (0, zustand_1.create)((set) => ({
    round: null,
    players: [],
    setRound: (round) => set({ round }),
    setPlayers: (players) => set({ players }),
    reset: () => set({ round: null, players: [] }),
}));
