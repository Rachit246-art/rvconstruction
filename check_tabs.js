const fs = require('fs');
const html = fs.readFileSync('projects.html', 'utf8');

const tabsStart = html.indexOf('wp-block-bechtel-menu-tabs__tab-panel');
if (tabsStart !== -1) {
    console.log(html.substring(tabsStart, tabsStart + 1500));
} else {
    console.log('Tabs not found');
}
