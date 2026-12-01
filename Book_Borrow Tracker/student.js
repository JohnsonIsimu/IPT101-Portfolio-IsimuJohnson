export const student = {
  studentId: "2025-00142",
  name: "Johnson Isimu",
  course: "BSIT-2",

  getStudentInfo() {
    return `Borrower: ${this.name} (ID: ${this.studentId} | Course: ${this.course})`;
  }
};