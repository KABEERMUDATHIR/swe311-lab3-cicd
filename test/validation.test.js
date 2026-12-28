const test = require("node:test");
const assert = require("node:assert");
const { validateStudentId } = require("../validation");

test("accepts a valid student ID", () => {
  assert.strictEqual(validateStudentId("FUTM12345"), true);
});

test("rejects an empty student ID", () => {
  assert.strictEqual(validateStudentId(""), false);
});

test("rejects a student ID containing only spaces", () => {
  assert.strictEqual(validateStudentId("   "), false);
});

test("rejects a non-string student ID", () => {
  assert.strictEqual(validateStudentId(12345), false);
});