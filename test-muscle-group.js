const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');

const html = fs.readFileSync('index.html', 'utf8');
const match = html.match(/function muscleGroup\(v\)\{[\s\S]*?(?=function muscleIntensity)/);
assert.ok(match, 'muscleGroup should exist in index.html');

const context = {};
vm.runInNewContext(`${match[0]}; globalThis.muscleGroup = muscleGroup;`, context);
const { muscleGroup } = context;

for (const value of ['Cable', 'Cable Crossover', 'Cable Row', 'Stability Ball']) {
  assert.notEqual(muscleGroup(value), 'Core', `${value} must not be classified as Core`);
}

for (const value of ['Core', 'Abs', 'Abdominal Crunch', 'Oblique Raise', 'Waist']) {
  assert.equal(muscleGroup(value), 'Core', `${value} should be classified as Core`);
}

console.log('muscleGroup regression tests passed');
