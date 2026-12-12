const fs = require("fs");
const path = require("path");
const osDetails = require("./osDetails");


function fsDetails() {
    fs.writeFileSync("student.txt", "Name: Arun");

    const data = fs.readFileSync("student.txt", "utf8");

    console.log("File Content:", data);
}


function pathDetails() {
    const filePath = path.join("documents", "reports", "students.csv");

    console.log("Full Path:", filePath);
    console.log("Directory:", path.dirname(filePath));
    console.log("File Name:", path.basename(filePath));
    console.log("Extension:", path.extname(filePath));
}

// Function Calls
fsDetails();
pathDetails();
osDetails();