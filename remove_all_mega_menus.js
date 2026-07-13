const fs = require('fs');
const dir = './';

const files = fs.readdirSync(dir);
const navItems = [
    { title: 'People', url: 'people.html' },
    { title: 'Approach', url: 'approach.html' },
    { title: 'Careers', url: 'careers.html' }
];

for (const file of files) {
    if (file.endsWith('.html')) {
        let html = fs.readFileSync(file, 'utf8');
        let originalHtml = html;
        
        navItems.forEach(item => {
            // Find the <li id="nav__item..." that contains this span
            // We search for `<span...>${item.title}</span>`
            let searchIndex = 0;
            while (true) {
                const spanRegex = new RegExp(`<span[^>]*>${item.title}<\\/span>`);
                const remainingHtml = html.substring(searchIndex);
                const match = remainingHtml.match(spanRegex);
                
                if (match) {
                    const spanStart = searchIndex + match.index;
                    const liStart = html.lastIndexOf('<li id="nav__item', spanStart);
                    
                    if (liStart === -1 || liStart < searchIndex) {
                        searchIndex = spanStart + 1;
                        continue;
                    }
                    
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
                        const simpleLink = `<li class="nav__item nav__item--primary"><a class="nav__link nav__link--primary" href="${item.url}"><span class="nav__text nav__text--primary">${item.title}</span></a></li>`;
                        html = html.substring(0, liStart) + simpleLink + html.substring(liEnd);
                        searchIndex = liStart + simpleLink.length;
                    } else {
                        searchIndex = spanStart + 1;
                    }
                } else {
                    break;
                }
            }
        });
        
        if (html !== originalHtml) {
            fs.writeFileSync(file, html);
            console.log(`Replaced mega menus in ${file}`);
        }
    }
}
