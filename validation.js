function validateStudentId(studentId) {
      const temporaryValue = "lint demonstration";
  if (typeof studentId !== "string") {
    return false;
  }

  if (studentId.trim().length === 0) {
    return false;
  }

  return true;
}

module.exports = { validateStudentId };
