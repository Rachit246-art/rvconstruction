const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// Replace the specific button link
html = html.replace(/<a class=\"wp-block-button__link wp-element-button\" href=\"#\">Our Vision, Values &amp; Commitments<\/a>/g, '<a class="wp-block-button__link wp-element-button" href="vision-values.html">Our Vision, Values &amp; Commitments</a>');

// Replace nav links. We'll use a regex that finds the href="#" before the span with "Vision, Values"
html = html.replace(/href=\"#\"([^>]*>)\s*<span([^>]*)>Vision, Values/g, 'href="vision-values.html"$1\n<span$2>Vision, Values');

fs.writeFileSync('index.html', html);
console.log('Updated index.html links successfully.');
