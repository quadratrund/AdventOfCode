const regions = require('../misc/load-input')().split('\n\n').map(block => block.split('\n').filter(Boolean).map(line => line.split('')));
const Vector = require('../misc/vector');

function findShelter(region, startPos) {
  let currentPositions = [startPos.toString()];
  for (let step = 1; currentPositions.length > 0; step++) {
    const nextPositions = [];
    let position;
    while (position = currentPositions.shift()) {
      const pos = Vector.fromString(position);
      for (const dir of [Vector.north, Vector.west, Vector.east, Vector.south]) {
        const nextPos = pos.add(dir);
        if (region[nextPos.y]?.[nextPos.x] === 'S') {
          return step;
        }
        if (region[nextPos.y]?.[nextPos.x] === '.') {
          region[nextPos.y][nextPos.x] = step;
          nextPositions.push(nextPos.toString());
        }
      }
    }
    currentPositions = nextPositions;
  }
}

const instructionsPerRegion = regions.map(region => {
  const robots = region.flatMap((row, y) => {
    let x = -1;
    const robots = [];
    while ((x = row.indexOf('@', x + 1)) !== -1) {
      robots.push(new Vector(x, y));
    }
    return robots;
  });
  const neededInstructions = robots.map(robot => findShelter(region, robot)).reduce((a, b) => a + b, 0);
  return neededInstructions;
});
const result = instructionsPerRegion.reduce((a, b) => a * b);
console.log(result);