'use client';

import { teams, Team } from '../data/standings';
import Bracket from './bracket';

interface Matchup {
  team1: Team | null;
  team2: Team | null;
  winner?: string;
  games?: { team1Score: number; team2Score: number }[];
}

interface Round {
  name: string;
  matchups: Matchup[];
}

// Get playoff teams sorted by seed
const getPlayoffTeams = (conference: 'East' | 'West') =>
  teams.filter(t => t.conference === conference && t.status !== 'eliminated')
    .sort((a, b) => (a.seed || 99) - (b.seed || 99));

// First round matchups based on seeds
const getFirstRoundMatchups = (conference: 'East' | 'West'): Matchup[] => {
  const playoffTeams = getPlayoffTeams(conference);
  
  if (conference === 'East') {
    return [
      { team1: playoffTeams.find(t => t.seed === 1) || null, team2: playoffTeams.find(t => t.seed === 8) || null }, // DET vs ORL
      { team1: playoffTeams.find(t => t.seed === 4) || null, team2: playoffTeams.find(t => t.seed === 5) || null }, // CLE vs TOR
      { team1: playoffTeams.find(t => t.seed === 3) || null, team2: playoffTeams.find(t => t.seed === 6) || null }, // NYK vs ATL
      { team1: playoffTeams.find(t => t.seed === 2) || null, team2: playoffTeams.find(t => t.seed === 7) || null }, // BOS vs PHI
    ];
  } else {
    return [
      { team1: playoffTeams.find(t => t.seed === 1) || null, team2: playoffTeams.find(t => t.seed === 8) || null }, // OKC vs POR
      { team1: playoffTeams.find(t => t.seed === 4) || null, team2: playoffTeams.find(t => t.seed === 5) || null }, // LAL vs HOU
      { team1: playoffTeams.find(t => t.seed === 3) || null, team2: playoffTeams.find(t => t.seed === 6) || null }, // DEN vs MIN
      { team1: playoffTeams.find(t => t.seed === 2) || null, team2: playoffTeams.find(t => t.seed === 7) || null }, // SAS vs PHO
    ];
  }
};

function TeamLogo({ team, size = 'md' }: { team: Team | null; size?: 'sm' | 'md' | 'lg' }) {
  if (!team) return <div className={`bg-gray-200 rounded ${size === 'lg' ? 'w-12 h-12' : size === 'sm' ? 'w-6 h-6' : 'w-8 h-8'}`} />;
  
  const colors: Record<string, string> = {
    DET: 'bg-blue-500',
    BOS: 'bg-green-600',
    NYK: 'bg-orange-500',
    CLE: 'bg-purple-600',
    TOR: 'bg-red-600',
    ATL: 'bg-red-500',
    PHI: 'bg-blue-500',
    ORL: 'bg-blue-600',
    CHO: 'bg-teal-500',
    MIA: 'bg-red-600',
    MIL: 'bg-green-600',
    CHI: 'bg-red-600',
    BRK: 'bg-black',
    IND: 'bg-yellow-500',
    WAS: 'bg-red-500',
    OKC: 'bg-blue-500',
    SAS: 'bg-gray-700',
    DEN: 'bg-yellow-500',
    LAL: 'bg-purple-600',
    HOU: 'bg-red-600',
    MIN: 'bg-green-600',
    PHO: 'bg-orange-500',
    POR: 'bg-red-600',
    LAC: 'bg-red-500',
    GSW: 'bg-yellow-500',
    NOP: 'bg-blue-500',
    DAL: 'bg-blue-500',
    MEM: 'bg-gray-500',
    SAC: 'bg-purple-600',
    UTA: 'bg-green-600',
  };

  const sizeClasses = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-sm',
    lg: 'w-12 h-12 text-lg',
  };

  return (
    <div className={`${colors[team.id] || 'bg-gray-500'} ${sizeClasses[size]} rounded flex items-center justify-center text-white font-bold`}>
      {team.id.slice(0, 2)}
    </div>
  );
}

function MatchupCard({ matchup, roundName }: { matchup: Matchup; roundName: string }) {
  return (
    <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
      <div className="bg-gray-100 px-3 py-1 text-xs text-gray-500 font-medium">{roundName}</div>
      <div className="p-3 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TeamLogo team={matchup.team1} size="sm" />
            <span className="font-medium text-sm">{matchup.team1?.id || 'TBD'}</span>
          </div>
          <span className="text-sm font-mono text-gray-600">{matchup.team1?.wins || '-'}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TeamLogo team={matchup.team2} size="sm" />
            <span className="font-medium text-sm">{matchup.team2?.id || 'TBD'}</span>
          </div>
          <span className="text-sm font-mono text-gray-600">{matchup.team2?.wins || '-'}</span>
        </div>
      </div>
    </div>
  );
}

function BracketRound({ roundName, matchups }: { roundName: string; matchups: Matchup[] }) {
  return (
    <div className="mt-6">
      <h3 className="text-lg font-bold mb-4 text-center">{roundName}</h3>
      <div className="grid grid-cols-1 gap-4">
        {matchups.map((matchup, idx) => (
          <MatchupCard key={idx} matchup={matchup} roundName={`Game ${idx + 1}`} />
        ))}
      </div>
    </div>
  );
}

function ConferenceBracket({ conference }: { conference: 'East' | 'West' }) {
  const firstRound = getFirstRoundMatchups(conference);
  const secondRound: Matchup[] = Array(2).fill({ team1: null, team2: null });
  const conferenceFinal: Matchup[] = Array(1).fill({ team1: null, team2: null });

  return (
    <div className="flex-1 min-w-0">
      <div className="bg-gray-900 text-white px-6 py-4 rounded-t-lg">
        <h2 className="text-xl font-bold">{conference === 'East' ? 'Eastern' : 'Western'} Conference</h2>
      </div>

      <BracketRound roundName="First Round" matchups={firstRound} />
      <BracketRound roundName="Semi-Finals" matchups={secondRound} />
      <BracketRound roundName="Conference Finals" matchups={conferenceFinal} />
    </div>
  );
}

export default function BracketPage() {
  return (
    <div className="min-h-screen bg-gray-50">
        <Bracket/>
    </div>
  );
}