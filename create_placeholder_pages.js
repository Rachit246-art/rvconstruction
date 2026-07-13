const fs = require('fs');

const pages = [
    { file: 'careers.html', title: 'Careers at Rvglobal' },
    { file: 'projects.html', title: 'Our Projects' },
    { file: 'approach.html', title: 'Our Approach' },
    { file: 'about.html', title: 'About Rvglobal' }
];

const template = fs.readFileSync('vision-values.html', 'utf8');

pages.forEach(p => {
    if (!fs.existsSync(p.file)) {
        let content = template.replace(/Our Vision, Values &amp; Commitments/g, p.title)
                              .replace(/Our Vision, Values & Commitments/g, p.title)
                              .replace(/<title>.*?<\/title>/, `<title>${p.title} | Rvglobal</title>`);
        fs.writeFileSync(p.file, content);
        console.log(`Created ${p.file}`);
    }
});
