// Task 9: Command-Line Task Logger — Node Timers & Global Objects

console.log("Task Logger Started");

let taskCount = 0;

// setTimeout: log a one-time reminder 5 seconds after the app starts
setTimeout(() => {
  console.log("Reminder: review your tasks");
}, 5000);

// setInterval: print how many tasks have been logged every 3 seconds
const intervalId = setInterval(() => {
  taskCount++;
  console.log("Number of tasks logged so far:", taskCount);
}, 3000);

// clearInterval: stop the interval after 15 seconds
setTimeout(() => {
  clearInterval(intervalId);
  console.log("Stopped tracking task count after 15 seconds");
}, 15000);

// Expected sample console output (verified by running the program end-to-end):
// Task Logger Started
// Number of tasks logged so far: 1        (~3s)
// Reminder: review your tasks             (~5s)
// Number of tasks logged so far: 2        (~6s)
// Number of tasks logged so far: 3        (~9s)
// Number of tasks logged so far: 4        (~12s)
// Stopped tracking task count after 15 seconds   (~15s)
