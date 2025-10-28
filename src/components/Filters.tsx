interface FiltersProps {
  leagues: string[];
  selectedLeague: string;
  setSelectedLeague: (v: string) => void;
  search: string;
  setSearch: (v: string) => void;
  sortBy: string;
  setSortBy: (v: string) => void;
}

export default function Filters({
  leagues,
  selectedLeague,
  setSelectedLeague,
  search,
  setSearch,
  sortBy,
  setSortBy,
}: FiltersProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-4 items-center">
      <select
        value={selectedLeague}
        onChange={e => setSelectedLeague(e.target.value)}
        className="border rounded p-2"
      >
        <option value="">All leagues</option>
        {leagues.map(l => (
          <option key={l} value={l}>
            {l}
          </option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Search team..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="border rounded p-2"
      />

      <select
        value={sortBy}
        onChange={e => setSortBy(e.target.value)}
        className="border rounded p-2"
      >
        <option value="time">By time</option>
        <option value="name">Alphabetically</option>
        <option value="score">By score</option>
      </select>
    </div>
  );
}
