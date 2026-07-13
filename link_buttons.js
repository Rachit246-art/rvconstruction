const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const replacements = [
    { text: "Get to Know Our People", url: "people.html" },
    { text: "Dig Deeper", url: "projects.html" },
    { text: "Explore More Projects", url: "projects.html" },
    { text: "How We Deliver", url: "approach.html" },
    { text: "Join Our Team", url: "careers.html" },
    { text: "See All Available Positions", url: "careers.html" },
    { text: "Join the Rvglobal Team", url: "careers.html" },
    { text: "Read More", url: "blog.html" },
    { text: "Contact", url: "contact.html" }
];

replacements.forEach(rep => {
    // Find <a> tags containing the exact text and having href="#"
    // The text might have spaces or spans around it.
    // Instead of regex on the whole tag which is error prone, let's just globally replace the href for known buttons.
});

// A much safer way: Let's find the text and traverse backwards to the nearest href="#"
// Or just replace all href="#" with "javascript:void(0)" as a baseline, and then specifically link the main buttons.
// Let's replace the hrefs of the specific buttons by looking at the HTML structure.

html = html.replace(/href=["']#["']([^>]*>)[^<]*Get to Know Our People/g, 'href="people.html"$1Get to Know Our People');
html = html.replace(/href=["']#["']([^>]*>)(<span[^>]*>)?\s*Dig Deeper/g, 'href="projects.html"$1$2Dig Deeper');
html = html.replace(/href=["']\/projects["']/g, 'href="projects.html"');
html = html.replace(/href=["']#["']([^>]*>)[^<]*Explore More Projects/g, 'href="projects.html"$1Explore More Projects');
html = html.replace(/href=["']#["']([^>]*>)[^<]*How We Deliver/g, 'href="approach.html"$1How We Deliver');
html = html.replace(/href=["']#["']([^>]*>)[^<]*Join Our Team/g, 'href="careers.html"$1Join Our Team');
html = html.replace(/href=["']#["']([^>]*>)[^<]*See All Available Positions/g, 'href="careers.html"$1See All Available Positions');
html = html.replace(/href=["']#["']([^>]*>)[^<]*Join the Rvglobal Team/g, 'href="careers.html"$1Join the Rvglobal Team');
html = html.replace(/href=["']#["']([^>]*>)[^<]*Read More/g, 'href="blog.html"$1Read More');

// Fix nav links
html = html.replace(/href=["']#["']([^>]*><span class="nav__text nav__text--primary">People)/g, 'href="people.html"$1');
html = html.replace(/href=["']#["']([^>]*><span class="nav__text nav__text--primary">Projects)/g, 'href="projects.html"$1');
html = html.replace(/href=["']#["']([^>]*><span class="nav__text nav__text--primary">Approach)/g, 'href="approach.html"$1');
html = html.replace(/href=["']#["']([^>]*><span class="nav__text nav__text--primary">Careers)/g, 'href="careers.html"$1');

// Change remaining href="#" to "javascript:void(0)" so they don't jump to the top of the page.
html = html.replace(/href="#"/g, 'href="javascript:void(0)"');

fs.writeFileSync('index.html', html);
console.log('Updated index.html button links.');
