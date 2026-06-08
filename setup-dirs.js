/* eslint-disable */
const fs = require("fs");
const path = require("path");

// Create src directory structure if it doesn't exist
const dirs = [
  "src",
  "src/app",
  "src/components",
  "src/components/scrollytelling",
  "src/components/ui",
  "src/hooks",
  "src/utils",
  "public/frames",
];

dirs.forEach((dir) => {
  const fullPath = path.join(__dirname, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
  }
});
