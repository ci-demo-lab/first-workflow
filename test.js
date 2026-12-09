const assert = require("node:assert");
const { add } = require("./app.js");

assert.equal(add(2, 3), 5);
assert.equal(add(-1, 1), 0);
assert.equal(add(0, 0), 0);

console.log("3 checks passed");
