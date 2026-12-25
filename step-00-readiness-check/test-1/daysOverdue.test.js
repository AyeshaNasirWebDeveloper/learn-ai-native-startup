
const assert = require("node:assert/strict");
const { daysOverdue } = require("./daysOverdue.js");

// Test 1: A bill due today is not overdue.
assert.equal(
  daysOverdue("2026-12-20", "2026-12-20"),
  0
);

// Test 2: A bill due in the future is not overdue.
assert.equal(
  daysOverdue("2026-12-22", "2026-12-20"),
  0
);

// Test 3: A bill overdue by five calendar days returns 5.
assert.equal(
  daysOverdue("2026-12-15", "2026-12-20"),
  5
);

console.log("All Test 1 cases passed.");
