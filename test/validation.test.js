const test = require("node:test");
const assert = require("node:assert");
const { validateStudentId } = require("../validation");

test("accepts the existing FUTM student ID format", () => {
  assert.strictEqual(validateStudentId("FUTM12345"), true);
});

test("accepts the new FUTMINNA matric number format", () => {
  assert.strictEqual(validateStudentId("2025/2/102439SW"), true);
});

test("accepts student IDs with different digit lengths", () => {
  assert.strictEqual(validateStudentId("2025/2/123SW"), true);
});

test("rejects an empty student ID", () => {
  assert.strictEqual(validateStudentId(""), false);
});

test("rejects an ID containing only spaces", () => {
  assert.strictEqual(validateStudentId("   "), false);
});

test("rejects an ID with incorrect separators", () => {
  assert.strictEqual(validateStudentId("2025-2-102439SW"), false);
});

test("rejects an ID without letters at the end", () => {
  assert.strictEqual(validateStudentId("2025/2/102439"), false);
});

test("rejects a non-string student ID", () => {
  assert.strictEqual(validateStudentId(12345), false);
});