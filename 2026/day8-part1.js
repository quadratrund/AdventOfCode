const input = require('../misc/load-input')().split('\n').filter(Boolean);
const data = Object.fromEntries(input.map(line => line.split(': ')));
const seed = String(data.Seed);
const start = Number(data['Password start']);
const length = Number(data['Password length']);
const end = start + length - 1;
let s = seed;
for (let i = 1; s.length < end; i++) {
  s += s.split('').slice(i - 1, 2 * i - 1).reverse().join('');
}
console.log(s);
const password = s.substring(start - 1, end);
console.log(password);