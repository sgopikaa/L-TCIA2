// Task 6: Command-Line Task Logger — Node Packages, NodeMon & Monitoring Applications
//
// Terminal steps performed:
//   1. npm install --save-dev nodemon
//   2. Added a script to package.json:
//        "scripts": {
//          "dev": "nodemon Task6.js"
//        }
//   3. Ran:  npm run dev
//   4. While it was running, edited this file (changed the console.log message below),
//      saved it, and watched nodemon detect the change and automatically restart the app
//      without me having to stop/re-run node manually.

console.log("Task Logger Started - watching with nodemon");

// Expected sample console output when running `npm run dev` and then saving a change:
// [nodemon] 3.1.14
// [nodemon] to restart at any time, enter `rs`
// [nodemon] watching path(s): *.*
// [nodemon] starting `node Task6.js`
// Task Logger Started - watching with nodemon
// [nodemon] restarting due to changes...
// [nodemon] starting `node Task6.js`
// Task Logger Started - watching with nodemon
