
function Matchup({ teamA, teamB }: { teamA: string, teamB: string }) {
  return (
    <div className="flex flex-col w-full border border-slate-700 rounded bg-slate-800 shadow-lg">
      <div className="p-2 border-b border-slate-700 flex justify-between">
        <span>{teamA}</span>
        <span className="text-slate-500 text-sm">--</span>
      </div>
      <div className="p-2 flex justify-between">
        <span>{teamB}</span>
        <span className="text-slate-500 text-sm">--</span>
      </div>
    </div>
  );
}

export default function Bracket() {
  return (
    <div className="grid grid-cols-7 gap-4 min-h-screen w-full p-8 bg-slate-900 text-white">
      {/* Column 1: West Round 1 */}
      <div className="flex flex-col justify-around py-4">
        <Matchup teamA="OKC" teamB="NOP" />
        <Matchup teamA="LAC" teamB="DAL" />
        <Matchup teamA="MIN" teamB="PHX" />
        <Matchup teamA="DEN" teamB="LAL" />
      </div>

      {/* Column 2: West Semis */}
      <div className="flex flex-col justify-around py-3">
        <Matchup teamA="OKC" teamB="DAL" />
        <Matchup teamA="MIN" teamB="DEN" />
      </div>

      {/* Column 3: West Finals */}
      <div className="flex flex-col justify-center">
        <Matchup teamA="DAL" teamB="MIN" />
      </div>

      {/* Column 4: NBA Finals */}
      <div className="flex flex-col justify-center">
        <div className="border-2 border-yellow-500 p-4 rounded-lg bg-yellow-500/10 text-center">
          <h3 className="font-bold">NBA FINALS</h3>
          <p>DAL vs BOS</p>
        </div>
      </div>

      {/* Column 5: East Finals */}
      <div className="flex flex-col justify-center">
        <Matchup teamA="BOS" teamB="IND" />
      </div>

      {/* Column 6: East Semis */}
      <div className="flex flex-col justify-around py-3">
        <Matchup teamA="BOS" teamB="CLE" />
        <Matchup teamA="NYK" teamB="IND" />
      </div>

      {/* Column 7: East Round 1 */}
      <div className="flex flex-col justify-around py-4">
        <Matchup teamA="BOS" teamB="MIA" />
        <Matchup teamA="CLE" teamB="ORL" />
        <Matchup teamA="NYK" teamB="PHI" />
        <Matchup teamA="MIL" teamB="IND" />
      </div>
    </div>
  );
}