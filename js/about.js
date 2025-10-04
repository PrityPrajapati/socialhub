// ===== ABOUT PAGE JAVASCRIPT =====

class AboutManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeAnimations();
        this.setupContactForm();
        this.initializeFAQ();
    }

    setupEventListeners() {
        // Contact form submission
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                this.handleContactFormSubmission(e);
            });
        }

        // FAQ toggles
        document.querySelectorAll('.faq-question').forEach(question => {
            question.addEventListener('click', () => {
                this.toggleFAQ(question);
            });
        });

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Newsletter subscription
        const newsletterForm = document.getElementById('newsletterForm');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                this.handleNewsletterSubmission(e);
            });
        }
    }

    initializeAnimations() {
        // Animate data points around the shield
        const dataPoints = document.querySelectorAll('.data-point');
        dataPoints.forEach((point, index) => {
            point.style.setProperty('--delay', `${index * 0.5}s`);
        });

        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        document.querySelectorAll('.feature-item, .tip-card, .contact-method').forEach(el => {
            observer.observe(el);
        });
    }

    setupContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        // Add real-time validation
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });

            input.addEventListener('input', () => {
                this.clearFieldError(input);
            });
        });
    }

    async handleContactFormSubmission(e) {
        e.preventDefault();
        
        const form = e.target;
        const formData = new FormData(form);
        
        // Validate form
        if (!this.validateContactForm(form)) {
            return;
        }

        try {
            showLoading('Sending message...');
            
            // Simulate form submission
            await this.submitContactForm(formData);
            
            showToast('Thank you! Your message has been sent successfully.', 'success');
            form.reset();
            
            // Track form submission
            if (window.PrivacyAnalyzer && window.PrivacyAnalyzer.utils) {
                window.PrivacyAnalyzer.utils.trackEvent('contact_form_submitted', {
                    subject: formData.get('subject')
                });
            }
            
        } catch (error) {
            console.error('Contact form error:', error);
            showToast('Sorry, there was an error sending your message. Please try again.', 'error');
        } finally {
            hideLoading();
        }
    }

    async submitContactForm(formData) {
        // In a real application, this would send to your backend
        // For demo purposes, we'll simulate the API call
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate success/failure
                if (Math.random() > 0.1) { // 90% success rate
                    resolve();
                } else {
                    reject(new Error('Simulated network error'));
                }
            }, 2000);
        });
    }

    validateContactForm(form) {
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Clear existing errors
        this.clearFieldError(field);

        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        }

        // Email validation
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }

        // Message length validation
        if (field.name === 'message' && value && value.length < 10) {
            isValid = false;
            errorMessage = 'Message must be at least 10 characters long';
        }

        if (!isValid) {
            this.showFieldError(field, errorMessage);
        }

        return isValid;
    }

    showFieldError(field, message) {
        field.classList.add('error');
        
        // Remove existing error message
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }

        // Add new error message
        const errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        errorElement.textContent = message;
        errorElement.style.color = 'var(--error)';
        errorElement.style.fontSize = 'var(--font-size-sm)';
        errorElement.style.marginTop = 'var(--space-1)';
        
        field.parentNode.appendChild(errorElement);
    }

    clearFieldError(field) {
        field.classList.remove('error');
        const errorElement = field.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    initializeFAQ() {
        // Set up FAQ functionality
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');
            
            if (question && answer) {
                // Set initial state
                answer.style.maxHeight = '0px';
                
                question.addEventListener('click', () => {
                    this.toggleFAQ(question);
                });
            }
        });
    }

    toggleFAQ(questionElement) {
        const faqItem = questionElement.closest('.faq-item');
        const answer = faqItem.querySelector('.faq-answer');
        const icon = questionElement.querySelector('i');
        
        const isActive = faqItem.classList.contains('active');
        
        // Close all other FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            if (item !== faqItem) {
                item.classList.remove('active');
                const otherAnswer = item.querySelector('.faq-answer');
                const otherIcon = item.querySelector('.faq-question i');
                if (otherAnswer) otherAnswer.style.maxHeight = '0px';
                if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
            }
        });
        
        // Toggle current FAQ item
        if (isActive) {
            faqItem.classList.remove('active');
            answer.style.maxHeight = '0px';
            icon.style.transform = 'rotate(0deg)';
        } else {
            faqItem.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + 'px';
            icon.style.transform = 'rotate(180deg)';
        }

        // Track FAQ interaction
        if (window.PrivacyAnalyzer && window.PrivacyAnalyzer.utils) {
            window.PrivacyAnalyzer.utils.trackEvent('faq_toggled', {
                question: questionElement.textContent.trim(),
                action: isActive ? 'close' : 'open'
            });
        }
    }

    async handleNewsletterSubmission(e) {
        e.preventDefault();
        
        const form = e.target;
        const email = form.querySelector('input[type="email"]').value.trim();
        
        if (!email) {
            showToast('Please enter your email address', 'warning');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showToast('Please enter a valid email address', 'error');
            return;
        }

        try {
            showLoading('Subscribing...');
            
            // Simulate newsletter subscription
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            showToast('Thank you for subscribing to our newsletter!', 'success');
            form.reset();
            
            // Track newsletter subscription
            if (window.PrivacyAnalyzer && window.PrivacyAnalyzer.utils) {
                window.PrivacyAnalyzer.utils.trackEvent('newsletter_subscribed', {
                    email: email
                });
            }
            
        } catch (error) {
            console.error('Newsletter subscription error:', error);
            showToast('Failed to subscribe. Please try again.', 'error');
        } finally {
            hideLoading();
        }
    }

    // Utility method to get contact form data
    getContactFormData() {
        const form = document.getElementById('contactForm');
        if (!form) return null;

        const formData = new FormData(form);
        return {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };
    }

    // Method to populate contact form (useful for testing)
    populateContactForm(data) {
        const form = document.getElementById('contactForm');
        if (!form) return;

        Object.keys(data).forEach(key => {
            const field = form.querySelector(`[name="${key}"]`);
            if (field) {
                field.value = data[key];
            }
        });
    }
}

// Initialize about manager when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.aboutManager = new AboutManager();
    
    // Add scroll-triggered animations
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.feature-item, .tip-card, .contact-method');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('animate-in');
            }
        });
    };

    // Initial check
    animateOnScroll();
    
    // Check on scroll
    window.addEventListener('scroll', animateOnScroll);
});

// Export for global access
window.AboutManager = AboutManager;
