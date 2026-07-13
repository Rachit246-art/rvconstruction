const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const navStart = html.indexOf('<span id="nav__text--51" class="nav__text nav__text--primary nav__text--menu-layout" data-depth="0" tabindex="0">Projects</span>');
if (navStart !== -1) {
    // We want to find the corresponding <li id="nav__item--51"> that contains this
    const liStart = html.lastIndexOf('<li id="nav__item--51"', navStart);
    // Let's find the end of this <li>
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
        fs.writeFileSync('mega_menu_projects.html', html.substring(liStart, liEnd));
        console.log('Saved to mega_menu_projects.html');
    }
}
