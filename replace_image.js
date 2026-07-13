const fs = require('fs');

const files = ['index.html', 'vision-values.html', 'custom-theme.css'];

files.forEach(file => {
    if (fs.existsSync(file)) {
        let content = fs.readFileSync(file, 'utf8');
        let newContent = content.replace(/PA2368280__9414\.webp/g, 'hardhat-logo.png');
        if (content !== newContent) {
            fs.writeFileSync(file, newContent);
            console.log(`Replaced image in ${file}`);
        } else {
            console.log(`No occurrences found in ${file}`);
        }
    }
});
