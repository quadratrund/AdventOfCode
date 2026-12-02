const line = require('../misc/load-input')().trim();
const waypointPattern = 'roygbv';
const programPositions = line.split('').map(color => waypointPattern.indexOf(color));

function calcDistance() {
  const loops = programPositions.filter((newPosition, index) => (programPositions[index - 1] ?? 0) >= newPosition).length;
  const distance = loops * waypointPattern.length + programPositions.at(-1);
  console.log(distance);
}

calcDistance();

programPositions.sort((a, b) => (b || waypointPattern.length) - (a || waypointPattern.length));
calcDistance();