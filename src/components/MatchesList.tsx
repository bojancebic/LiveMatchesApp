import { useEffect, useState, useMemo } from "react";
import MatchCard from "./MatchCard";
import type { Match } from "../types";

interface MatchesListProps {
  matches: Match[];
  sortMatchesFn: (a: Match, b: Match) => number;
}

export default function MatchesList({ matches, sortMatchesFn }: MatchesListProps) {
  const [displayedMatches, setDisplayedMatches] = useState<Match[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    if (!displayedMatches.length) {
      setDisplayedMatches(matches)
      return;
    }
    const newMatches = matches.filter(m => !displayedMatches.find(dm => dm.id === m.id)).map(m => ({ ...m, isNew: true }));
    const restMatches = displayedMatches.map(dm => ({
      ...dm,
      homeScore: matches.find(m => m.id === dm.id)?.homeScore || dm.homeScore,
      awayScore: matches.find(m => m.id === dm.id)?.awayScore || dm.awayScore,
      isRemoved: !matches.find(m => m.id === dm.id),
      hidden: matches.find(m => m.id === dm.id)?.hidden,
      isNew: false
    }));

    // New matches goes to top
    setDisplayedMatches([...newMatches.sort(sortMatchesFn), ...restMatches.sort(sortMatchesFn)]);
    const timer = setTimeout(() => setDisplayedMatches((dMatches) => {
      return dMatches.filter(m => !m.isRemoved)
    }), 1000);
    return () => clearTimeout(timer);
  }, [matches]);

  const handleFavorite = (id: string) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const sortedMatches = useMemo(() => {
    const favMatches = displayedMatches.filter(m => favorites.includes(m.id));
    const restMatches = displayedMatches.filter(m => !favorites.includes(m.id));
    return [...favMatches, ...restMatches];
  }, [displayedMatches, favorites]);

  return (
    <div className="overflow-y-auto overflow-hidden max-h-[calc(100vh-9rem)]">
      <div className="space-y-4">
        {sortedMatches.filter(match => !match.hidden).map((match) => (
          <div key={match.id}>
            <MatchCard
              match={match}
              isNew={match.isNew}
              isRemoved={match.isRemoved || false}
              onFavorite={handleFavorite}
              isFavorite={favorites.includes(match.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
