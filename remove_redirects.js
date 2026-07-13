const fs = require('fs');
let c = fs.readFileSync('index.html', 'utf8');
c = c.replace(/href=\"https?:\/\/[^\"]+\"/gi, 'href=\"#\"');
c = c.replace(/target=\"_blank\"/gi, '');
fs.writeFileSync('index.html', c);
