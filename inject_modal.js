const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// 1. Update the button
const buttonText = 'Celebrating 250 Years: America Dreams. Bechtel Builds.';
const buttonRegex = new RegExp(`<a href=\"#\" class=\"([^\"]*)\" target=\"\">${buttonText}<\/a>`);
html = html.replace(buttonRegex, `<a href="#" class="$1" target="" onclick="openMilestoneModal(event)">${buttonText}</a>`);

// 2. Add Modal HTML and JS at the end of body
const modalHtml = `
<!-- Milestone Modal -->
<div id="milestoneModal" class="milestone-modal-overlay">
  <div class="milestone-modal-content">
    <button class="milestone-modal-close" onclick="closeMilestoneModal()">&times;</button>
    <div class="milestone-modal-split">
      <div class="milestone-modal-image">
        <!-- Using a nice project image from the site -->
        <img src="images/PA2368280__9414.webp" alt="Bechtel 250 Years" />
      </div>
      <div class="milestone-modal-text">
        <h2>250 Years of Excellence</h2>
        <p>From laying the first tracks across America to supporting the latest missions to Mars, our legacy is built on tackling the world's toughest challenges. Join us as we celebrate a quarter-millennium of innovation, dedication, and building the future.</p>
        <button class="milestone-modal-cta" onclick="closeMilestoneModal()">Discover Our History</button>
      </div>
    </div>
  </div>
</div>

<script>
  function openMilestoneModal(e) {
    e.preventDefault();
    document.getElementById('milestoneModal').classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMilestoneModal() {
    document.getElementById('milestoneModal').classList.remove('active');
    document.body.style.overflow = '';
  }

  // Close when clicking outside
  document.getElementById('milestoneModal').addEventListener('click', function(e) {
    if (e.target === this) {
      closeMilestoneModal();
    }
  });
</script>
`;

if (!html.includes('id="milestoneModal"')) {
    html = html.replace('</body>', modalHtml + '\n</body>');
    fs.writeFileSync('index.html', html);
    console.log('Updated index.html with modal HTML and JS.');
} else {
    console.log('Modal already exists in index.html');
}

// 3. Add CSS
let css = fs.readFileSync('custom-theme.css', 'utf8');
const modalCss = `
/* Milestone Modal Styles */
.milestone-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(8px);
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.4s ease, visibility 0.4s ease;
}

.milestone-modal-overlay.active {
  opacity: 1;
  visibility: visible;
}

.milestone-modal-content {
  position: relative;
  width: 90%;
  max-width: 900px;
  background: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  transform: translateY(20px) scale(0.95);
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.milestone-modal-overlay.active .milestone-modal-content {
  transform: translateY(0) scale(1);
}

.milestone-modal-close {
  position: absolute;
  top: 15px;
  right: 15px;
  background: rgba(255, 255, 255, 0.9);
  color: #333;
  border: none;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  font-size: 24px;
  line-height: 1;
  cursor: pointer;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  box-shadow: 0 2px 5px rgba(0,0,0,0.2);
}

.milestone-modal-close:hover {
  background: #ff2800;
  color: #fff;
  transform: rotate(90deg);
}

.milestone-modal-split {
  display: flex;
  flex-direction: column;
}

@media (min-width: 768px) {
  .milestone-modal-split {
    flex-direction: row;
  }
}

.milestone-modal-image {
  flex: 1;
  max-height: 250px;
}

@media (min-width: 768px) {
  .milestone-modal-image {
    max-height: none;
    flex: 1.2;
  }
}

.milestone-modal-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.milestone-modal-text {
  flex: 1;
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: #f8f9fa;
}

.milestone-modal-text h2 {
  font-family: var(--wp--preset--font-family--sans-bold, sans-serif);
  color: #004a8b;
  font-size: 2rem;
  margin-bottom: 20px;
  line-height: 1.2;
}

.milestone-modal-text p {
  font-size: 1.1rem;
  color: #555;
  line-height: 1.6;
  margin-bottom: 30px;
}

.milestone-modal-cta {
  background: #ff2800;
  color: #fff;
  border: none;
  padding: 15px 30px;
  font-size: 1rem;
  font-weight: bold;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.3s ease;
  align-self: flex-start;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.milestone-modal-cta:hover {
  background: #cc2000;
}
`;

if (!css.includes('.milestone-modal-overlay')) {
    fs.writeFileSync('custom-theme.css', css + '\n\n' + modalCss);
    console.log('Updated custom-theme.css with modal styles.');
} else {
    console.log('Modal CSS already exists.');
}
