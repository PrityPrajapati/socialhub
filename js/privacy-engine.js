// ===== PRIVACY ANALYSIS ENGINE =====

class PrivacyAnalysisEngine {
    constructor() {
        this.patterns = {
            email: {
                regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g,
                weight: 15,
                severity: 'high',
                description: 'Email addresses can be used for spam and phishing attacks'
            },
            phone: {
                regex: /(\+?1[-.\s]?)?\(?([0-9]{3})\)?[-.\s]?([0-9]{3})[-.\s]?([0-9]{4})\b/g,
                weight: 20,
                severity: 'high',
                description: 'Phone numbers can lead to unwanted calls and SMS spam'
            },
            ssn: {
                regex: /\b(?!000|666|9\d{2})\d{3}[-.]?(?!00)\d{2}[-.]?(?!0000)\d{4}\b/g,
                weight: 30,
                severity: 'critical',
                description: 'Social Security Numbers are highly sensitive and should never be shared'
            },
            creditCard: {
                regex: /\b(?:4[0-9]{12}(?:[0-9]{3})?|5[1-5][0-9]{14}|3[47][0-9]{13}|3[0-9]{13}|6(?:011|5[0-9]{2})[0-9]{12})\b/g,
                weight: 30,
                severity: 'critical',
                description: 'Credit card numbers should never be shared publicly'
            },
            address: {
                regex: /\b\d+\s+[A-Za-z0-9\s,.-]+(?:Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Lane|Ln|Drive|Dr|Court|Ct|Place|Pl)\b/gi,
                weight: 25,
                severity: 'high',
                description: 'Home addresses can reveal your location and compromise safety'
            },
            dateOfBirth: {
                regex: /\b(?:0?[1-9]|1[0-2])[-\/](?:0?[1-9]|[12][0-9]|3[01])[-\/](?:19|20)\d{2}\b|\b(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+(?:[1-9]|[12][0-9]|3[01]),?\s+(?:19|20)\d{2}\b/gi,
                weight: 20,
                severity: 'medium',
                description: 'Birth dates can be used for identity verification and social engineering'
            },
            ipAddress: {
                regex: /\b(?:[0-9]{1,3}\.){3}[0-9]{1,3}\b/g,
                weight: 10,
                severity: 'medium',
                description: 'IP addresses can reveal your approximate location'
            },
            coordinates: {
                regex: /\b-?\d{1,3}\.\d{6,},\s*-?\d{1,3}\.\d{6,}\b/g,
                weight: 15,
                severity: 'medium',
                description: 'GPS coordinates reveal exact location information'
            },
            bankAccount: {
                regex: /\b(?:account|acct)[\s#:]*\d{8,17}\b/gi,
                weight: 30,
                severity: 'critical',
                description: 'Bank account numbers should never be shared publicly'
            },
            driverLicense: {
                regex: /\b(?:DL|license|lic)[\s#:]*[A-Z0-9]{5,20}\b/gi,
                weight: 25,
                severity: 'high',
                description: 'Driver license numbers are sensitive identification information'
            }
        };

        this.contextualPatterns = {
            personalInfo: {
                keywords: ['birthday', 'born', 'age', 'years old', 'family', 'mother', 'father', 'children', 'kids', 'married', 'spouse'],
                weight: 10,
                severity: 'low',
                description: 'Personal information can be used to build a profile about you'
            },
            location: {
                keywords: ['home', 'house', 'apartment', 'work', 'office', 'school', 'university', 'gym', 'hospital', 'church'],
                weight: 15,
                severity: 'medium',
                description: 'Location information can reveal your daily patterns'
            },
            financial: {
                keywords: ['salary', 'income', 'money', 'rich', 'poor', 'expensive', 'cost', 'price', 'bank', 'loan', 'debt'],
                weight: 20,
                severity: 'medium',
                description: 'Financial information can make you a target for scams'
            },
            health: {
                keywords: ['sick', 'illness', 'disease', 'medication', 'doctor', 'hospital', 'surgery', 'therapy', 'mental health'],
                weight: 25,
                severity: 'high',
                description: 'Health information is highly sensitive and protected by privacy laws'
            }
        };

        this.riskThresholds = {
            low: 0,
            medium: 30,
            high: 60,
            critical: 80
        };
    }

    // Main analysis function
    async analyzeContent(content, options = {}) {
        const startTime = performance.now();
        
        try {
            const results = {
                content: content,
                timestamp: new Date().toISOString(),
                processingTime: 0,
                privacyScore: 0,
                totalRisks: 0,
                riskDistribution: { critical: 0, high: 0, medium: 0, low: 0 },
                detectedRisks: [],
                recommendations: [],
                highlightedContent: content
            };

            // Analyze patterns
            await this.detectPatterns(content, results, options);
            
            // Analyze contextual information
            await this.analyzeContext(content, results);
            
            // Calculate privacy score
            this.calculatePrivacyScore(results);
            
            // Generate recommendations
            this.generateRecommendations(results);
            
            // Highlight detected risks in content
            this.highlightRisks(results);
            
            results.processingTime = Math.round(performance.now() - startTime);
            
            return results;
        } catch (error) {
            console.error('Analysis error:', error);
            throw new Error('Failed to analyze content');
        }
    }

    // Detect pattern-based risks
    async detectPatterns(content, results, options) {
        for (const [type, pattern] of Object.entries(this.patterns)) {
            // Skip if option is disabled
            if (options[`detect${type.charAt(0).toUpperCase() + type.slice(1)}`] === false) {
                continue;
            }

            const matches = content.match(pattern.regex);
            if (matches) {
                const risk = {
                    type: type,
                    severity: pattern.severity,
                    weight: pattern.weight,
                    count: matches.length,
                    matches: [...new Set(matches)], // Remove duplicates
                    description: pattern.description,
                    instances: this.findInstances(content, pattern.regex, type)
                };

                results.detectedRisks.push(risk);
                results.riskDistribution[pattern.severity] += matches.length;
                results.totalRisks += matches.length;
            }
        }
    }

    // Analyze contextual information
    async analyzeContext(content, results) {
        const lowerContent = content.toLowerCase();
        
        for (const [category, context] of Object.entries(this.contextualPatterns)) {
            const foundKeywords = context.keywords.filter(keyword => 
                lowerContent.includes(keyword.toLowerCase())
            );

            if (foundKeywords.length > 0) {
                const risk = {
                    type: category,
                    severity: context.severity,
                    weight: Math.min(context.weight * foundKeywords.length, context.weight * 3), // Cap at 3x weight
                    count: foundKeywords.length,
                    matches: foundKeywords,
                    description: context.description,
                    instances: this.findKeywordInstances(content, foundKeywords)
                };

                results.detectedRisks.push(risk);
                results.riskDistribution[context.severity] += 1;
                results.totalRisks += 1;
            }
        }
    }

    // Find specific instances of pattern matches
    findInstances(content, regex, type) {
        const instances = [];
        const sentences = content.split(/[.!?]+/);
        
        sentences.forEach((sentence, index) => {
            const matches = sentence.match(regex);
            if (matches) {
                matches.forEach(match => {
                    instances.push({
                        text: sentence.trim(),
                        match: match,
                        location: `Sentence ${index + 1}`,
                        context: this.getContext(content, match)
                    });
                });
            }
        });

        return instances;
    }

    // Find keyword instances
    findKeywordInstances(content, keywords) {
        const instances = [];
        const sentences = content.split(/[.!?]+/);
        
        sentences.forEach((sentence, index) => {
            keywords.forEach(keyword => {
                if (sentence.toLowerCase().includes(keyword.toLowerCase())) {
                    instances.push({
                        text: sentence.trim(),
                        match: keyword,
                        location: `Sentence ${index + 1}`,
                        context: sentence.trim()
                    });
                }
            });
        });

        return instances;
    }

    // Get context around a match
    getContext(content, match) {
        const index = content.indexOf(match);
        const start = Math.max(0, index - 50);
        const end = Math.min(content.length, index + match.length + 50);
        return content.substring(start, end);
    }

    // Calculate overall privacy score
    calculatePrivacyScore(results) {
        let totalRiskWeight = 0;
        
        results.detectedRisks.forEach(risk => {
            totalRiskWeight += risk.weight * risk.count;
        });

        // Normalize score to 0-100 scale (100 being best privacy)
        const maxPossibleRisk = 500; // Arbitrary max for normalization
        const riskPercentage = Math.min(totalRiskWeight / maxPossibleRisk, 1);
        results.privacyScore = Math.max(0, Math.round(100 - (riskPercentage * 100)));
        
        // Adjust score based on content length
        const contentLength = results.content.length;
        if (contentLength < 100) {
            results.privacyScore = Math.min(100, results.privacyScore + 10);
        } else if (contentLength > 1000) {
            results.privacyScore = Math.max(0, results.privacyScore - 5);
        }
    }

    // Generate personalized recommendations
    generateRecommendations(results) {
        const recommendations = [];
        
        results.detectedRisks.forEach(risk => {
            const recommendation = this.getRiskRecommendation(risk);
            if (recommendation) {
                recommendations.push(recommendation);
            }
        });

        // Add general recommendations based on score
        if (results.privacyScore < 50) {
            recommendations.push({
                type: 'general',
                priority: 'high',
                title: 'Review All Shared Information',
                description: 'Your content contains multiple privacy risks. Consider reviewing all information before sharing.',
                impact: 'high',
                difficulty: 'easy',
                estimatedTime: '10 minutes'
            });
        }

        // Sort by priority and impact
        recommendations.sort((a, b) => {
            const priorityOrder = { high: 3, medium: 2, low: 1 };
            return priorityOrder[b.priority] - priorityOrder[a.priority];
        });

        results.recommendations = recommendations.slice(0, 10); // Limit to top 10
    }

    // Get specific recommendation for a risk type
    getRiskRecommendation(risk) {
        const recommendations = {
            email: {
                title: 'Remove or Protect Email Address',
                description: 'Consider removing your email from public posts or using a contact form instead.',
                actions: ['Remove email from bio', 'Use contact form', 'Create separate public email'],
                impact: 'high',
                difficulty: 'easy',
                estimatedTime: '2 minutes'
            },
            phone: {
                title: 'Remove Phone Number',
                description: 'Phone numbers should not be shared publicly to avoid spam calls.',
                actions: ['Remove phone number', 'Use messaging instead', 'Create business line'],
                impact: 'high',
                difficulty: 'easy',
                estimatedTime: '1 minute'
            },
            address: {
                title: 'Remove Address Information',
                description: 'Home addresses compromise your safety and should be kept private.',
                actions: ['Remove specific address', 'Use general location', 'Meet in public places'],
                impact: 'critical',
                difficulty: 'easy',
                estimatedTime: '1 minute'
            },
            ssn: {
                title: 'URGENT: Remove Social Security Number',
                description: 'SSNs should NEVER be shared publicly. Remove immediately.',
                actions: ['Delete post immediately', 'Report identity theft risk', 'Monitor credit'],
                impact: 'critical',
                difficulty: 'easy',
                estimatedTime: 'Immediate'
            },
            creditCard: {
                title: 'URGENT: Remove Credit Card Information',
                description: 'Credit card numbers should never be shared. Remove and monitor account.',
                actions: ['Delete immediately', 'Contact bank', 'Monitor transactions'],
                impact: 'critical',
                difficulty: 'easy',
                estimatedTime: 'Immediate'
            },
            location: {
                title: 'Limit Location Sharing',
                description: 'Sharing location information can reveal your daily patterns.',
                actions: ['Disable location tags', 'Use general locations', 'Share after leaving'],
                impact: 'medium',
                difficulty: 'easy',
                estimatedTime: '5 minutes'
            },
            personalInfo: {
                title: 'Reduce Personal Information Sharing',
                description: 'Limit sharing personal details that could be used to profile you.',
                actions: ['Review privacy settings', 'Limit personal details', 'Use privacy controls'],
                impact: 'low',
                difficulty: 'medium',
                estimatedTime: '10 minutes'
            }
        };

        const template = recommendations[risk.type];
        if (!template) return null;

        return {
            type: risk.type,
            priority: risk.severity === 'critical' ? 'high' : risk.severity,
            title: template.title,
            description: template.description,
            actions: template.actions,
            impact: template.impact,
            difficulty: template.difficulty,
            estimatedTime: template.estimatedTime,
            affectedInstances: risk.count
        };
    }

    // Highlight risks in content
    highlightRisks(results) {
        let highlightedContent = results.content;
        
        // Sort risks by position to avoid offset issues
        const allMatches = [];
        
        results.detectedRisks.forEach(risk => {
            if (risk.matches && Array.isArray(risk.matches)) {
                risk.matches.forEach(match => {
                    const regex = new RegExp(this.escapeRegex(match), 'gi');
                    let matchResult;
                    while ((matchResult = regex.exec(results.content)) !== null) {
                        allMatches.push({
                            start: matchResult.index,
                            end: matchResult.index + match.length,
                            text: match,
                            severity: risk.severity,
                            type: risk.type
                        });
                    }
                });
            }
        });

        // Sort by position (descending to avoid offset issues)
        allMatches.sort((a, b) => b.start - a.start);

        // Apply highlights
        allMatches.forEach(match => {
            const before = highlightedContent.substring(0, match.start);
            const highlighted = `<span class="highlight ${match.severity}" data-risk="${match.type}" title="${match.type}: ${match.text}">${match.text}</span>`;
            const after = highlightedContent.substring(match.end);
            highlightedContent = before + highlighted + after;
        });

        results.highlightedContent = highlightedContent;
    }

    // Escape regex special characters
    escapeRegex(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    // Get risk level from score
    getRiskLevel(score) {
        if (score >= 80) return 'low';
        if (score >= 60) return 'medium';
        if (score >= 40) return 'high';
        return 'critical';
    }

    // Validate content before analysis
    validateContent(content) {
        if (!content || typeof content !== 'string') {
            throw new Error('Content must be a non-empty string');
        }
        
        if (content.length > 50000) {
            throw new Error('Content is too long (max 50,000 characters)');
        }
        
        if (content.length < 10) {
            throw new Error('Content is too short for meaningful analysis');
        }
        
        return true;
    }
}

// Export the engine
window.PrivacyAnalysisEngine = PrivacyAnalysisEngine;

// Create global instance
window.privacyEngine = new PrivacyAnalysisEngine();
