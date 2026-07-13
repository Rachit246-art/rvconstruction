const fs = require('fs');
const html = fs.readFileSync('projects.html', 'utf8');
const start = html.indexOf('<div class="wp-block-bechtel-menu-dynamic-more"');
console.log(html.substring(start, start + 2000));
