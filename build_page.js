const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const heroStart = html.indexOf('<header class="hero hero--home">');
const topSection = html.substring(0, heroStart);

const footerStart = html.indexOf('<footer id="tail"');
let footerSection = html.substring(footerStart);
footerSection = footerSection.replace(/<!-- Milestone Modal -->[\s\S]*?<\/script>/g, '');

const mainContent = `
<main id="main" class="site-main">

  <!-- Hero Section -->
  <section class="vv-hero" style="background-image: url('images/Sabine-Pass-Oct-2021-Wide-Shot-2-1024x374.webp');">
    <div class="vv-hero-overlay"></div>
    <div class="vv-hero-content">
      <h1>Our Vision, Values & Commitments</h1>
      <p>Building a legacy of excellence, integrity, and sustainability for generations to come.</p>
    </div>
  </section>

  <!-- Vision Section -->
  <section class="vv-vision section-padding">
    <div class="vv-container split-layout">
      <div class="vv-text-content">
        <h2 class="vv-section-title">Our Vision</h2>
        <p class="vv-lead">To be the world's premier engineering, construction, and project management organization by achieving extraordinary results for our customers, building satisfying careers for our people, and earning a fair return on the value we deliver.</p>
        <p>We partner with our customers to bring their ambitions to life. We deliver projects that make a lasting, meaningful difference for people and communities around the world.</p>
      </div>
      <div class="vv-image-content">
        <img src="images/hardhat-logo.png" alt="Vision" class="vv-rounded-image shadow-lg" />
      </div>
    </div>
  </section>

  <!-- Values Section -->
  <section class="vv-values bg-light section-padding">
    <div class="vv-container">
      <h2 class="vv-section-title text-center">Our Core Values</h2>
      <div class="vv-grid">
        <div class="vv-card">
          <div class="vv-card-icon">🛡️</div>
          <h3>Safety & Health</h3>
          <p>We are relentless in keeping people safe from harm, and we provide a healthy work environment.</p>
        </div>
        <div class="vv-card">
          <div class="vv-card-icon">🤝</div>
          <h3>Ethics & Integrity</h3>
          <p>We are uncompromising in our integrity, honesty, and fairness.</p>
        </div>
        <div class="vv-card">
          <div class="vv-card-icon">🏆</div>
          <h3>Quality</h3>
          <p>We are passionate about excellence and doing our work right the first time.</p>
        </div>
        <div class="vv-card">
          <div class="vv-card-icon">🌍</div>
          <h3>Sustainability</h3>
          <p>We improve the quality of life in communities where we work by respecting local cultures, engaging local people, and protecting the environment.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Commitments Section -->
  <section class="vv-commitments section-padding text-white" style="background-color: #004a8b;">
    <div class="vv-container text-center">
      <h2 class="vv-section-title text-white">Our Commitments</h2>
      <p class="vv-commitments-desc">We are committed to delivering sustainable solutions that drive global progress, empowering our workforce, and creating a culture of inclusion and diversity.</p>
      <div class="vv-commitments-list">
        <div class="vv-commitment-item">
          <h4>Zero Accidents</h4>
          <p>A culture of safety first.</p>
        </div>
        <div class="vv-commitment-item">
          <h4>Net Zero by 2050</h4>
          <p>Protecting our planet.</p>
        </div>
        <div class="vv-commitment-item">
          <h4>Community Impact</h4>
          <p>Building up local economies.</p>
        </div>
      </div>
    </div>
  </section>

</main>
`;

let newPage = topSection + '\n' + mainContent + '\n' + footerSection;

// Now apply the fixes for the inner page menu bar

// 1. Remove .home class
newPage = newPage.replace(/<body class="home /g, '<body class="');

// 2. Clean header class
newPage = newPage.replace(/<header id=\"banner\" class=\"[^\"]*\"/g, '<header id="banner" class="banner"');

// 3. Add inner page menu bar fix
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
if (!newPage.includes('/* Ensure header text is visible')) {
    newPage = newPage.replace('</head>', stylePatch);
}

fs.writeFileSync('vision-values.html', newPage);
console.log('Rebuilt vision-values.html successfully.');
