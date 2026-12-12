const input = require('../misc/load-input')().split('\n').filter(Boolean);

const Vector = require('../misc/vector');

/** @type {{ [id: string]: string[]; }} */
const connections = {};
for (const line of input) {
  const [left, rightList] = line.split('-');
  for (const right of rightList.split(',')) {
    connections[left] ??= [];
    connections[right] ??= [];
    connections[left].push(right);
    connections[right].push(left);
  }
}
const first = Object.entries(connections).find(([, value]) => value.length === 2);
const grid = [[first[0], first[1][0]], [first[1][1]]];
for (let x = 1; connections[grid[0][x]].length === 3; x++) {
  grid[0][x + 1] = connections[grid[0][x]].find(id => id !== grid[0][x - 1] && connections[id].length < 4);
}
for (let y = 1; connections[grid[y][0]].length === 3; y++) {
  grid[y + 1] = [connections[grid[y][0]].find(id => id !== grid[y - 1][0] && connections[id].length < 4)];
}
const maxX = grid[0].length - 1;
const maxY = grid.length - 1;
for (let y = 1; y <= maxY; y++) {
  for (let x = 1; x <= maxX; x++) {
    const idsFromLeft = connections[grid[y][x - 1]];
    grid[y][x] = connections[grid[y - 1][x]].find(id => idsFromLeft.includes(id) && id !== grid[y - 1][x - 1]);
  }
}

function getPositionOf(id) {
  const y = grid.findIndex(row => row.includes(id));
  const x = grid[y].indexOf(id);
  return new Vector(x, y);
}

const refPoints = {
  1: getPositionOf('1'),
  2: getPositionOf('2'),
  3: getPositionOf('3'),
}

// check if x and y are swapped
if (refPoints[2].x > refPoints[1].x && refPoints[2].x > refPoints[3].x) {
  grid.splice(0, Infinity, ...grid[0].map((_, x) => grid.map(row => row[x])));
  refPoints[1] = getPositionOf('1');
  refPoints[2] = getPositionOf('2');
  refPoints[3] = getPositionOf('3');
}

// check if x is reverse
if (refPoints[1].x > refPoints[3].x) {
  for (const row of grid) {
    row.reverse();
  }
  refPoints[1] = getPositionOf('1');
  refPoints[2] = getPositionOf('2');
  refPoints[3] = getPositionOf('3');
}

// check if y is reverse
if (refPoints[1].y > refPoints[3].y) {
  grid.reverse();
  refPoints[1] = getPositionOf('1');
  refPoints[2] = getPositionOf('2');
  refPoints[3] = getPositionOf('3');
}

const offset = new Vector(47,30).subtract(refPoints[1]);
const posOf2026 = getPositionOf('2026').add(offset);

console.log(`1: ${refPoints[1]}`);
console.log(`2: ${refPoints[2]}`);
console.log(`3: ${refPoints[3]}`);
console.log(`2026: ${posOf2026}`);
