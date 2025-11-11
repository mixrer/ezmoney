const DESIRED = [
/receptions/i,
/anytime touchdown/i,
/rush.*receive.*yards|yards.*rush.*receive/i
];
export function relevantBooks(bookmakers) {
const fanduel = bookmakers?.find(b => b.key === 'fanduel');
return fanduel ? fanduel.markets : [];
}
export function relevantMarkets(markets) {
return markets.filter(m => DESIRED.some(re => re.test(m.key)));
}
