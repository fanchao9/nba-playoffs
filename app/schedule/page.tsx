
import React from 'react';

// Data for each round as columns, matching the image
const round1Matchups = [
	{ label: 'GSW/HOU', times: ['21:30', '4/23', '4/26', '4/28', '4/30', '5/2', '5/4'] },
	{ label: 'LAC/DEN', times: ['22:00', '4/21', '4/24', '4/27', '4/29', '5/1', '5/3'] },
	{ label: 'DET/NYK', times: ['19:30', '4/21', '4/24', '4/27', '4/29', '5/1', '5/3'] },
	{ label: 'MIL/IND', times: ['19:00', '4/22', '4/25', '4/27', '4/29', '5/2', '5/4'] },
	{ label: 'OKC/MEM', times: ['19:30', '4/22', '4/24', '4/26', '4/28', '5/1', '5/3'] },
	{ label: 'LAL/MIN', times: ['22:00', '4/22', '4/25', '4/27', '4/30', '5/2', '5/4'] },
	{ label: 'BOS/ORL', times: ['19:00', '4/23', '4/25', '4/27', '4/29', '5/1', '5/3'] },
	{ label: 'CLE/MIA', times: ['19:30', '4/23', '4/26', '4/28', '4/30', '5/2', '5/4'] },
];

const semiMatchups = [
	{ label: 'OKC/DEN', time: '21:30', dates: ['5/5', '5/7', '5/9', '5/11', '5/13', '5/15', '5/18'] },
	{ label: 'MIN/GSW', time: '21:30', dates: ['5/6', '5/8', '5/10', '5/12', '5/14', '5/18', '5/20'] },
	{ label: 'CLE/IND', time: '21:00', dates: ['5/4', '5/6', '5/9', '5/11', '5/13', '5/15', '5/18'] },
	{ label: 'BOS/NYK', time: '19:00', dates: ['5/5', '5/7', '5/10', '5/12', '5/14', '5/16', '5/19'] },
];

const confFinals = [
	{ label: 'OKC/MIN', time: '20:30', dates: ['5/20', '5/22', '5/24', '5/26', '5/28', '5/30', '6/1'] },
	{ label: 'IND/NYK', time: '20:00', dates: ['5/21', '5/23', '5/25', '5/27', '5/29', '5/31', '6/2'] },
];

const finals = [
	{ label: 'WEST/EAST', time: '20:00', dates: ['6/4', '6/7', '6/10', '6/13', '6/16', '6/19', '6/22'] },
];

type Round1Matchup = { label: string; times: string[] };
type LaterRoundMatchup = { label: string; time: string; dates: string[] };

interface RoundGridProps {
	title: string;
	matchups: Round1Matchup[] | LaterRoundMatchup[];
	isSemiOrFinal?: boolean;
}

function RoundGrid({ title, matchups, isSemiOrFinal = false }: RoundGridProps) {
	return (
		<div className="mb-12">
			<h2 className="text-2xl font-bold mb-2">{title}</h2>
			<div className="overflow-x-auto">
				<table className="min-w-full border text-center">
					<thead>
						<tr>
							<th className="border px-2 py-1 bg-gray-100">Game</th>
							{(matchups as (Round1Matchup[] | LaterRoundMatchup[])).map((m: any, i: number) => (
								<th key={i} className="border px-2 py-1 bg-gray-100">{m.label}</th>
							))}
						</tr>
					</thead>
					<tbody>
						<tr>
							<td className="border px-2 py-1 font-bold">Time</td>
							{(matchups as (Round1Matchup[] | LaterRoundMatchup[])).map((m: any, i: number) => (
								<td key={i} className="border px-2 py-1">{isSemiOrFinal ? m.time : m.times[0]}</td>
							))}
						</tr>
						{[...Array(7)].map((_, gameIdx) => (
							<tr key={gameIdx}>
								<td className="border px-2 py-1 font-bold">Game {gameIdx + 1}</td>
								{(matchups as (Round1Matchup[] | LaterRoundMatchup[])).map((m: any, i: number) => (
									<td key={i} className="border px-2 py-1">{isSemiOrFinal ? m.dates[gameIdx] : m.times[gameIdx + 1]}</td>
								))}
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}

export default function SchedulePage() {
	return (
		<div className="min-h-screen bg-gray-50">
			<header className="bg-gray-900 text-white py-8">
				<div className="max-w-6xl mx-auto px-4">
					<h1 className="text-4xl font-bold">2026 NBA Playoffs Schedule</h1>
					<p className="text-gray-400 mt-2">All game times are local. Matchups are placeholders for future rounds.</p>
				</div>
			</header>
			<main className="max-w-6xl mx-auto px-4 py-8">
				<RoundGrid title="Round 1" matchups={round1Matchups} />
				<RoundGrid title="Semi-Finals" matchups={semiMatchups} isSemiOrFinal />
				<RoundGrid title="Conference Finals" matchups={confFinals} isSemiOrFinal />
				<RoundGrid title="NBA Finals" matchups={finals} isSemiOrFinal />
			</main>
		</div>
	);
}
