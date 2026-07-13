const fs = require('fs');
const html = fs.readFileSync('projects.html', 'utf8');
const start = html.indexOf('<main id="main"');
const end = html.indexOf('</main>', start);
console.log('Main content length:', end - start);
console.log(html.substring(end - 1000, end));
