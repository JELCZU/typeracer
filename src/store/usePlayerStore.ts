import { create } from "zustand";
import { Player, RoundState } from "../types/game";

interface PlayerState {
  round: RoundState | null;
  players: Player[];
  setRound: (round: RoundState) => void;
  setPlayers: (players: Player[]) => void;
  reset: () => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  round: null,
  players: [],
  setRound: (round) => set({ round }),
  setPlayers: (players) => set({ players }),
  reset: () => set({ round: null, players: [] }),
}));
