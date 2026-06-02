// Load reports dynamically
function loadReports() {
    fetch('/reports_list.json')
        .then(response => response.json())
        .then(reports => {
            const container = document.getElementById('reports-container');
            if (!container) return;
            
            if (reports.length === 0) {
                container.innerHTML = '<div class="loading-spinner">No reports found. Run a scan to generate your first report.</div>';
                return;
            }
            
            container.innerHTML = reports.map(report => `
                <div class="report-card">
                    <div class="report-header">
                        <i class="fas fa-file-alt"></i>
                        <strong>Security Assessment Report</strong>
                    </div>
                    <div class="report-body">
                        <h3 class="report-title">🎯 ${report.domain}</h3>
                        <div class="report-meta">
                            <span><i class="far fa-calendar-alt"></i> ${report.date}</span>
                            <span><i class="far fa-clock"></i> Report ID: ${report.id}</span>
                        </div>
                        <div class="report-stats">
                            <div class="report-stat"><strong>🔴 Vulnerabilities:</strong> ${report.vulnerabilities}</div>
                            <div class="report-stat"><strong>🌐 Subdomains:</strong> ${report.subdomains}</div>
                        </div>
                    </div>
                    <div class="report-footer">
                        <a href="/reports/${report.filename}" class="report-link" target="_blank">
                            <i class="fas fa-external-link-alt"></i> View Full Report
                        </a>
                    </div>
                </div>
            `).join('');
        })
        .catch(error => {
            console.error('Error loading reports:', error);
        });
}

// Update dashboard statistics
function updateDashboardStats() {
    fetch('/reports_list.json')
        .then(response => response.json())
        .then(reports => {
            const totalDomains = reports.length;
            const totalSubdomains = reports.reduce((sum, r) => sum + (r.subdomains || 0), 0);
            const totalVulns = reports.reduce((sum, r) => sum + (r.vulnerabilities || 0), 0);
            
            const elements = {
                'total-domains': totalDomains,
                'total-subdomains': totalSubdomains,
                'total-vulns': totalVulns
            };
            
            Object.entries(elements).forEach(([id, value]) => {
                const el = document.getElementById(id);
                if (el) animateNumber(el, value);
            });
        })
        .catch(error => console.error('Error loading stats:', error));
}

function animateNumber(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.innerText = target;
            clearInterval(timer);
        } else {
            element.innerText = Math.floor(current);
        }
    }, 20);
}

// Load everything on page load
document.addEventListener('DOMContentLoaded', () => {
    loadReports();
    updateDashboardStats();
});
