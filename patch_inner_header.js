const fs = require('fs');

const cssPatch = `

/* --- INNER PAGE HEADER FIX (Cursor Movement / Hover Issue) --- */
/* Override Bechtel's default transparent header behavior for inner pages */
body:not(.home) .banner--top:not(:hover) .megasearch__toggle,
body:not(.home) .banner--top:not(:hover) .langs__toggle,
body:not(.home) .banner--top:not(:hover) .nav__text--primary {
  color: #004a8b !important;
}

body:not(.home) .banner--top:not(:hover) .hamburger__line {
  background-color: #004a8b !important;
}

/* Ensure the banner is always white background */
body:not(.home) .banner::after {
  background-color: #ffffff !important;
  opacity: 1 !important;
}

/* Ensure links are dark */
body:not(.home) .banner .nav__text--primary {
  color: #004a8b !important;
}
body:not(.home) .banner .nav__text--primary:hover {
  color: #ff2800 !important;
}

/* Also fix the scroll down issue where the banner inner becomes invisible but leaves a white bar */
body:not(.home) .banner--unpinned .banner__inner {
  opacity: 1 !important;
  pointer-events: auto !important;
}
/* Instead of just opacity 0, make it sticky or hide it completely */
body:not(.home) .banner {
  position: sticky !important;
  top: 0 !important;
  z-index: 1000 !important;
}
`;

fs.appendFileSync('custom-theme.css', cssPatch);
console.log('Appended inner page header fix to custom-theme.css');
