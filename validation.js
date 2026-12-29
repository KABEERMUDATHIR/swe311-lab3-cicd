function validateStudentId(studentId) {
  if (typeof studentId !== "string") {
    return false;
  }

  const trimmedId = studentId.trim();

  if (!/^[0-9]+\/[0-9]+\/[0-9]+[a-zA-Z]+$/.test(trimmedId)) {
    return false;
  }

  return true;
}

module.exports = { validateStudentId };