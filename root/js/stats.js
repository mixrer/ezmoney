import { playerStats } from '../api.html';
export async function last8Games(player, team, category) {
// category ∈ ['receptions','rushing+yards','touchdowns']
const raw = await playerStats(player, team);
if (!raw) return [];
const games = raw.games.filter(g => g.games.minutes > 0).slice(-8);
if (category === 'receptions') return games.map(g => g.games.receptions);
if (category === 'touchdowns') return games.map(g => g.games.touchdowns);
if (category === 'rushing+yards') return games.map(g => g.games.rushing + g.games.receiving);
return [];
}