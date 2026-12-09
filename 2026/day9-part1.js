const board = require('../misc/load-input')().split('\n').filter(Boolean).map(line => line.split(''));
const Vector = require('../misc/vector');
const tiles = {
  '#': { north: false, west: false, east: false, south: false },
  '|': { north: true, west: false, east: false, south: true },
  '-': { north: false, west: true, east: true, south: false },
  'F': { north: false, west: false, east: true, south: true },
  '7': { north: false, west: true, east: false, south: true },
  'L': { north: true, west: false, east: true, south: false },
  'J': { north: true, west: true, east: false, south: false }
};

function getTileOfPos(pos) {
  const char = board[pos.y]?.[pos.x] ?? '#';
  return tiles[char];
}

function getTileChar(tile) {
  return Object.entries(tiles).find(item => ['north', 'west', 'east', 'south'].every(dir => item[1][dir] === tile[dir]))[0];
}

const toDo = board.flatMap((row, y) => row.map((tile, x) => tile === '.' ? new Vector(x, y) : null).filter(x => x != null));
let currPos;
while (currPos = toDo.shift()) {
  if (board[currPos.y]?.[currPos.x] !== '.') {
    continue;
  }
  let north = getTileOfPos(currPos.add(Vector.north))?.south;
  let west = getTileOfPos(currPos.add(Vector.west))?.east;
  let east = getTileOfPos(currPos.add(Vector.east))?.west;
  let south = getTileOfPos(currPos.add(Vector.south))?.north;
  const trueCount = [ north, west, east, south ].filter(x => x === true).length;
  const falseCount = [ north, west, east, south ].filter(x => x === false).length;
  if (trueCount === 2) {
    north ??= false;
    west ??= false;
    east ??= false;
    south ??= false;
  } else if (falseCount === 2) {
    north ??= true;
    west ??= true;
    east ??= true;
    south ??= true;
  } else {
    continue;
  }
  const tile = { north, west, east, south };
  board[currPos.y][currPos.x] = getTileChar(tile);
  toDo.push(currPos.add(Vector.north), currPos.add(Vector.west), currPos.add(Vector.east), currPos.add(Vector.south));
}

console.log(board.map(row => row.join('')).join('\n'))

const basePrintTimes = {
  '|': 2,
  '-': 3,
  'F': 5,
  '7': 7,
  'L': 11,
  'J': 13, 
};

const times = board.map((row, y) => row.map((char, x) => (basePrintTimes[char] ?? 0) * (1 + y + 1000 * x)));
const timeSum = times.flat().reduce((a, b) => a + b, 0);
console.log(timeSum);