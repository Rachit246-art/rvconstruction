const fs = require('fs');

const html = fs.readFileSync('people.html', 'utf8');
const megaMenuHTML = fs.readFileSync('mega_menu_projects.html', 'utf8');

// Find the <main> block in people.html and replace its contents with the mega menu
const mainStart = html.indexOf('<main id="main"');
const mainEnd = html.indexOf('</main>') + '</main>'.length;

const topSection = html.substring(0, mainStart);
const bottomSection = html.substring(mainEnd);

// Extract the inner content from the mega-menu
// The mega menu HTML looks like: <li id="nav__item--51" ...><span ...>Projects</span><div id="nav__content--51" ...> ... </div></li>
const contentStart = megaMenuHTML.indexOf('<div id="nav__content');
const contentEnd = megaMenuHTML.lastIndexOf('</div>'); // The end of the li/div structure

// The content we actually want is inside nav__content--51
// We need to make sure we get the full inner HTML.
let innerContent = megaMenuHTML.substring(contentStart, contentEnd);
// Let's remove the wrapping <div id="nav__content..."> if it exists, or just use it as the main content wrapper.
// Actually, using the wrapping div is fine, but we will strip the 'nav__content' class so it doesn't get hidden by Bechtel's CSS!
innerContent = innerContent.replace(/class="([^"]*)nav__content([^"]*)"/g, 'class="$1page__content$2"');
innerContent = innerContent.replace(/nav__content/g, 'page__content');

const newMain = `
<main id="main" class="site-main custom-projects-page" style="padding-top: 150px; padding-bottom: 50px;">
    <div class="projects-container" style="max-width: 1400px; margin: 0 auto; background: #fff; padding: 20px;">
        ${innerContent}
    </div>
</main>
`;

// Replace <title>
let newHtml = topSection + newMain + bottomSection;
newHtml = newHtml.replace(/<title>.*?<\/title>/, '<title>Projects | Rvglobal</title>');

fs.writeFileSync('projects.html', newHtml);
console.log('Built projects.html with mega menu content.');
