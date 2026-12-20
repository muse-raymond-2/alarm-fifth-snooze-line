const fs = require("node:fs");

// After the fifth snooze, the alarm clock stops begging and starts texting everyone else — then quits.
const line = "You hit snooze five times, so I texted your boss 'running late,' your gym 'he's not coming,' and myself a resignation letter.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line);
console.log(line);
