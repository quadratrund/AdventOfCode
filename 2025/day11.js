const input = require('../misc/load-input')().split('\n').filter(Boolean).map(line => line.split(': ')).map(line => [ line[0], line[1].split(' ')]);
const map = Object.fromEntries(input);
const wayCounts = { out: 1 };

function findWays(from) {
  if (wayCounts[from] != null) {
    return wayCounts[from];
  }
  const connections = map[from];
  const wayCount = connections.map(node => findWays(node)).reduce((a, b) => a + b);
  wayCounts[from] = wayCount;
  return wayCount;
}

const wayCount1 = findWays('you');
console.log(wayCount1);

// -----

const wayCountObjs = { out: { none: 1, fft: 0, dac: 0, both: 0 }};
function findWays2(from) {
  if (wayCountObjs[from] != null) {
    return wayCountObjs[from];
  }
  const connections = map[from];
  const wayCount = connections.map(node => findWays2(node)).reduce((a, b) => ({
    none: a.none + b.none,
    fft: a.fft + b.fft,
    dac: a.dac + b.dac,
    both: a.both + b.both
  }));
  switch (from) {
    case 'fft':
      wayCount.fft = wayCount.none;
      wayCount.both = wayCount.dac;
      break;
    case 'dac':
      wayCount.dac = wayCount.none;
      wayCount.both = wayCount.fft;
      break;
  }
  wayCountObjs[from] = wayCount;
  return wayCount;
}

const wayCount2 = findWays2('svr');
console.log(wayCount2);