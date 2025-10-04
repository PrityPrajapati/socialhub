// ===== RECOMMENDATIONS PAGE JAVASCRIPT =====

class RecommendationsManager {
    constructor() {
        this.recommendations = [];
        this.filteredRecommendations = [];
        this.completedRecommendations = new Set();
        this.init();
    }

    init() {
        // Check authentication
        if (!window.authManager || !window.authManager.isUserAuthenticated()) {
            window.location.href = 'auth.html';
            return;
        }

        // Load recommendations data
        this.loadRecommendations();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Update user info
        this.updateUserInfo();
        
        // Display recommendations
        this.displayRecommendations();
        
        // Update stats
        this.updateStats();
    }

    loadRecommendations() {
        // Load from analysis results or generate mock recommendations
        try {
            const analysisResults = localStorage.getItem('currentAnalysis');
            if (analysisResults) {
                const results = JSON.parse(analysisResults);
                this.recommendations = this.generateRecommendationsFromAnalysis(results);
            } else {
                this.recommendations = this.generateMockRecommendations();
            }
            
            // Load completed recommendations from localStorage
            const completed = localStorage.getItem('completedRecommendations');
            if (completed) {
                this.completedRecommendations = new Set(JSON.parse(completed));
            }
            
            this.filteredRecommendations = [...this.recommendations];
        } catch (error) {
            console.error('Error loading recommendations:', error);
            this.recommendations = this.generateMockRecommendations();
            this.filteredRecommendations = [...this.recommendations];
        }
    }

    generateRecommendationsFromAnalysis(results) {
        const recommendations = [];
        
        results.detectedRisks.forEach((risk, index) => {
            const recommendation = this.createRecommendationFromRisk(risk, index);
            if (recommendation) {
                recommendations.push(recommendation);
            }
        });

        // Add general recommendations
        recommendations.push(...this.getGeneralRecommendations(results.privacyScore));

        return recommendations;
    }

    createRecommendationFromRisk(risk, index) {
        const recommendationTemplates = {
            email: {
                title: 'Remove Email from Public Content',
                description: 'Your email address is visible in your content, making you vulnerable to spam and phishing attacks.',
                category: 'personal-info',
                impact: 'high',
                difficulty: 'easy',
                estimatedTime: '2 minutes',
                scoreImprovement: 15,
                actions: [
                    'Remove email from bio and posts',
                    'Use contact forms instead',
                    'Create a separate public email if needed'
                ]
            },
            phone: {
                title: 'Remove Phone Number',
                description: 'Phone numbers in public content can lead to unwanted calls and SMS spam.',
                category: 'personal-info',
                impact: 'high',
                difficulty: 'easy',
                estimatedTime: '1 minute',
                scoreImprovement: 20,
                actions: [
                    'Delete posts containing phone numbers',
                    'Use messaging apps instead',
                    'Consider a separate business line'
                ]
            },
            address: {
                title: 'Remove Address Information',
                description: 'Home addresses compromise your safety and should never be shared publicly.',
                category: 'personal-info',
                impact: 'critical',
                difficulty: 'easy',
                estimatedTime: '1 minute',
                scoreImprovement: 25,
                actions: [
                    'Remove specific addresses immediately',
                    'Use general location references',
                    'Meet contacts in public places'
                ]
            },
            location: {
                title: 'Limit Location Sharing',
                description: 'Frequent location sharing can reveal your daily patterns and routines.',
                category: 'privacy-settings',
                impact: 'medium',
                difficulty: 'easy',
                estimatedTime: '5 minutes',
                scoreImprovement: 10,
                actions: [
                    'Disable automatic location tagging',
                    'Review location history settings',
                    'Share locations after leaving the place'
                ]
            }
        };

        const template = recommendationTemplates[risk.type];
        if (!template) return null;

        return {
            id: `rec_${index}`,
            type: risk.type,
            title: template.title,
            description: template.description,
            category: template.category,
            impact: template.impact,
            difficulty: template.difficulty,
            estimatedTime: template.estimatedTime,
            scoreImprovement: template.scoreImprovement,
            actions: template.actions,
            priority: this.calculatePriority(template.impact, risk.count),
            affectedInstances: risk.count,
            status: 'pending'
        };
    }

    getGeneralRecommendations(privacyScore) {
        const general = [];

        if (privacyScore < 60) {
            general.push({
                id: 'gen_privacy_review',
                type: 'general',
                title: 'Complete Privacy Settings Review',
                description: 'Your privacy score indicates multiple areas for improvement. A comprehensive review is recommended.',
                category: 'privacy-settings',
                impact: 'high',
                difficulty: 'medium',
                estimatedTime: '15 minutes',
                scoreImprovement: 20,
                actions: [
                    'Review all social media privacy settings',
                    'Limit post visibility to friends only',
                    'Disable public search indexing',
                    'Review tagged photos and posts'
                ],
                priority: 'high',
                status: 'pending'
            });
        }

        general.push({
            id: 'gen_2fa',
            type: 'security',
            title: 'Enable Two-Factor Authentication',
            description: 'Add an extra layer of security to your accounts with two-factor authentication.',
            category: 'security',
            impact: 'medium',
            difficulty: 'easy',
            estimatedTime: '10 minutes',
            scoreImprovement: 12,
            actions: [
                'Enable 2FA on all social media accounts',
                'Use authenticator apps instead of SMS',
                'Keep backup codes in a secure location'
            ],
            priority: 'medium',
            status: 'pending'
        });

        return general;
    }

    generateMockRecommendations() {
        return [
            {
                id: 'rec_1',
                type: 'email',
                title: 'Remove Email from Public Bio',
                description: 'Your email address is publicly visible in your bio, making you vulnerable to spam and phishing attacks.',
                category: 'personal-info',
                impact: 'high',
                difficulty: 'easy',
                estimatedTime: '2 minutes',
                scoreImprovement: 15,
                actions: [
                    'Go to your profile settings',
                    'Edit your bio section',
                    'Remove or replace email with "DM for contact"',
                    'Save changes'
                ],
                priority: 'high',
                affectedInstances: 3,
                status: 'pending'
            },
            {
                id: 'rec_2',
                type: 'privacy',
                title: 'Make Profile Private',
                description: 'Switch your profile to private mode to control who can see your posts and personal information.',
                category: 'privacy-settings',
                impact: 'high',
                difficulty: 'easy',
                estimatedTime: '3 minutes',
                scoreImprovement: 12,
                actions: [
                    'Go to privacy settings',
                    'Change profile visibility to private',
                    'Review follower requests',
                    'Update post visibility settings'
                ],
                priority: 'high',
                status: 'pending'
            },
            {
                id: 'rec_3',
                type: 'location',
                title: 'Disable Location Tagging',
                description: 'Turn off automatic location tagging to prevent revealing your daily patterns and whereabouts.',
                category: 'content-sharing',
                impact: 'medium',
                difficulty: 'easy',
                estimatedTime: '5 minutes',
                scoreImprovement: 8,
                actions: [
                    'Open app settings',
                    'Find location services',
                    'Disable automatic location tagging',
                    'Review existing posts with locations'
                ],
                priority: 'medium',
                status: 'pending'
            }
        ];
    }

    calculatePriority(impact, count = 1) {
        const impactScores = { critical: 4, high: 3, medium: 2, low: 1 };
        const score = impactScores[impact] * count;
        
        if (score >= 8) return 'high';
        if (score >= 4) return 'medium';
        return 'low';
    }

    setupEventListeners() {
        // Filter controls
        const impactFilter = document.getElementById('impactFilter');
        const statusFilter = document.getElementById('statusFilter');
        const categoryFilter = document.getElementById('categoryFilter');

        [impactFilter, statusFilter, categoryFilter].forEach(filter => {
            if (filter) {
                filter.addEventListener('change', () => {
                    this.applyFilters();
                });
            }
        });

        // Mark complete buttons
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('mark-complete-btn')) {
                const recommendationId = e.target.getAttribute('data-recommendation') || 
                                       e.target.closest('.recommendation-card, .recommendation-item').getAttribute('data-id');
                if (recommendationId) {
                    this.markAsComplete(recommendationId);
                }
            }
        });

        // Recommendation item toggles
        document.querySelectorAll('.item-toggle').forEach(toggle => {
            toggle.addEventListener('click', (e) => {
                this.toggleRecommendationDetails(e.target);
            });
        });

        // Implement all recommendations button
        const implementAllBtn = document.getElementById('implementAllBtn');
        if (implementAllBtn) {
            implementAllBtn.addEventListener('click', () => {
                this.implementAllRecommendations();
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

    displayRecommendations() {
        this.displayPriorityRecommendations();
        this.displayAllRecommendations();
    }

    displayPriorityRecommendations() {
        const container = document.querySelector('.priority-recommendations');
        if (!container) return;

        const priorityRecs = this.filteredRecommendations
            .filter(rec => rec.priority === 'high' && !this.completedRecommendations.has(rec.id))
            .slice(0, 3);

        container.innerHTML = '';

        priorityRecs.forEach(rec => {
            const recElement = this.createPriorityRecommendationElement(rec);
            container.appendChild(recElement);
        });
    }

    createPriorityRecommendationElement(rec) {
        const div = document.createElement('div');
        div.className = 'recommendation-card priority';
        div.setAttribute('data-id', rec.id);

        div.innerHTML = `
            <div class="card-header">
                <div class="recommendation-icon">
                    <i class="fas ${this.getIconForType(rec.type)}"></i>
                </div>
                <div class="recommendation-info">
                    <h3 class="recommendation-title">${rec.title}</h3>
                    <div class="recommendation-meta">
                        <span class="impact-badge ${rec.impact}">${rec.impact.charAt(0).toUpperCase() + rec.impact.slice(1)} Impact</span>
                        <span class="difficulty ${rec.difficulty}">${rec.difficulty.charAt(0).toUpperCase() + rec.difficulty.slice(1)} Fix</span>
                        <span class="time-estimate">${rec.estimatedTime}</span>
                    </div>
                </div>
                <div class="recommendation-score">
                    <span class="score-increase">+${rec.scoreImprovement}</span>
                </div>
            </div>
            <div class="card-content">
                <p class="recommendation-description">${rec.description}</p>
                ${rec.actions ? this.createActionsList(rec.actions) : ''}
                ${rec.affectedInstances ? this.createAffectedContent(rec) : ''}
                <div class="card-actions">
                    <button class="btn btn-primary mark-complete-btn" data-recommendation="${rec.id}">
                        <i class="fas fa-check"></i>
                        Mark as Complete
                    </button>
                    <button class="btn btn-outline">
                        <i class="fas fa-external-link-alt"></i>
                        View Guide
                    </button>
                </div>
            </div>
        `;

        return div;
    }

    displayAllRecommendations() {
        const container = document.getElementById('recommendationsList');
        if (!container) return;

        container.innerHTML = '';

        this.filteredRecommendations.forEach(rec => {
            const recElement = this.createRecommendationItemElement(rec);
            container.appendChild(recElement);
        });
    }

    createRecommendationItemElement(rec) {
        const div = document.createElement('div');
        div.className = `recommendation-item ${this.completedRecommendations.has(rec.id) ? 'completed' : ''}`;
        div.setAttribute('data-impact', rec.impact);
        div.setAttribute('data-status', this.completedRecommendations.has(rec.id) ? 'completed' : 'pending');
        div.setAttribute('data-category', rec.category);
        div.setAttribute('data-id', rec.id);

        const isCompleted = this.completedRecommendations.has(rec.id);

        div.innerHTML = `
            <div class="item-header">
                <div class="item-icon">
                    <i class="fas ${isCompleted ? 'fa-check-circle' : this.getIconForType(rec.type)}"></i>
                </div>
                <div class="item-info">
                    <h4 class="item-title">${rec.title}</h4>
                    <div class="item-meta">
                        <span class="impact-badge ${rec.impact}">${rec.impact.charAt(0).toUpperCase() + rec.impact.slice(1)} Impact</span>
                        <span class="category-tag">${this.formatCategory(rec.category)}</span>
                        ${isCompleted ? '<span class="status-badge completed">Completed</span>' : ''}
                    </div>
                </div>
                <div class="item-score">+${rec.scoreImprovement}</div>
                ${!isCompleted ? '<button class="item-toggle"><i class="fas fa-chevron-down"></i></button>' : ''}
            </div>
            ${!isCompleted ? `
                <div class="item-content">
                    <p>${rec.description}</p>
                    <div class="item-actions">
                        <button class="btn btn-sm btn-primary mark-complete-btn" data-recommendation="${rec.id}">Complete</button>
                        <button class="btn btn-sm btn-outline">Guide</button>
                    </div>
                </div>
            ` : ''}
        `;

        return div;
    }

    createActionsList(actions) {
        return `
            <div class="recommendation-steps">
                <h4>How to fix:</h4>
                <ol>
                    ${actions.map(action => `<li>${action}</li>`).join('')}
                </ol>
            </div>
        `;
    }

    createAffectedContent(rec) {
        return `
            <div class="affected-content">
                <h4>Found in:</h4>
                <div class="content-item">
                    <i class="fas fa-quote-left"></i>
                    <div>
                        <div>Content with ${rec.type} detected</div>
                        <div class="content-location">${rec.affectedInstances} instances found</div>
                    </div>
                </div>
            </div>
        `;
    }

    getIconForType(type) {
        const icons = {
            email: 'fa-envelope',
            phone: 'fa-phone',
            address: 'fa-map-marker-alt',
            location: 'fa-map-marker-alt',
            privacy: 'fa-user-lock',
            security: 'fa-shield-alt',
            general: 'fa-cog'
        };
        return icons[type] || 'fa-exclamation-triangle';
    }

    formatCategory(category) {
        return category.split('-').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    }

    applyFilters() {
        const impactFilter = document.getElementById('impactFilter')?.value || 'all';
        const statusFilter = document.getElementById('statusFilter')?.value || 'all';
        const categoryFilter = document.getElementById('categoryFilter')?.value || 'all';

        this.filteredRecommendations = this.recommendations.filter(rec => {
            const matchesImpact = impactFilter === 'all' || rec.impact === impactFilter;
            const isCompleted = this.completedRecommendations.has(rec.id);
            const matchesStatus = statusFilter === 'all' || 
                                (statusFilter === 'completed' && isCompleted) ||
                                (statusFilter === 'pending' && !isCompleted);
            const matchesCategory = categoryFilter === 'all' || rec.category === categoryFilter;

            return matchesImpact && matchesStatus && matchesCategory;
        });

        this.displayRecommendations();
    }

    toggleRecommendationDetails(toggle) {
        const item = toggle.closest('.recommendation-item');
        const content = item.querySelector('.item-content');
        const icon = toggle.querySelector('i');

        if (content.style.maxHeight && content.style.maxHeight !== '0px') {
            content.style.maxHeight = '0px';
            icon.style.transform = 'rotate(0deg)';
        } else {
            content.style.maxHeight = content.scrollHeight + 'px';
            icon.style.transform = 'rotate(180deg)';
        }
    }

    markAsComplete(recommendationId) {
        this.completedRecommendations.add(recommendationId);
        this.saveCompletedRecommendations();
        
        // Update UI
        const recElement = document.querySelector(`[data-id="${recommendationId}"]`);
        if (recElement) {
            recElement.classList.add('completed');
            
            // Update icon
            const icon = recElement.querySelector('.item-icon i, .recommendation-icon i');
            if (icon) {
                icon.className = 'fas fa-check-circle';
            }
            
            // Add completed badge
            const meta = recElement.querySelector('.item-meta, .recommendation-meta');
            if (meta && !meta.querySelector('.status-badge')) {
                const badge = document.createElement('span');
                badge.className = 'status-badge completed';
                badge.textContent = 'Completed';
                meta.appendChild(badge);
            }
        }
        
        // Show success message
        const rec = this.recommendations.find(r => r.id === recommendationId);
        if (rec) {
            showToast(`Great! "${rec.title}" marked as complete. +${rec.scoreImprovement} privacy points!`, 'success');
        }
        
        // Update stats
        this.updateStats();
        
        // Track completion
        if (window.PrivacyAnalyzer && window.PrivacyAnalyzer.utils) {
            window.PrivacyAnalyzer.utils.trackEvent('recommendation_completed', {
                recommendation_id: recommendationId,
                recommendation_type: rec?.type || 'unknown'
            });
        }
    }

    async implementAllRecommendations() {
        const pendingRecs = this.recommendations.filter(rec => 
            !this.completedRecommendations.has(rec.id)
        );

        if (pendingRecs.length === 0) {
            showToast('All recommendations are already completed!', 'info');
            return;
        }

        const confirmed = confirm(`This will mark all ${pendingRecs.length} pending recommendations as complete. Continue?`);
        if (!confirmed) return;

        try {
            showLoading('Implementing recommendations...');
            
            // Simulate implementation time
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Mark all as complete
            pendingRecs.forEach(rec => {
                this.completedRecommendations.add(rec.id);
            });
            
            this.saveCompletedRecommendations();
            
            // Calculate total score improvement
            const totalImprovement = pendingRecs.reduce((sum, rec) => sum + rec.scoreImprovement, 0);
            
            showToast(`Excellent! All recommendations implemented. +${totalImprovement} privacy points!`, 'success');
            
            // Refresh display
            this.displayRecommendations();
            this.updateStats();
            
        } catch (error) {
            console.error('Error implementing recommendations:', error);
            showToast('Failed to implement all recommendations', 'error');
        } finally {
            hideLoading();
        }
    }

    saveCompletedRecommendations() {
        try {
            localStorage.setItem('completedRecommendations', JSON.stringify([...this.completedRecommendations]));
        } catch (error) {
            console.error('Error saving completed recommendations:', error);
        }
    }

    updateStats() {
        const totalRecs = this.recommendations.length;
        const completedCount = this.completedRecommendations.size;
        const potentialImprovement = this.recommendations
            .filter(rec => !this.completedRecommendations.has(rec.id))
            .reduce((sum, rec) => sum + rec.scoreImprovement, 0);

        // Update header stats
        const totalRecommendations = document.getElementById('totalRecommendations');
        const potentialImprovementEl = document.getElementById('potentialImprovement');
        const completedActions = document.getElementById('completedActions');

        if (totalRecommendations) {
            totalRecommendations.textContent = totalRecs;
        }

        if (potentialImprovementEl) {
            potentialImprovementEl.textContent = `+${potentialImprovement}`;
        }

        if (completedActions) {
            completedActions.textContent = completedCount;
        }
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

// Initialize recommendations manager when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.recommendationsManager = new RecommendationsManager();
    
    // Initialize FAQ toggles
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.closest('.faq-item');
            const isActive = faqItem.classList.contains('active');
            
            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });
});

// Export for global access
window.RecommendationsManager = RecommendationsManager;
