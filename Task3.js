// Task 3: Command-Line Task Logger — NodeJS Resources & Working with NodeJS Examples


const fs = require('fs');

fs.readFile('tasks.txt', 'utf8', (err, data) => {
  if (err) {
    console.log("tasks.txt not found yet. Run Task 8 or Task 10 first to create it.");
    return;
  }
  console.log("Tasks currently in file:\n" + data);
});

// Expected sample console output (assuming tasks.txt already has entries):
// Tasks currently in file:
// Buy groceries
// Finish assignment
