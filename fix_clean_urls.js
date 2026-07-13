const fs = require('fs');

const dir = './';
const files = fs.readdirSync(dir);

for (const file of files) {
    if (file.endsWith('.html')) {
        let html = fs.readFileSync(file, 'utf8');
        
        let originalHtml = html;
        html = html.replace(/href=["']\/?careers\/?["']/g, 'href="careers.html"');
        html = html.replace(/href=["']\/?projects\/?["']/g, 'href="projects.html"');
        html = html.replace(/href=["']\/?approach\/?["']/g, 'href="approach.html"');
        html = html.replace(/href=["']\/?people\/?["']/g, 'href="people.html"');
        html = html.replace(/href=["']\/?about\/?["']/g, 'href="about.html"');
        
        if (html !== originalHtml) {
            fs.writeFileSync(file, html);
            console.log(`Fixed clean URLs in ${file}`);
        }
    }
}
