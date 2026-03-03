"use client";

import { useMemo, useState } from "react";
import { Player } from "@/types/game";

type Props = {
  players: Player[];
};

type SortKey = "name" | "wpm" | "accuracy";

export default function ResultsTable({ players }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>("wpm");
  const [asc, setAsc] = useState(false);

  const sortedPlayers = useMemo(() => {
    const copy = [...players];

    copy.sort((a, b) => {
      const aValue = a[sortKey];
      const bValue = b[sortKey];

      if (aValue < bValue) return asc ? -1 : 1;
      if (aValue > bValue) return asc ? 1 : -1;
      return 0;
    });

    return copy;
  }, [players, sortKey, asc]);

  const handleSort = (key: SortKey) => {
    if (key === sortKey) {
      setAsc(!asc);
    } else {
      setSortKey(key);
      setAsc(false);
    }
  };

  return (
    <table className="min-w-full border border-gray-300 rounded-lg overflow-hidden">
      <thead className="bg-gray-100">
        <tr>
          <th className="border-b border-gray-300 px-4 py-2 text-left">
            Live progress
          </th>
          <th
            className="border-b border-gray-300 px-4 py-2 text-left cursor-pointer hover:bg-gray-200"
            onClick={() => handleSort("name")}
          >
            Player name
          </th>
          <th
            className="border-b border-gray-300 px-4 py-2 text-right cursor-pointer hover:bg-gray-200"
            onClick={() => handleSort("wpm")}
          >
            Words per minute
          </th>
          <th
            className="border-b border-gray-300 px-4 py-2 text-right cursor-pointer hover:bg-gray-200"
            onClick={() => handleSort("accuracy")}
          >
            Accuracy
          </th>
        </tr>
      </thead>
      <tbody>
        {sortedPlayers.map((player) => (
          <tr key={player.id} className="even:bg-gray-50 hover:bg-gray-100">
            <td className="border-b border-gray-300 px-4 py-2">
              {player.progress}
            </td>
            <td className="border-b border-gray-300 px-4 py-2">
              {player.name}
            </td>
            <td className="border-b border-gray-300 px-4 py-2 text-right">
              {player.wpm}
            </td>
            <td className="border-b border-gray-300 px-4 py-2 text-right">
              {player.accuracy.toFixed(2)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
