const fs = require('fs');

const pages = ['people', 'approach', 'careers'];

// We will use vision-values.html as a base template because it has a clean header/footer and no mega-menu content yet (or we can just strip it out)
// Actually, earlier I used people.html as the base template for projects.html.
// But now I am replacing people.html. So I will use vision-values.html as the base template.
const template = fs.readFileSync('vision-values.html', 'utf8');

const mainStart = template.indexOf('<main id="main"');
const mainEnd = template.indexOf('</main>') + '</main>'.length;

const topSection = template.substring(0, mainStart);
const bottomSection = template.substring(mainEnd);

pages.forEach(page => {
    const megaMenuHTML = fs.readFileSync(`mega_menu_${page}.html`, 'utf8');
    
    const contentStart = megaMenuHTML.indexOf('<div id="nav__content');
    const contentEnd = megaMenuHTML.lastIndexOf('</div>');
    
    let innerContent = megaMenuHTML.substring(contentStart, contentEnd);
    innerContent = innerContent.replace(/class="([^"]*)nav__content([^"]*)"/g, 'class="$1page__content$2"');
    innerContent = innerContent.replace(/nav__content/g, 'page__content');
    
    const newMain = `
<main id="main" class="site-main custom-projects-page" style="padding-top: 150px; padding-bottom: 50px;">
    <div class="projects-container" style="max-width: 1400px; margin: 0 auto; background: #fff; padding: 20px;">
        ${innerContent}
    </div>
</main>
`;

    let newHtml = topSection + newMain + bottomSection;
    const title = page.charAt(0).toUpperCase() + page.slice(1);
    newHtml = newHtml.replace(/<title>.*?<\/title>/, `<title>${title} | Rvglobal</title>`);
    
    fs.writeFileSync(`${page}.html`, newHtml);
    console.log(`Built ${page}.html with mega menu content.`);
});
