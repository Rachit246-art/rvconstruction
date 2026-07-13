const fs = require('fs');

const customScript = `
<script>
document.addEventListener('DOMContentLoaded', function() {
    const tabs = document.querySelectorAll('.custom-projects-page .wp-block-bechtel-tabs__tab');
    if(tabs.length === 0) return;
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs in this group
            const group = this.closest('.wp-block-bechtel-tabs');
            if(!group) return;
            
            group.querySelectorAll('.wp-block-bechtel-tabs__tab').forEach(t => t.classList.remove('wp-block-bechtel-tabs__tab--active'));
            group.querySelectorAll('.wp-block-bechtel-tabs__tabpanel').forEach(p => p.classList.remove('wp-block-bechtel-tabs__tabpanel--active'));
            
            // Add active class to clicked tab
            this.classList.add('wp-block-bechtel-tabs__tab--active');
            
            // Add active class to corresponding panel
            const controls = this.getAttribute('aria-controls');
            const panel = document.getElementById(controls);
            if(panel) {
                panel.classList.add('wp-block-bechtel-tabs__tabpanel--active');
            }
        });
    });
});
</script>
</body>
`;

const files = ['projects.html', 'approach.html', 'careers.html', 'people.html'];
files.forEach(file => {
    if (!fs.existsSync(file)) return;
    let html = fs.readFileSync(file, 'utf8');
    
    if (html.includes('<!-- custom-tabs-script -->')) return;
    
    html = html.replace('</body>', customScript.replace('<script>', '<!-- custom-tabs-script --><script>'));
    fs.writeFileSync(file, html);
});

console.log('Appended custom tab switcher to files.');
