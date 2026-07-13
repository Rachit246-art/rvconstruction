const fs = require('fs');
let html = fs.readFileSync('vision-values.html', 'utf8');

// The original header was probably copied with headroom classes that hide it
html = html.replace(/<header id=\"banner\" class=\"[^\"]*\"/g, '<header id="banner" class="banner"');

fs.writeFileSync('vision-values.html', html);
console.log('Header classes cleaned.');
