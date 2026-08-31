// Task 10: Command-Line Task Logger -JavaScript Promises-Introduction, Detail & Revisited
//


const fs = require('fs').promises;

function saveTaskPromise(task) {
  return fs.appendFile('tasks.txt', task + '\n');
}

saveTaskPromise("Prepare CIA2 submission")
  .then(() => {
    console.log("Task saved successfully (Promise)");
  })
  .catch((err) => {
    console.log("Error saving task:", err.message);
  });

// Expected sample console output:
// Task saved successfully (Promise)
