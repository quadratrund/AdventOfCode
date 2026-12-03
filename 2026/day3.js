const map = require('../misc/load-input')().split('\n').filter(Boolean);
const Vector = require('../misc/vector');

const trees = map.map(line => Array.from(line.matchAll(/#/g)).map(match => match.index));
const squares = trees.flatMap((line, y1) =>
  line.flatMap((x1, xIndex) => line
    .slice(xIndex + 1)
    .map(x2 => ({ x1, x2, y1, y2: y1 - x1 + x2 }))
    .filter(square => {
      const line = trees[square.y2] ?? [];
      return line.includes(square.x1) && line.includes(square.x2);
    })
  )
);
console.log(squares.length);


const points = trees.flatMap((line, y) => line.map(x => new Vector(x, y)));
const pointGroups = points.flatMap((point1, index) => points
  .slice(index + 1)
  .filter(point2 => point1.x < point2.x)
  .map(point2 => {
    const diff = point2.subtract(point1);
    const point3 = point1.add(diff.turnRight());
    const point4 = point3.add(diff);
    return { point1, point2, point3, point4 };
  })
  .filter(group => trees[group.point3.y]?.includes(group.point3.x) && trees[group.point4.y]?.includes(group.point4.x))
);
console.log(pointGroups.length);
