import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import clsx from "clsx";
import type { Match } from "../types";

interface MatchCardProps {
  match: Match;
  isNew?: boolean;
  isRemoved?: boolean;
  onFavorite: (id: string) => void;
  isFavorite: boolean;
}

export default function MatchCard({
  match,
  isNew,
  isRemoved,
  onFavorite,
  isFavorite,
}: MatchCardProps) {
  const [highlight, setHighlight] = useState(false);

  useEffect(() => {
    if (isNew || isRemoved) {
      setHighlight(true);
      const timer = setTimeout(() => setHighlight(false), 1000);
      return () => clearTimeout(timer);
    } else {
      setHighlight(false);
    }
  }, [match.id, isNew, isRemoved]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={clsx(
        "p-4 border rounded-lg shadow-sm transition-all duration-300",
        highlight && (isNew ? "bg-green-100 border-green-400" : "bg-red-100 border-red-400"),
        isFavorite && "border-yellow-400"
      )}
    >
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-lg">{match.league}</h3>
        <button
          onClick={() => onFavorite(match.id)}
          className="text-yellow-500 text-xl"
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>

      <div className="flex items-center mt-2 text-sm text-gray-700">
        <span className="flex-1 text-left">{match.homeTeam}</span>
        <span className="mx-2 font-bold text-center">
          {match.homeScore} : {match.awayScore}
        </span>
        <span className="flex-1 text-right">{match.awayTeam}</span>
      </div>

      <div className="text-xs text-gray-500 mt-1">
        {new Date(match.matchTime).toLocaleString()} • {match.status} •{" "}
        {match.venue}
      </div>
    </motion.div>
  );
}
