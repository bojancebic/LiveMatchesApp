import { useState, useMemo, useRef, useEffect } from "react";
import { useMatches } from "./hooks/useMatches";
import MatchesList from "./components/MatchesList";
import Filters from "./components/Filters";
import type { Match } from "./types";

export default function App() {
  const { data: matches = [], isLoading, isError, refetch, isFetching, refetchInterval } = useMatches();
  const [countdown, setCountdown] = useState(refetchInterval / 1000)

  const [selectedLeague, setSelectedLeague] = useState("");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("time");
  const prevFilteredRef = useRef<Match[]>([])

  const sortMatches = (a: Match, b: Match) => {
    switch (sortBy) {
      case "name":
        return a.homeTeam.localeCompare(b.homeTeam);
      case "score":
        return (Number(b.homeScore) + Number(b.awayScore)) -
          (Number(a.homeScore) + Number(a.awayScore));
      default: // time
        return new Date(a.matchTime).getTime() - new Date(b.matchTime).getTime();
    }
  };

  useEffect(() => {
    // Only start countdown if not loading
    if (isLoading) return;
    setCountdown(refetchInterval / 1000);
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) return refetchInterval / 1000;
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isFetching, isLoading]);

  const filtered = useMemo(() => {
    // Ref to store previous filtered result
    if (matches.length === 0) {
      // keep previous value if matches is empty
      return prevFilteredRef.current;
    }

    const m = matches.map(match => {
      let hidden = false;

      if (selectedLeague && match.league !== selectedLeague) hidden = true;
      if (search && !(
        match.homeTeam.toLowerCase().includes(search.toLowerCase()) ||
        match.awayTeam.toLowerCase().includes(search.toLowerCase())
      )) hidden = true;

      return { ...match, hidden };
    });

    prevFilteredRef.current = m; // update ref
    return m;
  }, [matches, selectedLeague, search, sortBy]);

  const leagues = [...new Set(matches.map(m => m.league))];

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">⚽ Live Matches</h1>
      <div className="flex items-center justify-between">
        <Filters
          leagues={leagues}
          selectedLeague={selectedLeague}
          setSelectedLeague={setSelectedLeague}
          search={search}
          setSearch={setSearch}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />
        <div className="flex items-center">
          <div className="w-4 h-4 mr-3 rounded-full bg-green-500 shadow-[0_0_8px_3px_rgba(34,197,94,0.6)] animate-pulse"></div>
          <p>Next update in: {countdown}s</p>
        </div>
      </div>
      {isError ? (
        <p>
          Error loading data.{" "}
          <button onClick={() => refetch()} className="text-blue-500 underline">
            Retry
          </button>
        </p>
      ) : (
        <MatchesList matches={filtered} sortMatchesFn={sortMatches} />
      )}
    </div>
  );
}
