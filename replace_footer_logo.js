const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const newLogo = `<img src="images/logo.png" class="logo" alt="Logo" style="height: 76px; width: auto; object-fit: contain;">`;

// Replace the footer Bechtel logo
html = html.replace(/<svg xmlns="http:\/\/www.w3.org\/2000\/svg" width="100" height="76" viewBox="0 0 100 76" fill="none">[\s\S]*?<\/svg>/g, newLogo);

fs.writeFileSync('index.html', html);
console.log('Done replacing footer logo SVG.');
