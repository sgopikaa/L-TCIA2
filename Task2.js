// Task 2: Command-Line Task Logger  Understanding How Node.js Works & Node.js Architecture

const fs = require('fs');

console.log("Task Logger Started");

fs.readFile('tasks.txt', 'utf8', (err, data) => {
  if (err) {
    console.log("(callback ran later) Could not read tasks.txt:", err.message);
    return;
  }
  console.log("(callback ran later) File contents:\n" + data);
});

// This line is placed AFTER fs.readFile in the code, but since fs.readFile is async,
// this still prints before the file's contents are logged -- proving non-blocking behaviour.
console.log("This line prints immediately, before the file contents (non-blocking proof)");

// Expected sample console output:
// Task Logger Started
// This line prints immediately, before the file contents (non-blocking proof)
// (callback ran later) Could not read tasks.txt: ENOENT: no such file or directory, open 'tasks.txt'
// (or, if tasks.txt exists: "(callback ran later) File contents:\n<file contents>")
