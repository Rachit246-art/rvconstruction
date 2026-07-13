const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const navItems = ['People', 'Approach', 'Careers'];

navItems.forEach(item => {
    // Look for <span ...>Item</span>
    const spanRegex = new RegExp(`<span[^>]*>${item}<\\/span>`);
    const match = html.match(spanRegex);
    if (match) {
        const spanStart = match.index;
        const liStart = html.lastIndexOf('<li id="nav__item', spanStart);
        
        let depth = 0;
        let liEnd = -1;
        for(let i = liStart; i < html.length; i++) {
            if(html.substr(i, 3) === '<li') depth++;
            if(html.substr(i, 4) === '</li') {
                depth--;
                if(depth === 0) {
                    liEnd = i + 5;
                    break;
                }
            }
        }
        
        if (liEnd !== -1) {
            fs.writeFileSync(`mega_menu_${item.toLowerCase()}.html`, html.substring(liStart, liEnd));
            console.log(`Extracted mega menu for ${item}`);
        }
    } else {
        console.log(`${item} not found.`);
    }
});
