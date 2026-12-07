const input = require('../misc/load-input')().split('\n').filter(Boolean);
const Vector = require('../misc/vector');
const regex = /^([A-Z]+) is (?:at (\d+),(\d+)|([+-]\d+),([+-]\d+) from ([A-Z]+)|between ([A-Z]+) and ([A-Z]+))$/;
const allInstructionList = input.map(line => {
  const match = line.match(regex);
  const name = match[1];
  let type;
  if (match[2] != null) {
    type = 'at';
  } else if (match[4] != null) {
    type = 'from';
  } else {
    type = 'between';
  }
  switch (type) {
    case 'at':
      return { name, type, position: new Vector(Number(match[2]), Number(match[3])) };
    case 'from':
      return { name, type, offset: new Vector(Number(match[4]), Number(match[5])), ref: match[6] };
    case 'between':
      return { name, type, ref1: match[7], ref2: match[8] };
  }
});
const instructions = Object.fromEntries(allInstructionList.map(instruction => [instruction.name, instruction]));

function locate(name) {
  const instruction = instructions[name];
  switch (instruction.type) {
    case 'at':
      return instruction.position;
    case 'from': {
      const position = locate(instruction.ref).add(instruction.offset);
      instructions[name] = { type: 'at', position };
      return position;
    }
    case 'between': {
      const position = locate(instruction.ref1).add(locate(instruction.ref2)).multiply(0.5);
      instructions[name] = { type: 'at', position };
      return position;
    }
  }
}

const shovel = locate('SHOVEL');
console.log(shovel);