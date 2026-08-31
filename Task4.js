// Task 4: Command-Line Task Logger — NodeJS REPL Introduction


function getTimestampedLog(task) {
  const timestamp = new Date().toLocaleString();
  return `[${timestamp}] ${task}`;
}

console.log(getTimestampedLog("Task Logger Started"));
console.log(getTimestampedLog("Buy groceries"));

// Expected sample console output:
// [8/24/2026, 3:00:00 PM] Task Logger Started
// [8/24/2026, 3:00:00 PM] Buy groceries
// (exact timestamp will vary depending on when the script is run)
