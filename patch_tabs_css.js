const fs = require('fs');

const cssPatch = `

/* --- FIX FOR RIGHT SIDE OF TABS (DYNAMIC CONTENT) --- */
@media (min-width: 1024px) {
    .custom-projects-page .wp-block-bechtel-menu-dynamic-content {
        width: 70%;
        padding-left: 30px;
    }
}

.custom-projects-page .wp-block-bechtel-menu-dynamic-content {
    display: block !important;
    opacity: 1 !important;
    visibility: visible !important;
}

.custom-projects-page .wp-block-bechtel-tabs__panels {
    display: block;
    margin-top: 20px;
}

/* Ensure tab panels can display properly */
.custom-projects-page .wp-block-bechtel-tabs__tabpanel {
    display: none;
}
.custom-projects-page .wp-block-bechtel-tabs__tabpanel.wp-block-bechtel-tabs__tabpanel--active {
    display: block;
}

/* Grid inside the tabs */
.custom-projects-page .wp-block-bechtel-tabs__tabpanel .is-style-horizontal {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 20px;
}

/* Fix tabs header visibility */
.custom-projects-page .wp-block-bechtel-tabs__header {
    display: flex;
    visibility: visible;
    opacity: 1;
}
`;

fs.appendFileSync('custom-theme.css', cssPatch);

// Now patch the HTML to add the active class
const files = ['projects.html', 'approach.html', 'careers.html', 'people.html'];
files.forEach(file => {
    if (!fs.existsSync(file)) return;
    let html = fs.readFileSync(file, 'utf8');
    
    // Make the first tab active
    html = html.replace(
        /class="wp-block-bechtel-tabs__tab"/, 
        'class="wp-block-bechtel-tabs__tab wp-block-bechtel-tabs__tab--active"'
    );
    
    // Make the first tab panel active
    html = html.replace(
        /class="wp-block-bechtel-tabs__tabpanel"/, 
        'class="wp-block-bechtel-tabs__tabpanel wp-block-bechtel-tabs__tabpanel--active"'
    );
    
    fs.writeFileSync(file, html);
});

console.log('Appended tab grid styles to custom-theme.css and activated first tabs.');
