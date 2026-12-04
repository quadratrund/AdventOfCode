const barcodes = require('../misc/load-input')().split('\n').filter(Boolean);

function getInstructionCountForBarcode(barcode) {
  let patternLength = 0;
  let rerunRequired = true;
  do {
    rerunRequired = false;
    patternLength++;
    const pattern = new Array(patternLength).fill(null);
    for (let i = 0; i < barcode.length; i++) {
      if (barcode[i] === '?') {
        continue;
      }
      if (pattern[i % patternLength] == null) {
        pattern[i % patternLength] = barcode[i];
        continue;
      }
      if (pattern[i % patternLength] !== barcode[i]) {
        rerunRequired = true;
        break;
      }
    }
  } while (rerunRequired);
  return patternLength;
}

const instructionCounts = barcodes.map(getInstructionCountForBarcode);
console.log(instructionCounts.reduce((a, b) => a + b, 0));


const singleCodeInstructionCount = getInstructionCountForBarcode(barcodes.join(''));
console.log(singleCodeInstructionCount);