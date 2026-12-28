function validateStudentId(studentId) {
  if (typeof studentId !== "string") {
    return false;
  }

  if (studentId.trim().length === 0) {
    return false;
  }

  return true;
}

module.exports = { validateStudentId };
