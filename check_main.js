const fs = require('fs');
const h = fs.readFileSync('approach.html', 'utf8');
const start = h.indexOf('<main id="main"');
console.log(h.substring(start, start + 2000));
