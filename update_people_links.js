const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// Replace the button link
const oldBtn = 'href="#">The People Behind the Projects</a>';
const newBtn = 'href="people.html">The People Behind the Projects</a>';
html = html.replace(oldBtn, newBtn);

// Also replace in header menu if possible
html = html.replace(/href="[^"]*">Our People<\/a>/gi, 'href="people.html">Our People</a>');

// Just in case it's just "People"
// html = html.replace(/href="[^"]*"([^>]*)>People<\/a>/gi, 'href="people.html"$1>People</a>');

fs.writeFileSync('index.html', html);
console.log('Updated index.html links to people.html');
