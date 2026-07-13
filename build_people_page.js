const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const heroStart = html.indexOf('<header class="hero hero--home">');
let topSection = html.substring(0, heroStart);

const footerStart = html.indexOf('<footer id="tail"');
let footerSection = html.substring(footerStart);
footerSection = footerSection.replace(/<!-- Milestone Modal -->[\s\S]*?<\/script>/g, '');

const mainContent = `
<main id="main" class="site-main">

  <!-- Hero Section -->
  <section class="team-hero" style="background-image: url('images/DJI_0166-1024x576.webp');">
    <div class="team-hero-overlay"></div>
    <div class="team-hero-content">
      <h1>The People Behind the Projects</h1>
      <p>Meet the innovators, engineers, and visionaries driving our success around the globe.</p>
    </div>
  </section>

  <!-- Team Grid Section -->
  <section class="team-grid-section section-padding">
    <div class="team-container text-center">
      <h2 class="team-section-title">Our Leadership</h2>
      <p class="team-section-desc">Dedicated professionals committed to delivering excellence and sustainable solutions.</p>
      
      <div class="team-grid">
        <!-- Team Member 1 -->
        <div class="team-card">
          <div class="team-card-image">
            <img src="images/hardhat-logo.png" alt="Team Member" />
          </div>
          <div class="team-card-info">
            <h3>Sarah Jenkins</h3>
            <p class="team-role">Chief Executive Officer</p>
            <p class="team-bio">With over 20 years of industry experience, Sarah leads our global strategy and operations with a focus on sustainable growth.</p>
          </div>
        </div>
        
        <!-- Team Member 2 -->
        <div class="team-card">
          <div class="team-card-image">
            <img src="images/DSC_1261-2-1024x731.webp" alt="Team Member" />
          </div>
          <div class="team-card-info">
            <h3>Michael Chang</h3>
            <p class="team-role">Head of Engineering</p>
            <p class="team-bio">Michael oversees our massive infrastructure projects, ensuring safety, efficiency, and cutting-edge design.</p>
          </div>
        </div>

        <!-- Team Member 3 -->
        <div class="team-card">
          <div class="team-card-image">
            <img src="images/Sabine-Pass-Oct-2021-Wide-Shot-2-1024x374.webp" alt="Team Member" />
          </div>
          <div class="team-card-info">
            <h3>Elena Rodriguez</h3>
            <p class="team-role">VP of Sustainability</p>
            <p class="team-bio">Elena drives our Net Zero by 2050 initiative, partnering with communities to create lasting environmental impact.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Careers CTA Section -->
  <section class="team-careers-cta text-white" style="background-color: #004a8b;">
    <div class="team-container text-center">
      <h2>Join Our Global Team</h2>
      <p>We are always looking for passionate, talented individuals to help us build the future. Explore our open positions and start your journey with us today.</p>
      <a href="#" class="team-btn">View Open Roles</a>
    </div>
  </section>

</main>
`;

let newPage = topSection + '\n' + mainContent + '\n' + footerSection;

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

fs.writeFileSync('people.html', newPage);
console.log('Created people.html successfully.');
