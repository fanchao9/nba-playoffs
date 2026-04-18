'use client';

import { getEastStandings, getWestStandings, Team } from '../data/standings';

function TeamRow({ team, rank }: { team: Team; rank: number }) {
    const statusColors = {
        playoffs: 'bg-green-100 text-green-800',
        'play-in': 'bg-yellow-100 text-yellow-800',
        eliminated: 'bg-gray-100 text-gray-500',
    };

    const espnIdMap: Record<string, string> = {
    'NOP': 'no',
    'UTA': 'utah',
    'NYK': 'ny',   // Sometimes NYK needs to be NY
    'GSW': 'gs',   // Sometimes GSW needs to be GS
    'SAS': 'sa',   // Sometimes SAS needs to be SA
    };

    const logoId = espnIdMap[team.id] || team.id.toLowerCase();

    const logoUrl = `https://a.espncdn.com/combiner/i?img=/i/teamlogos/nba/500/scoreboard/${logoId}.png&h=40&w=40`;
    return (
        <tr className="border-b border-gray-200 hover:bg-gray-50">
            <td className="py-3 px-4 font-medium">{rank}</td>
            <td className="py-3 px-4">
                <div className="flex items-center gap-3">
                    {/* Team Logo */}
                    <img
                        src={logoUrl}
                        alt={`${team.name} logo`}
                        className="w-8 h-8 object-contain"
                        onError={(e) => {
                            // Fallback if logo fails to load
                            (e.target as HTMLImageElement).style.display = 'none';
                        }}
                    />
                    <div className="flex items-center gap-2">
                        <span className="font-semibold">{team.id}</span>
                        <span className="text-gray-600 hidden sm:inline">
                            {team.city} {team.name}
                        </span>
                    </div>
                </div>
            </td>
            <td className="py-3 px-4 text-center">
                <span className={`px-2 py-1 rounded text-xs font-medium ${statusColors[team.status]}`}>
                    {team.seed ? `Seed ${team.seed}` : team.status}
                </span>
            </td>
            <td className="py-3 px-4 text-center font-mono">{team.wins}</td>
            <td className="py-3 px-4 text-center font-mono">{team.losses}</td>
            <td className="py-3 px-4 text-center font-mono font-semibold">
                {team.wins + team.losses === 0 ? '-' : (team.wins / (team.wins + team.losses)).toFixed(3).replace('0.', '.')}
            </td>
        </tr>
    );
}

function ConferenceStandings({ title, teams }: { title: string; teams: Team[] }) {
    return (
        <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="bg-gray-900 text-white px-6 py-4">
                <h2 className="text-xl font-bold">{title}</h2>
            </div>
            <table className="w-full">
                <thead className="bg-gray-100 text-left text-sm text-gray-600">
                    <tr>
                        <th className="py-3 px-4 w-16">#</th>
                        <th className="py-3 px-4">Team</th>
                        <th className="py-3 px-4 text-center w-28">Status</th>
                        <th className="py-3 px-4 text-center w-16">W</th>
                        <th className="py-3 px-4 text-center w-16">L</th>
                        <th className="py-3 px-4 text-center w-20">PCT</th>
                    </tr>
                </thead>
                <tbody>
                    {teams.map((team, index) => (
                        <TeamRow key={team.id} team={team} rank={index + 1} />
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default function StandingsPage() {
    const eastTeams = getEastStandings();
    const westTeams = getWestStandings();

    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-gray-900 text-white py-8">
                <div className="max-w-6xl mx-auto px-4">
                    <h1 className="text-4xl font-bold">2025-26 NBA Standings</h1>
                    <p className="text-gray-400 mt-2">Regular Season • As of April 18, 2026</p>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-4 py-8">
                <div className="grid md:grid-cols-2 gap-8">
                    <ConferenceStandings title="Eastern Conference" teams={eastTeams} />
                    <ConferenceStandings title="Western Conference" teams={westTeams} />
                </div>

                <div className="mt-8 flex gap-4 justify-center">
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded text-sm">Clinched Playoffs</span>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded text-sm">Play-In Tournament</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded text-sm">Eliminated</span>
                </div>
            </main>
        </div>
    );
}