const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const regex = /<a[^>]+href="([^"]*)"[^>]*>(.*?)<\/a>/gi;
let match;
while ((match = regex.exec(html)) !== null) {
    const href = match[1];
    const fullTag = match[0];
    
    if (fullTag.includes('wp-block-button__link') || href === '#' || href === '') {
        console.log(`Href: ${href} | Text: ${match[2].replace(/<[^>]+>/g, '').trim()}`);
    }
}
