const fs = require('fs');

const cssPatch = `

/* --- FIX FOR PROJECTS AND APPROACH PAGE GRIDS --- */
.custom-projects-page .wp-block-bechtel-menu-dynamic-more {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 30px;
    align-items: flex-start;
}

/* Ensure the header (e.g. Additional Information) spans the full width of the grid */
.custom-projects-page .wp-block-bechtel-menu-dynamic-more > header {
    grid-column: 1 / -1;
    margin-bottom: -10px;
}

/* If there is a tab wrapper, make it span full width too */
.custom-projects-page .wp-block-bechtel-menu-dynamic-more > .wp-block-bechtel-menu-tabs {
    grid-column: 1 / -1;
}

/* Make sure the post links look like cards */
.custom-projects-page .wp-block-bechtel-post-link {
    display: flex;
    flex-direction: column;
}

.custom-projects-page .block-link__media {
    margin-bottom: 15px;
}

.custom-projects-page .block-link__image {
    width: 100%;
    height: auto;
    object-fit: cover;
    border-radius: 8px;
}
`;

fs.appendFileSync('custom-theme.css', cssPatch);
console.log('Appended grid styles to custom-theme.css');
