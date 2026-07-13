const fs = require('fs');
let css = fs.readFileSync('custom-theme.css', 'utf8');
css = css.replace('html, body {\n    overflow-x: hidden;\n    max-width: 100vw;\n}', 'body {\n    overflow-x: hidden;\n    /* max-width removed to fix scrolling */\n}');
fs.writeFileSync('custom-theme.css', css);
console.log('Fixed scroll issue');
