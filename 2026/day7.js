const input = require('../misc/load-input')().split('\n').filter(Boolean);
const Vector = require('../misc/vector');
const regex = /^([A-Z]+) is (?:at (\d+),(\d+)|([+-]\d+),([+-]\d+) from ([A-Z]+)|between ([A-Z]+) and ([A-Z]+))$/;

class Term {
  /**
   * @param {{ [ref: string]: number }} variables
   * @param {Vector} constant
   */
  constructor(variables, constant) {
    this.variables = variables;
    this.constant = constant;
  }

  get variableCount() {
    return Object.keys(this.variables).length;
  }
}

/** @type {{ [name: string]: Vector }} */
const constants = {};
const equations = input.map(line => {
  const match = line.match(regex);
  if (match[2] != null) {
    return new Term({[match[1]]: -1}, new Vector(Number(match[2]), Number(match[3])));
  } else if (match[4] != null) {
    return new Term({[match[1]]: -1, [match[6]]: 1}, new Vector(Number(match[4]), Number(match[5])));
  } else {
    return new Term({[match[1]]: -1, [match[7]]: 0.5, [match[8]]: 0.5}, Vector.zero);
  }
});

/**
 * @param {Term} equation
 * @param {string} name
 */
function useEquationToReplaceName(equation, name) {
  const otherEquationsWithName = equations.filter(e => e !== equation && e.variables[name]);
  const varFactorInEquation = equation.variables[name];
  const names = Object.keys(equation.variables);
  for (const otherEquation of otherEquationsWithName) {
    const factor = -otherEquation.variables[name] / varFactorInEquation;
    for (const currName of names) {
      otherEquation.variables[currName] ??= 0;
      otherEquation.variables[currName] += factor * equation.variables[currName];
      if (otherEquation.variables[currName] === 0) {
        delete otherEquation.variables[currName];
      }
    }
    otherEquation.constant = otherEquation.constant.add(equation.constant.multiply(factor));
  }
  const index = equations.indexOf(equation);
  equations.splice(index, 1);
}

function optimizeEquations() {
  let matchedEquationIndex = equations.findIndex(equation => equation.variableCount === 1);
  if (matchedEquationIndex !== -1) {
    const equation = equations[matchedEquationIndex];
    const name = Object.keys(equation.variables)[0];
    const factor = -1 / equation.variables[name];
    constants[name] = equation.constant.multiply(factor);
    equations.splice(matchedEquationIndex, 1);

    const equationsWithVariable = equations.filter(equation => equation.variables[name] != null);
    for (const equation of equationsWithVariable) {
      equation.constant = equation.constant.add(constants[name].multiply(equation.variables[name]));
      delete equation.variables[name];
    }
    return true;
  }

  matchedEquationIndex = equations.findIndex(equation => equation.variables.X);
  if (matchedEquationIndex === -1) {
    return false;
  }
  const equation = equations[matchedEquationIndex];
  const name = Object.keys(equation.variables).find(name => name !== 'X');
  const equationWithName = equations.find(equation => !equation.variables.X && equation.variables[name]);
  useEquationToReplaceName(equationWithName, name);
  return true;
}

while (optimizeEquations());
console.log('SHOVEL', String(constants.SHOVEL));
console.log('X', String(constants.X));