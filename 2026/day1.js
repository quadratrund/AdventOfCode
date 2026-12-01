const lines = require('../misc/load-input')().split('\n').filter(Boolean).map(Number);
const counters = {};
for (const id of lines) {
  counters[id] ??= 0;
  counters[id]++;
}
const entries = Object.entries(counters).sort(([, countA], [, countB]) => countB - countA);
const result1 = entries.slice(0, 3).map(([id]) => Number(id)).reduce((prev, curr) => prev * curr);
console.log(result1);

const result2 = entries.reverse().slice(0, 3).map(([id]) => Number(id)).reduce((prev, curr) => prev * curr);
console.log(result2);