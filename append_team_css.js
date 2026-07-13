const fs = require('fs');

const cssStyles = `
/* Our People Page Styles */
.team-hero { position: relative; padding: 140px 20px; text-align: center; color: #fff; background-size: cover; background-position: center; }
.team-hero-overlay { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 74, 139, 0.6); z-index: 1; }
.team-hero-content { position: relative; z-index: 2; max-width: 800px; margin: 0 auto; }
.team-hero h1 { font-size: 3.5rem; margin-bottom: 20px; font-weight: bold; text-shadow: 0 2px 4px rgba(0,0,0,0.5); }
.team-hero p { font-size: 1.25rem; text-shadow: 0 1px 3px rgba(0,0,0,0.5); }
.team-container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
.team-section-title { font-size: 2.5rem; color: #004a8b; margin-bottom: 10px; }
.team-section-title.text-white { color: #fff; }
.team-section-desc { font-size: 1.2rem; color: #555; margin-bottom: 50px; }
.team-grid { display: grid; grid-template-columns: 1fr; gap: 40px; }
@media (min-width: 768px) { .team-grid { grid-template-columns: repeat(3, 1fr); } }
.team-card { background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.08); transition: transform 0.3s ease, box-shadow 0.3s ease; text-align: left; }
.team-card:hover { transform: translateY(-10px); box-shadow: 0 20px 40px rgba(0,0,0,0.15); }
.team-card-image { height: 250px; overflow: hidden; }
.team-card-image img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
.team-card:hover .team-card-image img { transform: scale(1.05); }
.team-card-info { padding: 30px; }
.team-card-info h3 { color: #004a8b; font-size: 1.5rem; margin-bottom: 5px; }
.team-role { color: #ff2800; font-weight: bold; text-transform: uppercase; font-size: 0.9rem; letter-spacing: 1px; margin-bottom: 15px; }
.team-bio { color: #666; line-height: 1.6; }
.team-careers-cta { padding: 80px 20px; }
.team-careers-cta h2 { font-size: 2.5rem; margin-bottom: 20px; }
.team-careers-cta p { font-size: 1.2rem; max-width: 700px; margin: 0 auto 30px; opacity: 0.9; }
.team-btn { display: inline-block; background-color: #ff2800; color: #fff; padding: 15px 35px; text-decoration: none; font-weight: bold; text-transform: uppercase; letter-spacing: 1px; border-radius: 5px; transition: background-color 0.3s ease; }
.team-btn:hover { background-color: #cc2000; color: #fff; }
`;

fs.appendFileSync('custom-theme.css', cssStyles);
console.log('Appended team styles to custom-theme.css');
