// createFolders.js
const fs = require("fs");
const path = require("path");

// Root folder
const root = path.join(__dirname, "src");

// Folder structure
const folders = [
  "config",
  "middlewares",
  "models",
  "modules/auth",
  "modules/employee",
  "modules/complaints",
  "modules/notifications",
  "modules/camera",
  "modules/maps",
  "utils",
  "routes",
];

// Create folders recursively
folders.forEach((folder) => {
  const dir = path.join(root, folder);
  fs.mkdirSync(dir, { recursive: true });
  console.log(`Created: ${dir}`);
});

// Create placeholder files
const files = [
  "config/db.js",
  "config/aws.js",
  "config/index.js",
  "middlewares/authMiddleware.js",
  "middlewares/errorHandler.js",
  "middlewares/validateRequest.js",
  "models/index.js",
  "routes/index.js",
  "app.js",
  "../server.js",
];

files.forEach((file) => {
  const filePath = path.join(root, file);
  fs.writeFileSync(filePath, `// ${file} placeholder`);
  console.log(`Created: ${filePath}`);
});

console.log("Backend folder structure created successfully!");
