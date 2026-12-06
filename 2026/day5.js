const buttons = require('../misc/load-input')().trim().split(' ');
const parsedButtons = buttons.map(button => {
  if (button === '[oct]') {
    return { type: 'oct' }
  } else if (button === '[bksp]') {
    return { type: 'bksp' };
  }
  const match = /\[([/*]?)(\d)(->(\d))?\]/.exec(button);
  if (match[1] === '/') {
    return { type: '/A', A: Number(match[2]) };
  } else if (match[1] === '*') {
    return { type: '*A', A: Number(match[2]) };
  } else if (match[3]) {
    return { type: 'A->B', A: Number(match[2]), B: Number(match[4]) };
  } else {
    return { type: 'A', A: Number(match[2]) };
  }
});
function applyButton(value, button) {
  switch (button.type) {
    case 'oct':
      return Number(value.toString(8));
    case 'bksp':
      return Math.floor(value / 10);
    case 'A':
      return value * 10 + button.A;
    case '*A':
      return value * button.A;
    case '/A':
      return Math.floor(value / button.A);
    case 'A->B':
      return Number(String(value).replaceAll(String(button.A), String(button.B)));
  }
}
const foundNumbers = new Set([0]);
let prevFindings = new Set([0]);
let step = 1;
while (prevFindings.size > 0) {
  const currFindings = new Set();
  for (const prevValue of prevFindings) {
    for (const button of parsedButtons) {
      const value = applyButton(prevValue, button);
      if (value < 10000 && !foundNumbers.has(value)) {
        foundNumbers.add(value);
        currFindings.add(value);
      }
    }
  }
  prevFindings = currFindings;
  console.log(step++, Array.from(foundNumbers).reduce((a, b) => a + b, 0))
}