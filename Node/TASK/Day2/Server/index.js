
import fs from "node:fs";

fs.writeFileSync("student.txt", "Name: Arun");

console.log("Original Content:");
console.log(fs.readFileSync("student.txt", "utf8"));

fs.appendFileSync("student.txt", "\nCourse: MERN");

console.log("\nUpdated Content:");
console.log(fs.readFileSync("student.txt", "utf8"));

fs.unlinkSync("student.txt");

console.log("\nFile Deleted Successfully");
