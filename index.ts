// import { Temporal } from "@js-temporal/polyfill";
// import { Student } from "./models/student.model";
// const student: Student = {
// id: "STU-001",
// name: "Hana Tadesse",
// enrollmentDate: Temporal.Now.instant(),
// };


//   //Exercise 3: Safe API Parsing (Type Guards and Unknown)
//   //Step 2 Write a Type Guard
import { Student, isStudent } from "./models/student.model";
function processStudent(raw: unknown) {
if (isStudent(raw)) {
const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
console.log(`Student ${raw.name} GPA: ${gpaDisplay}`);
} else {
console.error("Invalid student data received");
}
}


processStudent({ id: "STU-001", name: "Hana", gpa: 3.7 });
// Prints: Student Hana GPA: 3.70
processStudent(42);
// Prints: Invalid student data received


//   //Exercise 3 Part B: Throwing on Invalid Data
import { parseStudent } from "./models/student.model";
console.log(parseStudent({ id: "STU-001", name: "Hana" }));
// Prints a valid Student object
parseStudent({ id: 42, name: "Test" });
// Throws: TypeError: Expected id to be a string, received number