import { gamesNextWeek } from '../api.html';
import { relevantBooks, relevantMarkets } from './odds.js';
import { last8Games } from './stats.js';
import { confidenceInterval } from './model.js';
const container = document.getElementById('schedule');
function rowHTML(g, picks) {
const date = new Date(g.commence_time).toLocaleString();
return 
 
    <tr>
      <td>${g.home_team} vs ${g.away_team}</td>
      <td>${date}</td>
      <td>${g.stadium || 'TBD'}</td>
      <td>${picks.map(p =>
<div>
).join('')}</td>
    </tr>
;
}
async function load() {
const games = await gamesNextWeek();
const allPicks = [];
for (const g of games) {
const books = relevantBooks(g.bookmakers);
const markets = relevantMarkets(books);
const gamePicks = [];
for (const m of markets) {
  for (const outcome of m.outcomes) {
    const player = outcome.description;
    const line   = outcome.point;
    const cat = m.key.match(/receptions/i) ? 'receptions' :
                m.key.match(/touchdown/i)  ? 'touchdowns' :
                'rushing+yards';
    const hist = await last8Games(player, g.home_team, cat) ||
                 await last8Games(player, g.away_team, cat) || [];
    const { edge } = confidenceInterval(hist, line);
    if (edge > 0) gamePicks.push({ edge, text: `${player} ${m.key} ${line}` });
  }
}
gamePicks.sort((a,b)=>b.edge-a.edge);
const top5 = gamePicks.slice(0,5);
container.insertAdjacentHTML('beforeend', rowHTML(g, top5));
}
}
load();