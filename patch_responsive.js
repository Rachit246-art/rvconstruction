const fs = require('fs');

const cssPatch = `

/* --- MOBILE RESPONSIVENESS PATCH --- */

/* Prevent horizontal scroll globally */
html, body {
    overflow-x: hidden;
    max-width: 100vw;
}

/* Ensure images don't overflow */
img {
    max-width: 100%;
    height: auto;
}

/* Fix Hero Button wrapping */
.wp-block-button__link {
    white-space: normal !important;
    word-wrap: break-word;
    max-width: 100%;
    padding-left: 1.5rem !important;
    padding-right: 1.5rem !important;
    line-height: 1.3 !important;
}

/* Fix Hero Slider overflowing on mobile */
@media (max-width: 1023px) {
    .hero__slider {
        max-width: calc(100% - 2rem) !important;
        margin-left: auto !important;
        margin-right: auto !important;
        margin-inline: auto !important;
        padding-left: 1rem !important;
        padding-right: 1rem !important;
    }
    
    .hero__slider::after {
        display: none !important; /* Hide the grey decoration bar on small screens if it overflows */
    }
    
    .hero__slide-nav {
        display: none !important; /* Hide arrow controls if they push out of bounds, users can swipe (if JS supports) or rely on pagers */
    }
}

/* Fix Inner Pages (Projects/Approach/etc) Grids on mobile */
@media (max-width: 1023px) {
    /* Stack the side bar and main content vertically */
    .wp-block-bechtel-menu-layout-dynamic__inner {
        display: flex !important;
        flex-direction: column !important;
        gap: 20px !important;
    }
    
    /* Make the inner grid sections 1 column */
    .custom-projects-page .wp-block-bechtel-menu-dynamic-more {
        grid-template-columns: 1fr !important;
    }
    
    .custom-projects-page .wp-block-bechtel-tabs__tabpanel .is-style-horizontal {
        grid-template-columns: 1fr !important;
    }
    
    /* Ensure tabs are scrollable if there are many */
    .custom-projects-page .wp-block-bechtel-tabs__tabs {
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        padding-bottom: 10px;
    }
}
`;

fs.appendFileSync('custom-theme.css', cssPatch);
console.log('Appended responsive styles to custom-theme.css');
