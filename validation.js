function validateStudentId(studentId) {
  if (typeof studentId !== "string") {
    return false;
  }

  const trimmedId = studentId.trim();

  const oldFormat = /^FUTM[0-9]+$/i;
  const newFormat = /^[0-9]+\/[0-9]+\/[0-9]+[a-zA-Z]+$/;

  return oldFormat.test(trimmedId) || newFormat.test(trimmedId);
}

module.exports = { validateStudentId };