// fileOps.js
const fs = require('fs');

// Create/Write
fs.writeFileSync('example.txt', 'Hello Node.js!');
console.log('File created.');

// Read
const data = fs.readFileSync('example.txt', 'utf8');
console.log('Read:', data);

// Append
fs.appendFileSync('example.txt', ' Appended text.');

// List files in directory
console.log('Dir contents:', fs.readdirSync(__dirname));

// Delete
fs.unlinkSync('example.txt');