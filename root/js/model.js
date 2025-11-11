/*  Confidence interval = mean ± t**(σ/√n)
We use the last 8 games (half-season) as n.
t* ≈ 1.415 for 80 % two-sided with 7 df.
Edge = (model_mean - line) / σ
We rank by edge desc and take top-5 across all games.
*/
const T80 = 1.415; // t-critical 80 %, df=7
export function confidenceInterval(history, line) {
const n = history.length;
if (n < 3) return { edge: 0, lower: 0, upper: 0 };
const mean = history.reduce((a,b)=>a+b,0)/n;
const variance = history.reduce((a,b)=>a+(b-mean)**2,0)/(n-1);
const std = Math.sqrt(variance);
const se = std / Math.sqrt(n);
const lower = mean - T80 * se;
const upper = mean + T80 * se;
const edge = (mean - line) / std; // unit-less
return { edge, lower, upper, mean, std };
}