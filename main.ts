const fs = require("fs");

const line =
  "Restart required to install updates. We waited for your 40 unsaved tabs and that 99% download — honestly, bad timing is the feature. [Restart now] [Mid-screen-share]";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n");
