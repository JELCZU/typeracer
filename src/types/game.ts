export interface Player {
  id: string;
  name: string;
  progress: string;
  wpm: number;
  accuracy: number;
}

export interface RoundState {
  sentence: string;
  endsAt: number;
}

export interface ServerToClientEvents {
  roundUpdate: (round: RoundState) => void;
  playersUpdate: (players: Player[]) => void;
}

export interface ClientToServerEvents {
  join: (name: string) => void;
  progress: (text: string) => void;
}
