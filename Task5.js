// Task 5: Command-Line Task Logger — Node Process Object, Command Line & Terminal I/O


const readline = require('readline');

const taskDescription = process.argv[2] || "No task provided";
console.log("Task description from command line:", taskDescription);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question(`Confirm saving task "${taskDescription}"? (y/n): `, (answer) => {
  if (answer.trim().toLowerCase() === 'y') {
    console.log("Task confirmed and will be saved.");
  } else {
    console.log("Task was not saved.");
  }
  rl.close();
});

// Expected sample console output (run as: node Task5.js "Buy groceries", then typing "y"):
// Task description from command line: Buy groceries
// Confirm saving task "Buy groceries"? (y/n): y
// Task confirmed and will be saved.
