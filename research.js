const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const projectsIndex = html.indexOf('Building History');
if (projectsIndex !== -1) {
    console.log(html.substring(projectsIndex - 1000, projectsIndex + 3000));
} else {
    console.log('Building History not found');
}
