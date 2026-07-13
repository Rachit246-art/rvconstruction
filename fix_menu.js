const fs = require('fs');
let html = fs.readFileSync('vision-values.html', 'utf8');

// Remove the .home class so the inner page header styling kicks in
html = html.replace(/<body class="home /g, '<body class="');

// In case the navigation links still have white text, we can force a CSS patch here
const stylePatch = `
<style>
  /* Ensure header text is visible on the white header background */
  .banner .nav__link { color: #004a8b !important; }
  .banner .nav__link:hover { color: #ff2800 !important; }
  .banner__title { display: flex; align-items: center; }
  .banner { background-color: #ffffff !important; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
</style>
</head>
`;

if (!html.includes('/* Ensure header text is visible')) {
    html = html.replace('</head>', stylePatch);
}

fs.writeFileSync('vision-values.html', html);
console.log('Fixed inner page menu bar styling.');
