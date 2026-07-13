const fs = require('fs');
const path = require('path');

const dir = './';

function replaceInText(html) {
    // We want to replace "Bechtel" with "Rvglobal"
    // and "BECHTEL" with "RVGLOBAL"
    // To avoid breaking classes, ids, and urls, we will avoid replacing inside <tag> definitions 
    // unless it's a specific attribute like title, alt, or content.
    
    // First, let's just replace standalone words.
    // We can use a regex with a lookahead and lookbehind to ensure we aren't breaking CSS classes.
    // Things to avoid: wp-theme-bechtel, wp-block-bechtel, --bechtel, .bechtel, bechtel.com, etc.
    
    // A simpler approach: parse the HTML loosely. We split by '<' and '>'.
    let out = '';
    let inTag = false;
    let inAttr = false;
    
    for (let i = 0; i < html.length; i++) {
        if (html[i] === '<') {
            inTag = true;
        } else if (html[i] === '>') {
            inTag = false;
        }
        
        out += html[i];
    }
    
    // Actually, splitting by > and < is easier:
    let parts = html.split(/(<[^>]+>)/g);
    for (let i = 0; i < parts.length; i++) {
        if (parts[i].startsWith('<')) {
            // It's a tag. We can safely replace within title="", alt="", content=""
            parts[i] = parts[i].replace(/(title|alt|content|aria-label)="([^"]*Bechtel[^"]*)"/gi, (match, p1, p2) => {
                return `${p1}="${p2.replace(/Bechtel/g, 'Rvglobal').replace(/BECHTEL/g, 'RVGLOBAL').replace(/bechtel(?!-)/g, 'rvglobal')}"`;
            });
            // Also replace in href for mailto or external links if needed, but safer to leave href alone unless it's a Bechtel URL
            parts[i] = parts[i].replace(/https:\/\/(www\.)?bechtel\.com/gi, 'https://www.rvglobal.com');
        } else {
            // It's text node content. Safe to replace.
            parts[i] = parts[i]
                .replace(/Bechtel/g, 'Rvglobal')
                .replace(/BECHTEL/g, 'RVGLOBAL')
                // replace lowercase bechtel only if it's a standalone word (to avoid breaking things we missed)
                .replace(/\bbechtel\b/g, 'rvglobal');
        }
    }
    
    return parts.join('');
}

const files = fs.readdirSync(dir);
let updatedCount = 0;

for (const file of files) {
    if (file.endsWith('.html')) {
        let content = fs.readFileSync(file, 'utf8');
        let newContent = replaceInText(content);
        if (newContent !== content) {
            fs.writeFileSync(file, newContent);
            console.log(`Updated ${file}`);
            updatedCount++;
        }
    }
}

console.log(`Finished updating text in ${updatedCount} HTML files.`);
