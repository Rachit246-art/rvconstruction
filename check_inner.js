const fs = require('fs');
const html = fs.readFileSync('projects.html', 'utf8');
const start = html.indexOf('<div class="wp-block-bechtel-menu-layout-dynamic__inner"');
console.log(html.substring(start, start + 3000));
