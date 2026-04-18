'use client';

import { useState, useEffect } from 'react';
import { teams } from '../data/standings';

interface Game {
  id: string;
  awayTeam: string;
  homeTeam: string;
  awayScore: number;
  homeScore: number;
  status: 'scheduled' | 'live' | 'final';
  time?: string;
  quarter?: string;
  channel: string;
}

const initialGames: Game[] = [
  { id: '1', awayTeam: 'PHI', homeTeam: 'BOS', awayScore: 0, homeScore: 0, status: 'scheduled', time: '1:00 PM', channel: 'ABC' },
  { id: '2', awayTeam: 'PHO', homeTeam: 'OKC', awayScore: 0, homeScore: 0, status: 'scheduled', time: '3:30 PM', channel: 'ABC' },
  { id: '3', awayTeam: 'ORL', homeTeam: 'DET', awayScore: 0, homeScore: 0, status: 'scheduled', time: '6:30 PM', channel: 'NBC' },
  { id: '4', awayTeam: 'POR', homeTeam: 'SAS', awayScore: 0, homeScore: 0, status: 'scheduled', time: '9:00 PM', channel: 'NBC' },
  { id: '5', awayTeam: 'TOR', homeTeam: 'CLE', awayScore: 0, homeScore: 0, status: 'scheduled', time: '7:00 PM', channel: 'NBC' },
  { id: '6', awayTeam: 'ATL', homeTeam: 'NYK', awayScore: 0, homeScore: 0, status: 'scheduled', time: '8:00 PM', channel: 'NBC' },
  { id: '7', awayTeam: 'MIN', homeTeam: 'DEN', awayScore: 0, homeScore: 0, status: 'scheduled', time: '10:30 PM', channel: 'NBC' },
];

function TeamBadge({ teamId }: { teamId: string }) {
  const team = teams.find(t => t.id === teamId);
  if (!team) return null;

  const colors: Record<string, string> = {
    PHI: 'bg-blue-500',
    BOS: 'bg-green-600',
    PHO: 'bg-orange-500',
    OKC: 'bg-blue-500',
    ORL: 'bg-blue-600',
    DET: 'bg-blue-500',
    POR: 'bg-red-600',
    SAS: 'bg-gray-700',
    TOR: 'bg-red-600',
    CLE: 'bg-purple-600',
    ATL: 'bg-red-500',
    NYK: 'bg-orange-500',
    MIN: 'bg-green-600',
    DEN: 'bg-yellow-500',
  };

  return (
    <div className={`${colors[teamId] || 'bg-gray-500'} w-10 h-10 rounded flex items-center justify-center text-white font-bold text-sm`}>
      {teamId}
    </div>
  );
}

function GameCard({ game, onRefresh }: { game: Game; onRefresh: () => void }) {
  const isLive = game.status === 'live';
  
  return (
    <div className={`bg-white rounded-lg shadow p-4 ${isLive ? 'ring-2 ring-green-500' : ''}`}>
      <div className="flex items-center justify-between mb-3">
        <span className={`px-2 py-1 rounded text-xs font-medium ${
          game.status === 'live' ? 'bg-green-100 text-green-800' :
          game.status === 'final' ? 'bg-gray-100 text-gray-600' :
          'bg-blue-100 text-blue-800'
        }`}>
          {game.status === 'live' ? `🔴 ${game.quarter}` : game.status === 'final' ? 'Final' : game.time}
        </span>
        <span className="text-xs text-gray-500">{game.channel}</span>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <TeamBadge teamId={game.awayTeam} />
          <div>
            <div className="font-semibold">{teams.find(t => t.id === game.awayTeam)?.city}</div>
            <div className="text-xs text-gray-500">{game.awayTeam}</div>
          </div>
        </div>
        <div className="text-2xl font-bold font-mono">
          {game.awayScore}
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-3">
        <div className="flex items-center gap-3">
          <TeamBadge teamId={game.homeTeam} />
          <div>
            <div className="font-semibold">{teams.find(t => t.id === game.homeTeam)?.city}</div>
            <div className="text-xs text-gray-500">{game.homeTeam}</div>
          </div>
        </div>
        <div className="text-2xl font-bold font-mono">
          {game.homeScore}
        </div>
      </div>
    </div>
  );
}

export default function ScoresPage() {
  const [games, setGames] = useState<Game[]>(initialGames);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isAutoRefresh, setIsAutoRefresh] = useState(true);

  // Simulate live score updates
  useEffect(() => {
    if (!isAutoRefresh) return;
    
    const interval = setInterval(() => {
      setGames(prev => prev.map(game => {
        if (game.status === 'scheduled') {
          // Randomly start some games
          if (Math.random() > 0.7) {
            return {
              ...game,
              status: 'live',
              quarter: 'Q1',
              awayScore: Math.floor(Math.random() * 20) + 10,
              homeScore: Math.floor(Math.random() * 20) + 10,
            };
          }
        } else if (game.status === 'live') {
          // Randomly update scores
          return {
            ...game,
            awayScore: game.awayScore + (Math.random() > 0.5 ? Math.floor(Math.random() * 5) + 1 : 0),
            homeScore: game.homeScore + (Math.random() > 0.5 ? Math.floor(Math.random() * 5) + 1 : 0),
          };
        }
        return game;
      }));
      setLastUpdated(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoRefresh]);

  const liveGames = games.filter(g => g.status === 'live');
  const scheduledGames = games.filter(g => g.status === 'scheduled');
  const finalGames = games.filter(g => g.status === 'final');

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold">Live Scores</h1>
              <p className="text-gray-400 mt-2">April 18, 2026 • Playoffs Day 1</p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsAutoRefresh(!isAutoRefresh)}
                className={`px-4 py-2 rounded font-medium ${isAutoRefresh ? 'bg-green-500' : 'bg-gray-600'}`}
              >
                {isAutoRefresh ? '🔄 Auto' : '⏸️ Paused'}
              </button>
              <button
                onClick={() => setLastUpdated(new Date())}
                className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700 transition"
              >
                Refresh
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Live Now */}
        {liveGames.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
              Live Now ({liveGames.length})
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {liveGames.map(game => (
                <GameCard key={game.id} game={game} onRefresh={() => {}} />
              ))}
            </div>
          </div>
        )}

        {/* Upcoming */}
        {scheduledGames.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Upcoming ({scheduledGames.length})</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {scheduledGames.map(game => (
                <GameCard key={game.id} game={game} onRefresh={() => {}} />
              ))}
            </div>
          </div>
        )}

        {/* Final */}
        {finalGames.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Final ({finalGames.length})</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {finalGames.map(game => (
                <GameCard key={game.id} game={game} onRefresh={() => {}} />
              ))}
            </div>
          </div>
        )}

        {/* Last Updated */}
        <div className="text-center text-gray-500 text-sm mt-8">
          Last updated: {new Date(lastUpdated).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}
          {isAutoRefresh && ' • Auto-refreshing every 5 seconds'}
        </div>
      </main>
    </div>
  );
}