import { book } from './book.js';
import { student } from './student.js';

console.log()
console.log("=== BOOK & BORROWER TRACKER ===");
console.log(book.getBookInfo());
console.log(student.getStudentInfo());
console.log(`Status: "${book.title}" is currently borrowed by ${student.name}.`);