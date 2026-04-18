// 2025-26 NBA Standings as of April 18, 2026
// Data sourced from Basketball Reference

export interface Team {
  id: string;
  name: string;
  city: string;
  wins: number;
  losses: number;
  conference: 'East' | 'West';
  seed?: number;
  status: 'playoffs' | 'play-in' | 'eliminated';
}

export interface Division {
  name: string;
  teams: Team[];
}

export const teams: Team[] = [
  // Eastern Conference
  { id: 'DET', name: 'Pistons', city: 'Detroit', wins: 60, losses: 22, conference: 'East', seed: 1, status: 'playoffs' },
  { id: 'BOS', name: 'Celtics', city: 'Boston', wins: 56, losses: 26, conference: 'East', seed: 2, status: 'playoffs' },
  { id: 'NYK', name: 'Knicks', city: 'New York', wins: 53, losses: 29, conference: 'East', seed: 3, status: 'playoffs' },
  { id: 'CLE', name: 'Cavaliers', city: 'Cleveland', wins: 52, losses: 30, conference: 'East', seed: 4, status: 'playoffs' },
  { id: 'TOR', name: 'Raptors', city: 'Toronto', wins: 46, losses: 36, conference: 'East', seed: 5, status: 'playoffs' },
  { id: 'ATL', name: 'Hawks', city: 'Atlanta', wins: 46, losses: 36, conference: 'East', seed: 6, status: 'playoffs' },
  { id: 'PHI', name: '76ers', city: 'Philadelphia', wins: 45, losses: 37, conference: 'East', seed: 7, status: 'playoffs' },
  { id: 'ORL', name: 'Magic', city: 'Orlando', wins: 45, losses: 37, conference: 'East', seed: 8, status: 'playoffs' },
  { id: 'CHO', name: 'Hornets', city: 'Charlotte', wins: 44, losses: 38, conference: 'East', seed: 9, status: 'play-in' },
  { id: 'MIA', name: 'Heat', city: 'Miami', wins: 43, losses: 39, conference: 'East', seed: 10, status: 'play-in' },
  { id: 'MIL', name: 'Bucks', city: 'Milwaukee', wins: 32, losses: 50, conference: 'East', status: 'eliminated' },
  { id: 'CHI', name: 'Bulls', city: 'Chicago', wins: 31, losses: 51, conference: 'East', status: 'eliminated' },
  { id: 'BRK', name: 'Nets', city: 'Brooklyn', wins: 20, losses: 62, conference: 'East', status: 'eliminated' },
  { id: 'IND', name: 'Pacers', city: 'Indiana', wins: 19, losses: 63, conference: 'East', status: 'eliminated' },
  { id: 'WAS', name: 'Wizards', city: 'Washington', wins: 17, losses: 65, conference: 'East', status: 'eliminated' },

  // Western Conference
  { id: 'OKC', name: 'Thunder', city: 'Oklahoma City', wins: 64, losses: 18, conference: 'West', seed: 1, status: 'playoffs' },
  { id: 'SAS', name: 'Spurs', city: 'San Antonio', wins: 62, losses: 20, conference: 'West', seed: 2, status: 'playoffs' },
  { id: 'DEN', name: 'Nuggets', city: 'Denver', wins: 54, losses: 28, conference: 'West', seed: 3, status: 'playoffs' },
  { id: 'LAL', name: 'Lakers', city: 'Los Angeles', wins: 53, losses: 29, conference: 'West', seed: 4, status: 'playoffs' },
  { id: 'HOU', name: 'Rockets', city: 'Houston', wins: 52, losses: 30, conference: 'West', seed: 5, status: 'playoffs' },
  { id: 'MIN', name: 'Timberwolves', city: 'Minnesota', wins: 49, losses: 33, conference: 'West', seed: 6, status: 'playoffs' },
  { id: 'PHO', name: 'Suns', city: 'Phoenix', wins: 45, losses: 37, conference: 'West', seed: 7, status: 'playoffs' },
  { id: 'POR', name: 'Trail Blazers', city: 'Portland', wins: 42, losses: 40, conference: 'West', seed: 8, status: 'playoffs' },
  { id: 'LAC', name: 'Clippers', city: 'Los Angeles', wins: 42, losses: 40, conference: 'West', seed: 9, status: 'play-in' },
  { id: 'GSW', name: 'Warriors', city: 'Golden State', wins: 37, losses: 45, conference: 'West', seed: 10, status: 'play-in' },
  { id: 'NOP', name: 'Pelicans', city: 'New Orleans', wins: 26, losses: 56, conference: 'West', status: 'eliminated' },
  { id: 'DAL', name: 'Mavericks', city: 'Dallas', wins: 26, losses: 56, conference: 'West', status: 'eliminated' },
  { id: 'MEM', name: 'Grizzlies', city: 'Memphis', wins: 25, losses: 57, conference: 'West', status: 'eliminated' },
  { id: 'SAC', name: 'Kings', city: 'Sacramento', wins: 22, losses: 60, conference: 'West', status: 'eliminated' },
  { id: 'UTA', name: 'Jazz', city: 'Utah', wins: 22, losses: 60, conference: 'West', status: 'eliminated' },
];

export const getEastStandings = () => 
  teams.filter(t => t.conference === 'East').sort((a, b) => b.wins - a.wins);

export const getWestStandings = () => 
  teams.filter(t => t.conference === 'West').sort((a, b) => b.wins - a.wins);

export const getTeamById = (id: string) => teams.find(t => t.id === id);