const fs = require('fs');
const newCss = `
/* Vision, Values & Commitments Page Styles */
.vv-hero { position: relative; padding: 120px 20px; text-align: center; color: #fff; background-size: cover; background-position: center; }
.vv-hero-overlay { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 74, 139, 0.7); z-index: 1; }
.vv-hero-content { position: relative; z-index: 2; max-width: 800px; margin: 0 auto; }
.vv-hero h1 { font-size: 3rem; margin-bottom: 20px; font-weight: bold; }
.vv-hero p { font-size: 1.25rem; opacity: 0.9; }
.section-padding { padding: 80px 20px; }
.vv-container { max-width: 1200px; margin: 0 auto; }
.split-layout { display: flex; flex-direction: column; gap: 40px; align-items: center; }
@media (min-width: 768px) { .split-layout { flex-direction: row; } }
.vv-text-content, .vv-image-content { flex: 1; }
.vv-section-title { font-size: 2.5rem; color: #004a8b; margin-bottom: 20px; }
.vv-section-title.text-white { color: #fff; }
.vv-lead { font-size: 1.2rem; font-weight: bold; color: #333; margin-bottom: 20px; }
.vv-rounded-image { width: 100%; border-radius: 12px; object-fit: cover; }
.shadow-lg { box-shadow: 0 10px 25px rgba(0,0,0,0.1); }
.bg-light { background-color: #f8f9fa; }
.text-center { text-align: center; }
.vv-grid { display: grid; grid-template-columns: 1fr; gap: 30px; margin-top: 40px; }
@media (min-width: 768px) { .vv-grid { grid-template-columns: repeat(2, 1fr); } }
.vv-card { background: #fff; padding: 30px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); transition: transform 0.3s ease, box-shadow 0.3s ease; text-align: left; }
.vv-card:hover { transform: translateY(-5px); box-shadow: 0 12px 20px rgba(0,0,0,0.1); }
.vv-card-icon { font-size: 2.5rem; margin-bottom: 15px; }
.vv-card h3 { color: #004a8b; margin-bottom: 15px; font-size: 1.5rem; }
.vv-commitments-desc { font-size: 1.2rem; max-width: 800px; margin: 0 auto 40px; opacity: 0.9; }
.vv-commitments-list { display: flex; flex-direction: column; gap: 30px; }
@media (min-width: 768px) { .vv-commitments-list { flex-direction: row; justify-content: center; gap: 50px; } }
.vv-commitment-item h4 { font-size: 1.5rem; margin-bottom: 10px; border-bottom: 2px solid #ff2800; display: inline-block; padding-bottom: 5px; }
`;
fs.appendFileSync('custom-theme.css', newCss);
console.log('Appended CSS successfully.');
