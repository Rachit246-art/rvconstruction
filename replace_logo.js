const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const newLogo = `<img src="images/logo.png" class="logo" alt="Logo" style="height: 48px; width: auto; object-fit: contain;">`;

html = html.replace(/<svg class=\"logo\"[\s\S]*?<\/svg>/g, newLogo);

fs.writeFileSync('index.html', html);
console.log('Done replacing logo SVG.');
