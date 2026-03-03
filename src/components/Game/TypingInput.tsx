"use client";

import { useEffect, useState, useRef } from "react";
import { socket } from "../../lib/socket/client";

type Props = {
  resetKey?: number; // zmiana resetKey
};

export default function TypingInput({ resetKey }: Props) {
  const [name, setName] = useState("");
  const [joined, setJoined] = useState(false);
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Przy mountowaniu sprawdzamy czy gracz już dołączył
  useEffect(() => {
    const savedName = localStorage.getItem("playerName");
    if (savedName) {
      setName(savedName);
      socket.emit("join", savedName);
      setJoined(true);
    }
  }, []);

  // Focus i reset tekstu przy nowej rundzie
  useEffect(() => {
    if (joined) {
      setText(""); // czyści input przy nowej rundzie
      inputRef.current?.focus(); // ustawia focus
    }
  }, [resetKey, joined]);

  const handleJoin = () => {
    if (!name.trim()) return;

    localStorage.setItem("playerName", name);
    socket.emit("join", name);
    setJoined(true);
  };

  const handleChange = (value: string) => {
    setText(value);
    socket.emit("progress", value);
  };

  if (!joined) {
    return (
      <div className="flex flex-col items-center gap-2">
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleJoin}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          Join
        </button>
      </div>
    );
  }

  return (
    <div className="w-full flex justify-center mt-4">
      <input
        ref={inputRef}
        type="text"
        value={text}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Start typing..."
        className="w-2/3 md:w-1/2 px-4 py-3 border border-gray-300 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        autoFocus
      />
    </div>
  );
}
