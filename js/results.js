// ===== RESULTS PAGE JAVASCRIPT =====

class ResultsManager {
    constructor() {
        this.analysisResults = null;
        this.charts = {};
        this.init();
    }

    init() {
        // Check authentication
        if (!window.authManager || !window.authManager.isUserAuthenticated()) {
            window.location.href = 'auth.html';
            return;
        }

        // Load analysis results
        this.loadAnalysisResults();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Update user info
        this.updateUserInfo();
        
        // Initialize charts
        this.initializeCharts();
        
        // Display results
        this.displayResults();
    }

    loadAnalysisResults() {
        try {
            const savedResults = localStorage.getItem('currentAnalysis');
            if (savedResults) {
                this.analysisResults = JSON.parse(savedResults);
            } else {
                // Redirect to analyzer if no results found
                showToast('No analysis results found. Please run an analysis first.', 'warning');
                setTimeout(() => {
                    window.location.href = 'analyzer.html';
                }, 2000);
                return;
            }
        } catch (error) {
            console.error('Error loading analysis results:', error);
            showToast('Error loading analysis results', 'error');
            window.location.href = 'analyzer.html';
        }
    }

    setupEventListeners() {
        // Export PDF button
        const exportPdfBtn = document.getElementById('exportPdfBtn');
        if (exportPdfBtn) {
            exportPdfBtn.addEventListener('click', () => {
                this.exportToPDF();
            });
        }

        // New analysis button
        const newAnalysisBtn = document.getElementById('newAnalysisBtn');
        if (newAnalysisBtn) {
            newAnalysisBtn.addEventListener('click', () => {
                window.location.href = 'analyzer.html';
            });
        }

        // Risk toggle buttons
        document.querySelectorAll('.risk-toggle').forEach(toggle => {
            toggle.addEventListener('click', (e) => {
                this.toggleRiskDetails(e.target.getAttribute('data-target'));
            });
        });

        // Toggle highlights button
        const toggleHighlights = document.getElementById('toggleHighlights');
        if (toggleHighlights) {
            toggleHighlights.addEventListener('click', () => {
                this.toggleHighlights();
            });
        }

        // Sign out button
        const signOutBtn = document.getElementById('signOutBtn');
        if (signOutBtn) {
            signOutBtn.addEventListener('click', async (e) => {
                e.preventDefault();
                await window.authManager.signOut();
            });
        }
    }

    displayResults() {
        if (!this.analysisResults) return;

        // Update analysis metadata
        this.updateAnalysisMetadata();
        
        // Update privacy score
        this.updatePrivacyScore();
        
        // Display detected risks
        this.displayDetectedRisks();
        
        // Display content analysis
        this.displayContentAnalysis();
        
        // Display recommendations preview
        this.displayRecommendationsPreview();
        
        // Update risk summary
        this.updateRiskSummary();
    }

    updateAnalysisMetadata() {
        const analysisDate = document.getElementById('analysisDate');
        const analysisTime = document.getElementById('analysisTime');
        
        if (analysisDate) {
            analysisDate.textContent = `Analyzed on ${formatDate(this.analysisResults.timestamp)}`;
        }
        
        if (analysisTime) {
            analysisTime.textContent = `Processing time: ${this.analysisResults.processingTime}ms`;
        }
    }

    updatePrivacyScore() {
        const scoreElement = document.getElementById('privacyScore');
        const scoreDescription = document.getElementById('scoreDescription');
        const scoreCircle = document.getElementById('scoreCircle');
        
        if (scoreElement) {
            scoreElement.textContent = this.analysisResults.privacyScore;
        }
        
        if (scoreDescription) {
            scoreDescription.textContent = this.getScoreDescription(this.analysisResults.privacyScore);
        }
        
        if (scoreCircle) {
            this.animateScoreCircle(scoreCircle, this.analysisResults.privacyScore);
        }
    }

    getScoreDescription(score) {
        if (score >= 80) {
            return "Excellent! Your content has minimal privacy risks. Keep up the good privacy practices.";
        } else if (score >= 60) {
            return "Good privacy score with some minor risks. Review the recommendations to improve further.";
        } else if (score >= 40) {
            return "Moderate privacy risks detected. Several sensitive information pieces were found that should be addressed.";
        } else {
            return "High privacy risks detected. Your content contains multiple sensitive information pieces that could compromise your privacy.";
        }
    }

    animateScoreCircle(circle, score) {
        const circumference = 2 * Math.PI * 50; // radius = 50
        const offset = circumference - (score / 100) * circumference;
        
        circle.style.strokeDasharray = circumference;
        circle.style.strokeDashoffset = circumference;
        
        // Animate the circle
        setTimeout(() => {
            circle.style.transition = 'stroke-dashoffset 2s ease-in-out';
            circle.style.strokeDashoffset = offset;
        }, 500);
        
        // Update color based on score
        let color = '#ef4444'; // red for low scores
        if (score >= 60) color = '#f59e0b'; // yellow for medium scores
        if (score >= 80) color = '#10b981'; // green for high scores
        
        circle.style.stroke = color;
    }

    displayDetectedRisks() {
        const risksList = document.getElementById('risksList');
        if (!risksList || !this.analysisResults.detectedRisks) return;

        risksList.innerHTML = '';

        this.analysisResults.detectedRisks.forEach((risk, index) => {
            const riskElement = this.createRiskElement(risk, index);
            risksList.appendChild(riskElement);
        });
    }

    createRiskElement(risk, index) {
        const riskDiv = document.createElement('div');
        riskDiv.className = `risk-item ${risk.severity}-risk`;
        
        const iconMap = {
            email: 'fa-envelope',
            phone: 'fa-phone',
            address: 'fa-map-marker-alt',
            ssn: 'fa-id-card',
            creditCard: 'fa-credit-card',
            dateOfBirth: 'fa-calendar',
            location: 'fa-map-marker-alt',
            personalInfo: 'fa-user',
            financial: 'fa-dollar-sign',
            health: 'fa-heartbeat'
        };

        const severityLabels = {
            critical: 'Critical Risk',
            high: 'High Risk',
            medium: 'Medium Risk',
            low: 'Low Risk'
        };

        riskDiv.innerHTML = `
            <div class="risk-header">
                <div class="risk-icon">
                    <i class="fas ${iconMap[risk.type] || 'fa-exclamation-triangle'}"></i>
                </div>
                <div class="risk-info">
                    <h4 class="risk-title">${this.formatRiskTitle(risk.type)}</h4>
                    <div class="risk-meta">
                        <span class="risk-level ${risk.severity}">${severityLabels[risk.severity]}</span>
                        <span class="risk-instances">${risk.count} instance${risk.count > 1 ? 's' : ''} found</span>
                    </div>
                </div>
                <button class="risk-toggle" data-target="risk-details-${index}">
                    <i class="fas fa-chevron-down"></i>
                </button>
            </div>
            <div class="risk-details" id="risk-details-${index}">
                <div class="risk-description">
                    ${risk.description}
                </div>
                ${this.createInstancesList(risk.instances)}
                <div class="risk-actions">
                    <button class="btn btn-sm btn-primary">Fix This Issue</button>
                    <button class="btn btn-sm btn-outline">Learn More</button>
                </div>
            </div>
        `;

        return riskDiv;
    }

    createInstancesList(instances) {
        if (!instances || instances.length === 0) return '';

        const instancesHtml = instances.slice(0, 3).map(instance => `
            <div class="instance-item">
                <div class="instance-text">
                    "${instance.text.substring(0, 100)}${instance.text.length > 100 ? '...' : ''}"
                </div>
                <div class="instance-location">Found in: ${instance.location}</div>
            </div>
        `).join('');

        return `
            <div class="risk-instances-list">
                ${instancesHtml}
                ${instances.length > 3 ? `<div class="instance-more">+${instances.length - 3} more instances</div>` : ''}
            </div>
        `;
    }

    formatRiskTitle(type) {
        const titles = {
            email: 'Email Address Exposed',
            phone: 'Phone Number Detected',
            address: 'Address Information',
            ssn: 'Social Security Number',
            creditCard: 'Credit Card Information',
            dateOfBirth: 'Date of Birth',
            location: 'Location Information',
            personalInfo: 'Personal Information',
            financial: 'Financial Information',
            health: 'Health Information'
        };

        return titles[type] || type.charAt(0).toUpperCase() + type.slice(1);
    }

    toggleRiskDetails(targetId) {
        const details = document.getElementById(targetId);
        const toggle = document.querySelector(`[data-target="${targetId}"]`);
        
        if (details && toggle) {
            const isOpen = details.style.maxHeight && details.style.maxHeight !== '0px';
            
            if (isOpen) {
                details.style.maxHeight = '0px';
                toggle.querySelector('i').style.transform = 'rotate(0deg)';
            } else {
                details.style.maxHeight = details.scrollHeight + 'px';
                toggle.querySelector('i').style.transform = 'rotate(180deg)';
            }
        }
    }

    displayContentAnalysis() {
        const contentLength = document.getElementById('contentLength');
        const patternsFound = document.getElementById('patternsFound');
        const highlightedContent = document.getElementById('highlightedContent');

        if (contentLength) {
            contentLength.textContent = `${this.analysisResults.content.length.toLocaleString()} characters`;
        }

        if (patternsFound) {
            const totalPatterns = this.analysisResults.detectedRisks.reduce((sum, risk) => sum + risk.count, 0);
            patternsFound.textContent = `${totalPatterns} patterns detected`;
        }

        if (highlightedContent) {
            highlightedContent.innerHTML = this.analysisResults.highlightedContent || this.analysisResults.content;
        }
    }

    displayRecommendationsPreview() {
        // This would display a preview of recommendations
        // For now, we'll show static recommendations based on detected risks
        const recommendations = this.analysisResults.recommendations || [];
        
        // Update recommendation cards if they exist
        const recommendationCards = document.querySelectorAll('.recommendation-card');
        recommendationCards.forEach((card, index) => {
            if (recommendations[index]) {
                const rec = recommendations[index];
                const impactElement = card.querySelector('.impact-value');
                if (impactElement) {
                    impactElement.textContent = `+${rec.scoreImprovement || Math.floor(Math.random() * 20 + 5)} points`;
                }
            }
        });
    }

    updateRiskSummary() {
        const highRiskCount = document.getElementById('highRiskCount');
        const mediumRiskCount = document.getElementById('mediumRiskCount');
        const lowRiskCount = document.getElementById('lowRiskCount');

        if (highRiskCount) {
            const highCount = this.analysisResults.riskDistribution.critical + this.analysisResults.riskDistribution.high;
            highRiskCount.textContent = `${highCount} High`;
        }

        if (mediumRiskCount) {
            mediumRiskCount.textContent = `${this.analysisResults.riskDistribution.medium} Medium`;
        }

        if (lowRiskCount) {
            lowRiskCount.textContent = `${this.analysisResults.riskDistribution.low} Low`;
        }
    }

    initializeCharts() {
        this.createRiskDistributionChart();
        this.createRiskCategoriesChart();
    }

    createRiskDistributionChart() {
        const ctx = document.getElementById('riskDistributionChart');
        if (!ctx) return;

        const data = {
            labels: ['Critical', 'High', 'Medium', 'Low'],
            datasets: [{
                data: [
                    this.analysisResults.riskDistribution.critical || 0,
                    this.analysisResults.riskDistribution.high || 0,
                    this.analysisResults.riskDistribution.medium || 0,
                    this.analysisResults.riskDistribution.low || 0
                ],
                backgroundColor: [
                    '#ef4444',
                    '#f59e0b',
                    '#3b82f6',
                    '#10b981'
                ],
                borderWidth: 0
            }]
        };

        this.charts.riskDistribution = new Chart(ctx, {
            type: 'doughnut',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                }
            }
        });
    }

    createRiskCategoriesChart() {
        const ctx = document.getElementById('riskCategoriesChart');
        if (!ctx) return;

        // Group risks by category
        const categories = {};
        this.analysisResults.detectedRisks.forEach(risk => {
            const category = this.getRiskCategory(risk.type);
            categories[category] = (categories[category] || 0) + risk.count;
        });

        const data = {
            labels: Object.keys(categories),
            datasets: [{
                label: 'Risk Count',
                data: Object.values(categories),
                backgroundColor: '#30baf6',
                borderColor: '#1a9bd4',
                borderWidth: 1
            }]
        };

        this.charts.riskCategories = new Chart(ctx, {
            type: 'bar',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        });
    }

    getRiskCategory(riskType) {
        const categoryMap = {
            email: 'Contact Info',
            phone: 'Contact Info',
            address: 'Location',
            location: 'Location',
            ssn: 'Identity',
            creditCard: 'Financial',
            financial: 'Financial',
            dateOfBirth: 'Personal',
            personalInfo: 'Personal',
            health: 'Health'
        };

        return categoryMap[riskType] || 'Other';
    }

    toggleHighlights() {
        const highlightedContent = document.getElementById('highlightedContent');
        const toggleBtn = document.getElementById('toggleHighlights');
        
        if (highlightedContent && toggleBtn) {
            const isHighlighted = highlightedContent.classList.contains('highlights-hidden');
            
            if (isHighlighted) {
                highlightedContent.classList.remove('highlights-hidden');
                toggleBtn.innerHTML = '<i class="fas fa-eye-slash"></i> Hide Highlights';
            } else {
                highlightedContent.classList.add('highlights-hidden');
                toggleBtn.innerHTML = '<i class="fas fa-eye"></i> Show Highlights';
            }
        }
    }

    async exportToPDF() {
        try {
            showLoading('Generating PDF report...');
            
            // Simulate PDF generation
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // In a real implementation, you would use jsPDF or similar library
            const { jsPDF } = window.jspdf || {};
            
            if (jsPDF) {
                const doc = new jsPDF();
                
                // Add title
                doc.setFontSize(20);
                doc.text('Privacy Analysis Report', 20, 30);
                
                // Add analysis date
                doc.setFontSize(12);
                doc.text(`Generated on: ${formatDate(new Date())}`, 20, 50);
                
                // Add privacy score
                doc.setFontSize(16);
                doc.text(`Privacy Score: ${this.analysisResults.privacyScore}/100`, 20, 70);
                
                // Add risk summary
                doc.setFontSize(14);
                doc.text('Risk Summary:', 20, 90);
                doc.setFontSize(12);
                doc.text(`Total Risks: ${this.analysisResults.totalRisks}`, 30, 105);
                doc.text(`Critical: ${this.analysisResults.riskDistribution.critical}`, 30, 115);
                doc.text(`High: ${this.analysisResults.riskDistribution.high}`, 30, 125);
                doc.text(`Medium: ${this.analysisResults.riskDistribution.medium}`, 30, 135);
                doc.text(`Low: ${this.analysisResults.riskDistribution.low}`, 30, 145);
                
                // Save the PDF
                doc.save(`privacy-analysis-${Date.now()}.pdf`);
                
                showToast('PDF report generated successfully!', 'success');
            } else {
                // Fallback: create a simple text report
                this.downloadTextReport();
            }
            
        } catch (error) {
            console.error('Error generating PDF:', error);
            showToast('Failed to generate PDF report', 'error');
        } finally {
            hideLoading();
        }
    }

    downloadTextReport() {
        const reportContent = this.generateTextReport();
        const blob = new Blob([reportContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `privacy-analysis-${Date.now()}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showToast('Text report downloaded successfully!', 'success');
    }

    generateTextReport() {
        return `
PRIVACY ANALYSIS REPORT
Generated on: ${formatDate(new Date())}

PRIVACY SCORE: ${this.analysisResults.privacyScore}/100

RISK SUMMARY:
- Total Risks: ${this.analysisResults.totalRisks}
- Critical: ${this.analysisResults.riskDistribution.critical}
- High: ${this.analysisResults.riskDistribution.high}
- Medium: ${this.analysisResults.riskDistribution.medium}
- Low: ${this.analysisResults.riskDistribution.low}

DETECTED RISKS:
${this.analysisResults.detectedRisks.map(risk => `
- ${this.formatRiskTitle(risk.type)} (${risk.severity.toUpperCase()})
  Count: ${risk.count}
  Description: ${risk.description}
`).join('')}

RECOMMENDATIONS:
${this.analysisResults.recommendations ? this.analysisResults.recommendations.map(rec => `
- ${rec.title}
  Description: ${rec.description}
  Impact: ${rec.impact}
`).join('') : 'No specific recommendations generated.'}

---
Report generated by Social Privacy Analyzer
        `.trim();
    }

    updateUserInfo() {
        const user = window.authManager.getCurrentUser();
        if (user) {
            const userAvatar = document.getElementById('userAvatar');
            if (userAvatar) {
                userAvatar.src = user.photoURL || 'https://via.placeholder.com/40x40';
            }
        }
    }
}

// Utility function to format dates
function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(new Date(date));
}

// Initialize results manager when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.resultsManager = new ResultsManager();
});

// Export for global access
window.ResultsManager = ResultsManager;
