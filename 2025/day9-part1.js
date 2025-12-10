const Vector = require('../misc/vector');
const input = require('../misc/load-input')().split('\n').filter(Boolean).map(line => line.split(',').map(Number)).map(line => new Vector(...line));

class RectangleWithBorder {
  /**
   * @param {Vector} cornerA 
   * @param {Vector} cornerB 
   */
  constructor(cornerA, cornerB) {
    this.left = Math.min(cornerA.x, cornerB.x);
    this.top = Math.min(cornerA.y, cornerB.y);
    this.right = Math.max(cornerA.x, cornerB.x);
    this.bottom = Math.max(cornerA.y, cornerB.y);
    this.size = (this.right - this.left + 1) * (this.bottom - this.top + 1);
  }

  /**
   * @param {Vector} point 
   */
  isPointInsideAndNotOnBorder(point) {
    return this.left < point.x
      && this.top < point.y
      && this.right > point.x
      && this.bottom > point.y;
  }
}

const rectangles = input
  .flatMap((tileA, indexA) => input
    .slice(0, indexA)
    .map((tileB) => new RectangleWithBorder(tileA, tileB))
  )
  .sort((a, b) => b.size - a.size);
console.log(rectangles[0].size);