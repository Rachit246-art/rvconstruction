const fs = require('fs');

const cssPatch = `

/* --- CUSTOM PROJECTS PAGE MEGA MENU OVERRIDES --- */
.custom-projects-page .page__content {
    display: block;
    width: 100%;
    background-color: transparent;
    opacity: 1 !important;
    pointer-events: auto !important;
}

.custom-projects-page .page__content > * {
    opacity: 1 !important;
}

.custom-projects-page .wp-block-bechtel-menu-layout-dynamic__inner {
    display: flex;
    flex-wrap: wrap;
    gap: 30px;
    align-items: flex-start;
}

@media (min-width: 1024px) {
    .custom-projects-page .wp-block-bechtel-menu-dynamic-side {
        width: 25%;
        border-right: 1px solid #e5e7eb;
        padding-right: 30px;
    }
    
    .custom-projects-page .wp-block-bechtel-menu-dynamic-more {
        width: 70%;
    }
}

.custom-projects-page .meganav-header__heading {
    display: none; /* Hide 'Additional Information' heading if it's not needed, or style it */
}

/* Ensure images in the extracted grid look good */
.custom-projects-page .wp-block-bechtel-post-link figure img {
    border-radius: 8px;
    margin-bottom: 15px;
    width: 100%;
    height: auto;
}

.custom-projects-page .block-link__title {
    font-size: 1.25rem;
    font-weight: 600;
    margin-top: 10px;
    color: #004a8b;
}

.custom-projects-page .block-link__excerpt {
    color: #555;
    margin-top: 5px;
}
`;

fs.appendFileSync('custom-theme.css', cssPatch);
console.log('Appended mega menu inner page styles to custom-theme.css');
