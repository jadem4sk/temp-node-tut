const path = require('path');

console.log(path.sep); // shows the separator for the current OS (ex: \ for windows, / for mac)

const filePath = path.join('/content', 'subfolder', 'test.txt');
console.log(filePath); 

const base = path.basename(filePath);
console.log(base);

const absolute = path.resolve(__dirname, 'content', 'subfolder', 'test.txt');
console.log(absolute);