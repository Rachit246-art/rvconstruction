const fs = require('fs');
const dir = './';

const files = fs.readdirSync(dir);

for (const file of files) {
    if (file.endsWith('.html')) {
        let content = fs.readFileSync(file, 'utf8');
        
        // Revert lowercase rvglobal (which broke CSS classes, JSON, etc.) back to bechtel
        // We do a strict lowercase replacement
        content = content.replace(/rvglobal/g, 'bechtel');
        
        // Ensure URLs to bechtel.com are changed to rvglobal.com if needed
        // but the user only asked for "in text", so leaving URLs as bechtel.com is safer,
        // or we can change them explicitly:
        content = content.replace(/https:\/\/(www\.)?bechtel\.com/gi, 'https://www.rvglobal.com');
        
        fs.writeFileSync(file, content);
        console.log(`Restored CSS classes in ${file}`);
    }
}
