"use client";

import { useEffect, useState } from "react";
import { socket } from "../../lib/socket/client";
import TypingInput from "./TypingInput";
import ResultsTable from "./ResultsTable";
import { usePlayerStore } from "../../store/usePlayerStore";

export default function GameBoard() {
  const { round, players, setRound, setPlayers } = usePlayerStore();
  const [timeLeft, setTimeLeft] = useState(0);
  const [winner, setWinner] = useState<string | null>(null);

  useEffect(() => {
    socket.on("roundWinner", (name: string) => setWinner(name));
  }, []);
  // Timer co sekundę
  useEffect(() => {
    const timer = setInterval(() => {
      if (round) {
        setTimeLeft(
          Math.max(Math.floor((round.endsAt - Date.now()) / 1000), 0),
        );
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [round]);

  // Sockety
  useEffect(() => {
    const handleRoundUpdate = (newRound: typeof round) => setRound(newRound);

    socket.on("roundUpdate", handleRoundUpdate);
    socket.on("playersUpdate", setPlayers);

    socket.connect();

    return () => {
      socket.off("roundUpdate", handleRoundUpdate);
      socket.off("playersUpdate", setPlayers);
      socket.disconnect();
    };
  }, [setRound, setPlayers]);

  if (!round) return <div>Loading...</div>;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center gap-4 p-4">
      <h1 className="text-2xl font-bold">{round.sentence}</h1>
      <p className="text-lg">Next round in: {timeLeft}s</p>

      {/* reset TypingInput przy nowej rundzie */}
      <TypingInput key={round.endsAt} />
      {winner && (
        <p className="text-green-600 font-bold text-xl"> Winner: {winner}</p>
      )}
      <ResultsTable players={players} />
    </div>
  );
}
