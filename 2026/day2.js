const line = require('../misc/load-input')().trim();
const waypointPattern = 'roygbv';
const waypointPositions = Object.fromEntries(waypointPattern.split('').map((color, index) => [color, index]));
const programPositions = line.split('').map(color => waypointPositions[color]);

function runProgram() {
  let position = 0;
  let distance = 0;
  for (const newPosition of programPositions) {
    if (position >= newPosition) {
      distance += waypointPattern.length;
    }
    distance += newPosition - position;
    position = newPosition;
  }
  console.log(distance);
}

runProgram();

programPositions.sort((a, b) => (b || 6) - (a || 6));
runProgram();