const fs = require('fs');
const html = fs.readFileSync('projects.html', 'utf8');
const regex = /<div[^>]*class="[^"]*wp-block-bechtel-tabs[^"]*"[^>]*>/;
const match = html.match(regex);
if (match) {
    const start = match.index;
    console.log(html.substring(Math.max(0, start - 200), start + 300));
} else {
    console.log('No div with wp-block-bechtel-tabs class found.');
}
