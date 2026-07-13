const fs = require('fs');
const dir = './';

const files = fs.readdirSync(dir);

for (const file of files) {
    if (file.endsWith('.html')) {
        let html = fs.readFileSync(file, 'utf8');
        let originalHtml = html;
        
        // Find the start of the Projects nav item
        const navStartStr = '<li id="nav__item--51"';
        let index = html.indexOf(navStartStr);
        
        while (index !== -1) {
            // Find the end of this <li>
            let depth = 0;
            let endIndex = -1;
            for(let i = index; i < html.length; i++) {
                if (html.substr(i, 3) === '<li') depth++;
                if (html.substr(i, 4) === '</li') {
                    depth--;
                    if(depth === 0) {
                        endIndex = i + 5;
                        break;
                    }
                }
            }
            
            if (endIndex !== -1) {
                // Replace the complex mega menu structure with a simple link
                const simpleLink = `<li class="nav__item nav__item--primary"><a class="nav__link nav__link--primary" href="projects.html"><span class="nav__text nav__text--primary">Projects</span></a></li>`;
                
                html = html.substring(0, index) + simpleLink + html.substring(endIndex);
                
                // Find next occurrence if any
                index = html.indexOf(navStartStr, index + simpleLink.length);
            } else {
                break;
            }
        }
        
        if (html !== originalHtml) {
            fs.writeFileSync(file, html);
            console.log(`Replaced mega menu in ${file}`);
        }
    }
}
