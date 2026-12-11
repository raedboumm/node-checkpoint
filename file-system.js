const fs = require("fs");

// 1. Create welcome.txt with one line
fs.writeFileSync("welcome.txt", "Hello Node");

// 2. Read it back and log the content
// (the brief says "hello.txt", but the file we just created is welcome.txt)
const data = fs.readFileSync("welcome.txt", "utf8");
console.log(data);
