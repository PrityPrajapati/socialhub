// ===== ANALYZER PAGE JAVASCRIPT =====

class AnalyzerManager {
    constructor() {
        this.currentStep = 1;
        this.analysisResults = null;
        this.uploadedFiles = [];
        this.sampleData = {
            'social-post': `Just had an amazing dinner at Tony's Restaurant on 123 Main Street! 🍕 
            
If anyone wants to join me next time, call me at (555) 123-4567 or email john.doe@email.com. 

Born on March 15, 1990, and I've been living in this neighborhood for 5 years. My credit card ending in 4532 got declined though 😅

#foodie #localrestaurant #birthday`,

            'profile-bio': `Hi! I'm Sarah Johnson, a 28-year-old marketing professional living in downtown Seattle. 
            
📧 Contact: sarah.johnson@gmail.com
📱 Phone: (206) 555-0123
🏠 Address: 456 Pine Street, Apt 12B, Seattle, WA 98101
🎂 Birthday: July 22, 1995
💳 Venmo: @sarah-johnson-1995

I love hiking, photography, and trying new restaurants. Currently working at TechCorp making $75,000/year. 
My SSN is 123-45-6789 for verification purposes.

Follow me on all social platforms! Always posting my location and daily activities.`,

            'mixed-content': `Post 1: "Celebrating my 30th birthday today! Born March 3, 1993. Party at my place - 789 Oak Avenue, call (555) 987-6543 for directions!"

Post 2: "New job alert! Starting at MegaCorp next week. Salary is $85K - finally making good money! My bank account 123456789 is ready 💰"

Post 3: "Doctor appointment tomorrow at Seattle Medical Center. Dealing with anxiety and depression lately. Taking medication prescribed by Dr. Smith."

Comment 1: "My email is user@example.com if you want to connect!"

Comment 2: "I live near the university, address is 321 College Drive. Come visit anytime!"

Bio: "Software engineer, single mom of two kids (ages 8 and 12). Divorced last year. Credit score is 750, looking to buy a house soon."`
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeFileUpload();
        this.updateProgress();
        
        // Check authentication
        if (!window.authManager || !window.authManager.isUserAuthenticated()) {
            window.location.href = 'auth.html';
            return;
        }
        
        // Update user info
        this.updateUserInfo();
    }

    setupEventListeners() {
        // Tab switching
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchTab(e.target.getAttribute('data-tab'));
            });
        });

        // Text input character count
        const contentInput = document.getElementById('contentInput');
        if (contentInput) {
            contentInput.addEventListener('input', (e) => {
                this.updateCharCount(e.target.value.length);
            });
        }

        // Profile URL fetch
        const fetchProfileBtn = document.getElementById('fetchProfileBtn');
        if (fetchProfileBtn) {
            fetchProfileBtn.addEventListener('click', () => {
                this.fetchProfileData();
            });
        }

        // Analysis button
        const analyzeBtn = document.getElementById('analyzeBtn');
        if (analyzeBtn) {
            analyzeBtn.addEventListener('click', () => {
                this.startAnalysis();
            });
        }

        // Clear button
        const clearBtn = document.getElementById('clearBtn');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                this.clearAllInputs();
            });
        }

        // Sample data buttons
        document.querySelectorAll('.sample-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const sampleType = e.target.closest('.sample-card').getAttribute('data-sample');
                this.loadSampleData(sampleType);
            });
        });

        // File browse button
        const browseBtn = document.getElementById('browseBtn');
        if (browseBtn) {
            browseBtn.addEventListener('click', () => {
                document.getElementById('fileInput').click();
            });
        }
    }

    initializeFileUpload() {
        const uploadZone = document.getElementById('uploadZone');
        const fileInput = document.getElementById('fileInput');

        if (!uploadZone || !fileInput) return;

        // Drag and drop events
        uploadZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadZone.classList.add('drag-over');
        });

        uploadZone.addEventListener('dragleave', (e) => {
            e.preventDefault();
            uploadZone.classList.remove('drag-over');
        });

        uploadZone.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadZone.classList.remove('drag-over');
            
            const files = Array.from(e.dataTransfer.files);
            this.handleFileUpload(files);
        });

        // File input change
        fileInput.addEventListener('change', (e) => {
            const files = Array.from(e.target.files);
            this.handleFileUpload(files);
        });
    }

    switchTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`${tabName}Tab`).classList.add('active');

        // Track tab switch
        if (window.PrivacyAnalyzer && window.PrivacyAnalyzer.utils) {
            window.PrivacyAnalyzer.utils.trackEvent('analyzer_tab_switch', {
                tab: tabName
            });
        }
    }

    updateCharCount(count) {
        const charCountElement = document.getElementById('charCount');
        if (charCountElement) {
            charCountElement.textContent = count.toLocaleString();
            
            // Update color based on limit
            const maxChars = 10000;
            const percentage = count / maxChars;
            
            if (percentage > 0.9) {
                charCountElement.style.color = 'var(--error)';
            } else if (percentage > 0.7) {
                charCountElement.style.color = 'var(--warning)';
            } else {
                charCountElement.style.color = 'var(--gray-500)';
            }
        }
    }

    async fetchProfileData() {
        const profileUrl = document.getElementById('profileUrl').value.trim();
        
        if (!profileUrl) {
            showToast('Please enter a profile URL', 'warning');
            return;
        }

        try {
            showLoading('Fetching profile data...');
            
            // Simulate API call to fetch profile data
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Mock profile data
            const mockProfileData = `Profile: @username
Bio: Digital marketer living in San Francisco. Contact me at user@email.com or (555) 123-4567
Location: San Francisco, CA
Joined: March 2020
Following: 1,234 | Followers: 5,678

Recent Posts:
- "Just moved to a new apartment at 123 Market Street! Loving the city life 🏙️"
- "Birthday dinner was amazing! Thanks everyone for the wishes. March 15th will always be special ❤️"
- "Working late again... the startup life is tough but worth it. Salary negotiations went well!"`;

            // Switch to text tab and populate
            this.switchTab('text');
            document.getElementById('contentInput').value = mockProfileData;
            this.updateCharCount(mockProfileData.length);
            
            showToast('Profile data fetched successfully!', 'success');
            
        } catch (error) {
            console.error('Error fetching profile:', error);
            showToast('Failed to fetch profile data. Please try again.', 'error');
        } finally {
            hideLoading();
        }
    }

    async handleFileUpload(files) {
        const maxSize = 5 * 1024 * 1024; // 5MB
        const allowedTypes = ['text/plain', 'application/json', 'text/csv'];
        
        for (const file of files) {
            // Validate file size
            if (file.size > maxSize) {
                showToast(`File "${file.name}" is too large. Maximum size is 5MB.`, 'error');
                continue;
            }
            
            // Validate file type
            if (!allowedTypes.includes(file.type) && !file.name.match(/\.(txt|json|csv)$/i)) {
                showToast(`File "${file.name}" is not supported. Please use TXT, JSON, or CSV files.`, 'error');
                continue;
            }
            
            try {
                const content = await this.readFileContent(file);
                this.addUploadedFile(file, content);
                
            } catch (error) {
                console.error('Error reading file:', error);
                showToast(`Failed to read file "${file.name}"`, 'error');
            }
        }
    }

    readFileContent(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            
            reader.onload = (e) => {
                resolve(e.target.result);
            };
            
            reader.onerror = () => {
                reject(new Error('Failed to read file'));
            };
            
            reader.readAsText(file);
        });
    }

    addUploadedFile(file, content) {
        const fileData = {
            name: file.name,
            size: file.size,
            type: file.type,
            content: content,
            uploadedAt: new Date()
        };
        
        this.uploadedFiles.push(fileData);
        this.renderUploadedFiles();
        
        showToast(`File "${file.name}" uploaded successfully!`, 'success');
    }

    renderUploadedFiles() {
        const container = document.getElementById('uploadedFiles');
        if (!container) return;
        
        container.innerHTML = '';
        
        this.uploadedFiles.forEach((file, index) => {
            const fileElement = document.createElement('div');
            fileElement.className = 'uploaded-file';
            fileElement.innerHTML = `
                <div class="file-info">
                    <div class="file-icon">
                        <i class="fas fa-file-text"></i>
                    </div>
                    <div class="file-details">
                        <div class="file-name">${file.name}</div>
                        <div class="file-meta">
                            ${this.formatFileSize(file.size)} • ${this.formatDate(file.uploadedAt)}
                        </div>
                    </div>
                </div>
                <div class="file-actions">
                    <button class="btn btn-sm btn-outline" onclick="analyzer.previewFile(${index})">
                        <i class="fas fa-eye"></i>
                        Preview
                    </button>
                    <button class="btn btn-sm btn-outline" onclick="analyzer.removeFile(${index})">
                        <i class="fas fa-trash"></i>
                        Remove
                    </button>
                </div>
            `;
            
            container.appendChild(fileElement);
        });
    }

    previewFile(index) {
        const file = this.uploadedFiles[index];
        if (!file) return;
        
        // Create modal or switch to text tab with file content
        this.switchTab('text');
        document.getElementById('contentInput').value = file.content;
        this.updateCharCount(file.content.length);
        
        showToast(`Loaded content from "${file.name}"`, 'info');
    }

    removeFile(index) {
        if (index >= 0 && index < this.uploadedFiles.length) {
            const fileName = this.uploadedFiles[index].name;
            this.uploadedFiles.splice(index, 1);
            this.renderUploadedFiles();
            showToast(`Removed "${fileName}"`, 'info');
        }
    }

    loadSampleData(sampleType) {
        const sampleContent = this.sampleData[sampleType];
        if (!sampleContent) return;
        
        this.switchTab('text');
        document.getElementById('contentInput').value = sampleContent;
        this.updateCharCount(sampleContent.length);
        
        showToast('Sample data loaded!', 'success');
        
        // Track sample usage
        if (window.PrivacyAnalyzer && window.PrivacyAnalyzer.utils) {
            window.PrivacyAnalyzer.utils.trackEvent('sample_data_loaded', {
                sample_type: sampleType
            });
        }
    }

    async startAnalysis() {
        const content = this.getAnalysisContent();
        
        if (!content || content.trim().length < 10) {
            showToast('Please provide content to analyze (minimum 10 characters)', 'warning');
            return;
        }
        
        try {
            // Validate content
            window.privacyEngine.validateContent(content);
            
            // Get analysis options
            const options = this.getAnalysisOptions();
            
            // Update UI to show analysis in progress
            this.showAnalysisInProgress();
            
            // Perform analysis
            this.analysisResults = await window.privacyEngine.analyzeContent(content, options);
            
            // Save analysis to history
            this.saveAnalysisToHistory(this.analysisResults);
            
            // Redirect to results page
            this.redirectToResults();
            
        } catch (error) {
            console.error('Analysis error:', error);
            showToast(error.message || 'Analysis failed. Please try again.', 'error');
            this.hideAnalysisInProgress();
        }
    }

    getAnalysisContent() {
        const activeTab = document.querySelector('.tab-content.active');
        
        if (activeTab.id === 'textTab') {
            return document.getElementById('contentInput').value.trim();
        } else if (activeTab.id === 'fileTab') {
            // Combine all uploaded file contents
            return this.uploadedFiles.map(file => file.content).join('\n\n');
        } else if (activeTab.id === 'urlTab') {
            // For URL tab, we would have fetched content already
            return document.getElementById('contentInput').value.trim();
        }
        
        return '';
    }

    getAnalysisOptions() {
        return {
            detectEmails: document.getElementById('detectEmails').checked,
            detectPhones: document.getElementById('detectPhones').checked,
            detectAddresses: document.getElementById('detectAddresses').checked,
            detectDates: document.getElementById('detectDates').checked,
            detectSSN: document.getElementById('detectSSN').checked,
            detectFinancial: document.getElementById('detectFinancial').checked
        };
    }

    showAnalysisInProgress() {
        // Update progress steps
        this.currentStep = 2;
        this.updateProgress();
        
        // Show analysis section
        document.getElementById('inputSection').classList.add('hidden');
        document.getElementById('analysisSection').classList.remove('hidden');
        
        // Start progress animation
        this.animateProgress();
    }

    hideAnalysisInProgress() {
        document.getElementById('inputSection').classList.remove('hidden');
        document.getElementById('analysisSection').classList.add('hidden');
        this.currentStep = 1;
        this.updateProgress();
    }

    animateProgress() {
        const progressFill = document.getElementById('progressFill');
        const progressPercentage = document.getElementById('progressPercentage');
        const analysisStatus = document.getElementById('analysisStatus');
        
        const steps = [
            { progress: 20, status: 'Preprocessing content...' },
            { progress: 40, status: 'Detecting sensitive patterns...' },
            { progress: 60, status: 'Analyzing contextual information...' },
            { progress: 80, status: 'Calculating privacy score...' },
            { progress: 95, status: 'Generating recommendations...' },
            { progress: 100, status: 'Analysis complete!' }
        ];
        
        let currentStepIndex = 0;
        
        const updateStep = () => {
            if (currentStepIndex >= steps.length) return;
            
            const step = steps[currentStepIndex];
            
            progressFill.style.width = step.progress + '%';
            progressPercentage.textContent = step.progress + '%';
            analysisStatus.textContent = step.status;
            
            currentStepIndex++;
            
            if (currentStepIndex < steps.length) {
                setTimeout(updateStep, 500);
            }
        };
        
        updateStep();
    }

    updateProgress() {
        document.querySelectorAll('.step').forEach((step, index) => {
            const stepNumber = index + 1;
            if (stepNumber <= this.currentStep) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });
    }

    saveAnalysisToHistory(results) {
        try {
            const history = JSON.parse(localStorage.getItem('analysisHistory') || '[]');
            
            const analysisRecord = {
                id: 'analysis_' + Date.now(),
                timestamp: results.timestamp,
                privacyScore: results.privacyScore,
                totalRisks: results.totalRisks,
                riskDistribution: results.riskDistribution,
                contentLength: results.content.length,
                processingTime: results.processingTime
            };
            
            history.unshift(analysisRecord);
            
            // Keep only last 50 analyses
            if (history.length > 50) {
                history.splice(50);
            }
            
            localStorage.setItem('analysisHistory', JSON.stringify(history));
            localStorage.setItem('currentAnalysis', JSON.stringify(results));
            
        } catch (error) {
            console.error('Error saving analysis to history:', error);
        }
    }

    redirectToResults() {
        // Track analysis completion
        if (window.PrivacyAnalyzer && window.PrivacyAnalyzer.utils) {
            window.PrivacyAnalyzer.utils.trackEvent('analysis_completed', {
                privacy_score: this.analysisResults.privacyScore,
                total_risks: this.analysisResults.totalRisks,
                processing_time: this.analysisResults.processingTime
            });
        }
        
        // Redirect to results page
        window.location.href = 'results.html';
    }

    clearAllInputs() {
        // Clear text input
        document.getElementById('contentInput').value = '';
        this.updateCharCount(0);
        
        // Clear URL input
        document.getElementById('profileUrl').value = '';
        
        // Clear uploaded files
        this.uploadedFiles = [];
        this.renderUploadedFiles();
        
        // Reset file input
        document.getElementById('fileInput').value = '';
        
        showToast('All inputs cleared', 'info');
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

    // Utility functions
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    formatDate(date) {
        return new Intl.DateTimeFormat('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }).format(new Date(date));
    }
}

// Initialize analyzer when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.analyzer = new AnalyzerManager();
});

// Export for global access
window.AnalyzerManager = AnalyzerManager;
