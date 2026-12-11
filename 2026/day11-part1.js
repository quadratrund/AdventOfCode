const input = require('../misc/load-input')().split('\n').filter(Boolean);
const regex = /^acc = (?:acc \+ (-?\d+)|(-?\d+) - acc)(?: if acc ([<>]) (-?\d+))?$/;
const instructions = input
  .map(line => regex.exec(line))
  .map(match => ({
    action: match[1] ? '+' : '-',
    value: Number(match[1] ?? match[2]),
    conditionType: match[3],
    conditionValue: Number(match[4])
  }));
const result = instructions.reduce((acc, instruction) => {
  switch (instruction.conditionType) {
    case '<':
      if (acc >= instruction.conditionValue) {
        return acc;
      }
      break;
    case '>':
      if (acc <= instruction.conditionValue) {
        return acc;
      }
      break;
  }
  switch (instruction.action) {
    case '+':
      return acc + instruction.value;
    case '-':
      return instruction.value - acc;
  }
}, 2026)
console.log(result)