const input = require('../misc/load-input')().split('\n').filter(Boolean);
const data = Object.fromEntries(input.map(line => line.split(': ')));
const seed = String(data.Seed);
const start = Number(data['Password start']) + 100000000000000;
const length = Number(data['Password length']);


function stepOfPosition(pos) {
  const generatedPos = pos - seed.length;
  if (generatedPos < 1) {
    return 0;
  }
  // n*(n+1)/2=L
  // n^2+n-2L=0
  // n=-1/2±sqrt(1/4+2L)
  return Math.ceil(-0.5+Math.sqrt(0.25 + 2 * generatedPos));
}

function lengthOfStep(step) {
  return step*(step+1)/2+seed.length;
}

function sourcePosOfPosition(pos) {
  const step = stepOfPosition(pos);
  const length = lengthOfStep(step);
  return step + length - pos;
}

function originalSourcePosOfPosition(pos) {
  while (pos > seed.length) {
    pos = sourcePosOfPosition(pos);
  }
  return pos;
}

function letterAtPosition(pos) {
  const originalPos = originalSourcePosOfPosition(pos);
  return seed.substring(originalPos - 1, originalPos);
}

function generatePw(start, length) {
  const result = [];
  for (let i = 0; i < length; i++) {
    result.push(letterAtPosition(start + i));
  }
  return result.join('');
}

console.log(generatePw(start, length));