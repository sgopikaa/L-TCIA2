// Task 8: Command-Line Task Logger — Asynchronous Programming & Callback Functions

const fs = require('fs');

function saveTaskCallback(task, callback) {
  fs.appendFile('tasks.txt', task + '\n', (err) => {
    if (err) {
      callback(err); // error-first callback pattern
    } else {
      callback(null, "Task saved successfully");
    }
  });
}

saveTaskCallback("Read Node.js docs", (err, message) => {
  if (err) {
    console.log("Error saving task:", err.message);
  } else {
    console.log(message);
  }
});

// Expected sample console output:
// Task saved successfully
