const input = require('../misc/load-input')().split('\n').filter(Boolean);
const machines = input.map(line => ({
  indicators: line.replace(/[^.#]/g, '').split('').map((char, index) => char === '#' ? 2**index : 0).reduce((a, b) => a + b),
  buttons: Array.from(line.matchAll(/(?<=\()[0-9,]+(?=\))/g)).map(match => match[0].split(',').map(Number).map(x => 2**x).reduce((a, b) => a + b))
}))

/**
 * 
 * @param {typeof machines[number]} machine
 */
function findMinButtonPressesForMachine(machine) {
  if (machine.indicators === 0) {
    return 0;
  }
  let prevCombinations = [{
    value: 0,
    buttonsIndices: []
  }];
  /**
   * @type {typeof prevCombinations[number] | undefined}
   */
  let combination; 
  while (combination = prevCombinations.shift()) {
    const newCombinations = machine.buttons.slice(0, Math.min(machine.buttons.length, ...combination.buttonsIndices)).map((button, index) => ({
      value: combination.value ^ button,
      buttonsIndices: [ ...combination.buttonsIndices, index ]
    }));
    const match = newCombinations.find(x => x.value === machine.indicators);
    if (match) {
      return match.buttonsIndices.length;
    }
    prevCombinations.push(...newCombinations);
  }
  return NaN;
}

const minButtonPresses = machines.map(findMinButtonPressesForMachine).reduce((a, b) => a + b);
console.log(minButtonPresses)