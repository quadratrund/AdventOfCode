const input = require('../misc/load-input')().split('\n').filter(Boolean);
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
let lightsToCheck = Object.entries(connections);
/** @type {{ [id: string]: number; }} */
const distances = {};
for (let step = 0; lightsToCheck.length > 0; step++) {
  /** @type {typeof lightsToCheck} */
  const nextLightsToCheck = [];
  let light;
  while (light = lightsToCheck.shift()) {
    if (light[1].length === 2) {
      distances[light[0]] = 0;
    }
    const distance = distances[light[0]];
    if (distance === step) {
      for (const id of light[1]) {
        distances[id] ??= distance + 1;
      }
    } else {
      nextLightsToCheck.push(light);
    }
  }
  lightsToCheck = nextLightsToCheck;
}
const maxDistance = Math.max(...Object.values(distances));
const middleLight = Object.entries(distances).find(entry => entry[1] === maxDistance)[0]
console.log(middleLight);
