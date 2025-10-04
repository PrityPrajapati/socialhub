// ===== DASHBOARD PAGE JAVASCRIPT =====

class DashboardManager {
    constructor() {
        this.charts = {};
        this.analysisHistory = [];
        this.init();
    }

    init() {
        // Check authentication
        if (!window.authManager || !window.authManager.isUserAuthenticated()) {
            window.location.href = 'auth.html';
            return;
        }

        // Load user data
        this.loadUserData();
        
        // Load analysis history
        this.loadAnalysisHistory();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Initialize charts
        this.initializeCharts();
        
        // Update dashboard content
        this.updateDashboard();
    }

    loadUserData() {
        const user = window.authManager.getCurrentUser();
        if (user) {
            // Update user info in navigation
            const userAvatar = document.getElementById('userAvatar');
            const userName = document.getElementById('userName');
            const userEmail = document.getElementById('userEmail');
            const welcomeUserName = document.getElementById('welcomeUserName');

            if (userAvatar) {
                userAvatar.src = user.photoURL || 'https://via.placeholder.com/40x40';
            }

            if (userName) {
                userName.textContent = user.displayName || user.email.split('@')[0];
            }

            if (userEmail) {
                userEmail.textContent = user.email;
            }

            if (welcomeUserName) {
                welcomeUserName.textContent = user.displayName || user.email.split('@')[0];
            }
        }
    }

    loadAnalysisHistory() {
        try {
            const history = localStorage.getItem('analysisHistory');
            this.analysisHistory = history ? JSON.parse(history) : [];
        } catch (error) {
            console.error('Error loading analysis history:', error);
            this.analysisHistory = [];
        }
    }

    setupEventListeners() {
        // User menu toggle
        const userMenuToggle = document.getElementById('userMenuToggle');
        const userDropdown = document.getElementById('userDropdown');

        if (userMenuToggle && userDropdown) {
            userMenuToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                userDropdown.classList.toggle('active');
            });

            document.addEventListener('click', (e) => {
                if (!userMenuToggle.contains(e.target)) {
                    userDropdown.classList.remove('active');
                }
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

        // Export report button
        const exportReportBtn = document.getElementById('exportReportBtn');
        if (exportReportBtn) {
            exportReportBtn.addEventListener('click', () => {
                this.exportDashboardReport();
            });
        }

        // Chart time range selector
        const scoreTimeRange = document.getElementById('scoreTimeRange');
        if (scoreTimeRange) {
            scoreTimeRange.addEventListener('change', (e) => {
                this.updateScoreChart(parseInt(e.target.value));
            });
        }
    }

    updateDashboard() {
        this.updateStats();
        this.updateActivity();
        this.updateInsights();
    }

    updateStats() {
        const stats = this.calculateStats();

        // Overall Score
        const overallScore = document.getElementById('overallScore');
        if (overallScore) {
            overallScore.textContent = stats.averageScore;
        }

        // Total Analyses
        const totalAnalyses = document.getElementById('totalAnalyses');
        if (totalAnalyses) {
            totalAnalyses.textContent = stats.totalAnalyses;
        }

        // Active Risks
        const activeRisks = document.getElementById('activeRisks');
        if (activeRisks) {
            activeRisks.textContent = stats.averageRisks;
        }

        // Recommendations Followed
        const recommendationsFollowed = document.getElementById('recommendationsFollowed');
        if (recommendationsFollowed) {
            recommendationsFollowed.textContent = stats.recommendationsFollowed;
        }

        // Update score change indicator
        const scoreChange = document.getElementById('scoreChange');
        if (scoreChange && stats.scoreChange !== null) {
            const changeText = stats.scoreChange > 0 ? `+${stats.scoreChange}` : stats.scoreChange.toString();
            scoreChange.innerHTML = `
                <i class="fas ${stats.scoreChange >= 0 ? 'fa-arrow-up' : 'fa-arrow-down'}"></i>
                ${changeText} from last week
            `;
            scoreChange.className = `stat-change ${stats.scoreChange >= 0 ? 'positive' : 'negative'}`;
        }
    }

    calculateStats() {
        if (this.analysisHistory.length === 0) {
            return {
                averageScore: '--',
                totalAnalyses: 0,
                averageRisks: '--',
                recommendationsFollowed: '--',
                scoreChange: null
            };
        }

        const recentAnalyses = this.analysisHistory.slice(0, 10);
        const averageScore = Math.round(
            recentAnalyses.reduce((sum, analysis) => sum + analysis.privacyScore, 0) / recentAnalyses.length
        );

        const averageRisks = Math.round(
            recentAnalyses.reduce((sum, analysis) => sum + analysis.totalRisks, 0) / recentAnalyses.length
        );

        // Calculate score change (mock calculation)
        let scoreChange = null;
        if (this.analysisHistory.length >= 2) {
            const latest = this.analysisHistory[0].privacyScore;
            const previous = this.analysisHistory[1].privacyScore;
            scoreChange = latest - previous;
        }

        return {
            averageScore,
            totalAnalyses: this.analysisHistory.length,
            averageRisks,
            recommendationsFollowed: Math.floor(Math.random() * 15) + 5, // Mock data
            scoreChange
        };
    }

    updateActivity() {
        const activityList = document.getElementById('activityList');
        if (!activityList) return;

        // Clear existing activity
        activityList.innerHTML = '';

        // Show recent analyses
        const recentAnalyses = this.analysisHistory.slice(0, 5);
        
        if (recentAnalyses.length === 0) {
            activityList.innerHTML = `
                <div class="activity-item">
                    <div class="activity-icon">
                        <i class="fas fa-info-circle"></i>
                    </div>
                    <div class="activity-content">
                        <div class="activity-title">No analyses yet</div>
                        <div class="activity-description">Start by analyzing your social media content</div>
                        <div class="activity-meta">
                            <span class="activity-time">Get started now</span>
                        </div>
                    </div>
                    <div class="activity-actions">
                        <a href="analyzer.html" class="btn btn-sm btn-primary">Start Analysis</a>
                    </div>
                </div>
            `;
            return;
        }

        recentAnalyses.forEach(analysis => {
            const activityItem = document.createElement('div');
            activityItem.className = 'activity-item';
            
            const timeAgo = this.getTimeAgo(analysis.timestamp);
            const riskLevel = this.getRiskLevel(analysis.privacyScore);
            
            activityItem.innerHTML = `
                <div class="activity-icon">
                    <i class="fas fa-search"></i>
                </div>
                <div class="activity-content">
                    <div class="activity-title">Privacy analysis completed</div>
                    <div class="activity-description">Analyzed ${analysis.contentLength} characters of content</div>
                    <div class="activity-meta">
                        <span class="activity-time">${timeAgo}</span>
                        <span class="activity-score">Score: ${analysis.privacyScore}/100</span>
                        <span class="activity-risks">${analysis.totalRisks} risks found</span>
                    </div>
                </div>
                <div class="activity-actions">
                    <button class="btn btn-sm btn-outline" onclick="dashboard.viewAnalysisDetails('${analysis.id}')">
                        View Details
                    </button>
                </div>
            `;
            
            activityList.appendChild(activityItem);
        });
    }

    updateInsights() {
        // Update insights based on analysis history
        const insights = this.generateInsights();
        
        // This would update the insights cards with real data
        // For now, the insights are static in the HTML
    }

    generateInsights() {
        if (this.analysisHistory.length === 0) return [];

        const insights = [];
        const recentAnalysis = this.analysisHistory[0];
        
        // Generate insights based on recent analysis
        if (recentAnalysis.riskDistribution.high > 0) {
            insights.push({
                type: 'high-risk',
                title: 'High Risk Items Detected',
                description: `Your recent analysis found ${recentAnalysis.riskDistribution.high} high-risk items that need immediate attention.`,
                action: 'Review Now'
            });
        }

        return insights;
    }

    initializeCharts() {
        this.createScoreChart();
        this.createRiskChart();
    }

    createScoreChart() {
        const ctx = document.getElementById('scoreChart');
        if (!ctx) return;

        const chartData = this.getScoreChartData(30); // Last 30 days

        this.charts.score = new Chart(ctx, {
            type: 'line',
            data: {
                labels: chartData.labels,
                datasets: [{
                    label: 'Privacy Score',
                    data: chartData.scores,
                    borderColor: '#30baf6',
                    backgroundColor: 'rgba(48, 186, 246, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#30baf6',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#6b7280'
                        }
                    },
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            color: '#f3f4f6'
                        },
                        ticks: {
                            color: '#6b7280'
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                }
            }
        });
    }

    createRiskChart() {
        const ctx = document.getElementById('riskChart');
        if (!ctx) return;

        const riskData = this.getRiskChartData();

        this.charts.risk = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['High Risk', 'Medium Risk', 'Low Risk'],
                datasets: [{
                    data: riskData.values,
                    backgroundColor: [
                        '#ef4444',
                        '#f59e0b',
                        '#10b981'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true,
                            color: '#6b7280'
                        }
                    }
                }
            }
        });
    }

    getScoreChartData(days) {
        const labels = [];
        const scores = [];
        
        // Generate mock data for the chart
        for (let i = days - 1; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
            
            // Use real data if available, otherwise generate mock data
            const analysisForDate = this.analysisHistory.find(analysis => {
                const analysisDate = new Date(analysis.timestamp);
                return analysisDate.toDateString() === date.toDateString();
            });
            
            if (analysisForDate) {
                scores.push(analysisForDate.privacyScore);
            } else {
                // Generate realistic mock data with some variation
                const baseScore = 70;
                const variation = Math.random() * 20 - 10; // ±10 points
                scores.push(Math.max(0, Math.min(100, Math.round(baseScore + variation))));
            }
        }
        
        return { labels, scores };
    }

    getRiskChartData() {
        if (this.analysisHistory.length === 0) {
            return { values: [1, 2, 3] }; // Mock data
        }

        const recentAnalysis = this.analysisHistory[0];
        return {
            values: [
                recentAnalysis.riskDistribution.high + recentAnalysis.riskDistribution.critical,
                recentAnalysis.riskDistribution.medium,
                recentAnalysis.riskDistribution.low
            ]
        };
    }

    updateScoreChart(days) {
        if (!this.charts.score) return;

        const chartData = this.getScoreChartData(days);
        this.charts.score.data.labels = chartData.labels;
        this.charts.score.data.datasets[0].data = chartData.scores;
        this.charts.score.update();
    }

    viewAnalysisDetails(analysisId) {
        // In a real app, this would load the specific analysis
        // For now, just redirect to results page
        window.location.href = 'results.html';
    }

    async exportDashboardReport() {
        try {
            showLoading('Generating dashboard report...');
            
            // Simulate report generation
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            const reportData = this.generateDashboardReport();
            this.downloadReport(reportData);
            
            showToast('Dashboard report exported successfully!', 'success');
            
        } catch (error) {
            console.error('Error exporting report:', error);
            showToast('Failed to export dashboard report', 'error');
        } finally {
            hideLoading();
        }
    }

    generateDashboardReport() {
        const stats = this.calculateStats();
        const user = window.authManager.getCurrentUser();
        
        return `
PRIVACY DASHBOARD REPORT
Generated on: ${new Date().toLocaleDateString()}
User: ${user.displayName || user.email}

OVERVIEW STATISTICS:
- Average Privacy Score: ${stats.averageScore}/100
- Total Analyses: ${stats.totalAnalyses}
- Average Risks per Analysis: ${stats.averageRisks}
- Recommendations Followed: ${stats.recommendationsFollowed}

RECENT ANALYSIS HISTORY:
${this.analysisHistory.slice(0, 10).map((analysis, index) => `
${index + 1}. Analysis from ${new Date(analysis.timestamp).toLocaleDateString()}
   - Privacy Score: ${analysis.privacyScore}/100
   - Total Risks: ${analysis.totalRisks}
   - Content Length: ${analysis.contentLength} characters
   - Processing Time: ${analysis.processingTime}ms
`).join('')}

RECOMMENDATIONS:
- Continue regular privacy analyses
- Address high-risk items immediately
- Review privacy settings monthly
- Stay updated on privacy best practices

---
Generated by Social Privacy Analyzer Dashboard
        `.trim();
    }

    downloadReport(content) {
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `privacy-dashboard-report-${Date.now()}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    getTimeAgo(timestamp) {
        const now = new Date();
        const date = new Date(timestamp);
        const diffInSeconds = Math.floor((now - date) / 1000);
        
        const intervals = {
            year: 31536000,
            month: 2592000,
            week: 604800,
            day: 86400,
            hour: 3600,
            minute: 60
        };
        
        for (const [unit, seconds] of Object.entries(intervals)) {
            const interval = Math.floor(diffInSeconds / seconds);
            if (interval >= 1) {
                return `${interval} ${unit}${interval > 1 ? 's' : ''} ago`;
            }
        }
        
        return 'Just now';
    }

    getRiskLevel(score) {
        if (score >= 80) return 'low';
        if (score >= 60) return 'medium';
        return 'high';
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.dashboard = new DashboardManager();
});

// Export for global access
window.DashboardManager = DashboardManager;
