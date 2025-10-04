// ===== AUTHENTICATION JAVASCRIPT =====

// Import Firebase functions (these would normally be imported from Firebase SDK)
// For demo purposes, we'll create mock functions

class AuthManager {
    constructor() {
        this.currentUser = null;
        this.isAuthenticated = false;
        this.initializeAuth();
    }

    async initializeAuth() {
        // Check if user is already logged in
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            try {
                this.currentUser = JSON.parse(savedUser);
                this.isAuthenticated = true;
                window.PrivacyAnalyzer.currentUser = this.currentUser;
                window.PrivacyAnalyzer.isAuthenticated = true;
            } catch (error) {
                console.error('Error parsing saved user:', error);
                localStorage.removeItem('currentUser');
            }
        }
    }

    // Email/Password Sign In
    async signInWithEmail(email, password) {
        try {
            showLoading('Signing in...');
            
            // Simulate API call
            await this.simulateApiCall(1500);
            
            // Mock authentication - in real app, this would call Firebase Auth
            if (email && password.length >= 6) {
                const user = {
                    uid: 'user_' + Date.now(),
                    email: email,
                    displayName: email.split('@')[0],
                    photoURL: `https://ui-avatars.com/api/?name=${encodeURIComponent(email.split('@')[0])}&background=30baf6&color=fff`,
                    createdAt: new Date().toISOString(),
                    lastLoginAt: new Date().toISOString()
                };
                
                this.setCurrentUser(user);
                showToast('Successfully signed in!', 'success');
                
                // Redirect to dashboard
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
                
                return { success: true, user };
            } else {
                throw new Error('Invalid email or password');
            }
        } catch (error) {
            console.error('Sign in error:', error);
            showToast(error.message || 'Failed to sign in', 'error');
            return { success: false, error: error.message };
        } finally {
            hideLoading();
        }
    }

    // Email/Password Sign Up
    async signUpWithEmail(email, password, displayName) {
        try {
            showLoading('Creating account...');
            
            // Simulate API call
            await this.simulateApiCall(2000);
            
            // Mock user creation
            if (email && password.length >= 8 && displayName) {
                const user = {
                    uid: 'user_' + Date.now(),
                    email: email,
                    displayName: displayName,
                    photoURL: `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=30baf6&color=fff`,
                    createdAt: new Date().toISOString(),
                    lastLoginAt: new Date().toISOString(),
                    emailVerified: false
                };
                
                this.setCurrentUser(user);
                showToast('Account created successfully!', 'success');
                
                // Redirect to dashboard
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
                
                return { success: true, user };
            } else {
                throw new Error('Please fill in all required fields');
            }
        } catch (error) {
            console.error('Sign up error:', error);
            showToast(error.message || 'Failed to create account', 'error');
            return { success: false, error: error.message };
        } finally {
            hideLoading();
        }
    }

    // Google Sign In
    async signInWithGoogle() {
        try {
            showLoading('Signing in with Google...');
            
            // Simulate Google OAuth
            await this.simulateApiCall(1500);
            
            const user = {
                uid: 'google_user_' + Date.now(),
                email: 'user@gmail.com',
                displayName: 'Google User',
                photoURL: 'https://ui-avatars.com/api/?name=Google+User&background=4285f4&color=fff',
                provider: 'google',
                createdAt: new Date().toISOString(),
                lastLoginAt: new Date().toISOString(),
                emailVerified: true
            };
            
            this.setCurrentUser(user);
            showToast('Successfully signed in with Google!', 'success');
            
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
            
            return { success: true, user };
        } catch (error) {
            console.error('Google sign in error:', error);
            showToast('Failed to sign in with Google', 'error');
            return { success: false, error: error.message };
        } finally {
            hideLoading();
        }
    }

    // GitHub Sign In
    async signInWithGitHub() {
        try {
            showLoading('Signing in with GitHub...');
            
            // Simulate GitHub OAuth
            await this.simulateApiCall(1500);
            
            const user = {
                uid: 'github_user_' + Date.now(),
                email: 'user@github.com',
                displayName: 'GitHub User',
                photoURL: 'https://ui-avatars.com/api/?name=GitHub+User&background=24292e&color=fff',
                provider: 'github',
                createdAt: new Date().toISOString(),
                lastLoginAt: new Date().toISOString(),
                emailVerified: true
            };
            
            this.setCurrentUser(user);
            showToast('Successfully signed in with GitHub!', 'success');
            
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
            
            return { success: true, user };
        } catch (error) {
            console.error('GitHub sign in error:', error);
            showToast('Failed to sign in with GitHub', 'error');
            return { success: false, error: error.message };
        } finally {
            hideLoading();
        }
    }

    // Password Reset
    async resetPassword(email) {
        try {
            showLoading('Sending reset email...');
            
            // Simulate API call
            await this.simulateApiCall(1000);
            
            if (email) {
                showToast('Password reset email sent! Check your inbox.', 'success');
                return { success: true };
            } else {
                throw new Error('Please enter a valid email address');
            }
        } catch (error) {
            console.error('Password reset error:', error);
            showToast(error.message || 'Failed to send reset email', 'error');
            return { success: false, error: error.message };
        } finally {
            hideLoading();
        }
    }

    // Sign Out
    async signOut() {
        try {
            showLoading('Signing out...');
            
            // Clear user data
            this.currentUser = null;
            this.isAuthenticated = false;
            window.PrivacyAnalyzer.currentUser = null;
            window.PrivacyAnalyzer.isAuthenticated = false;
            
            // Clear localStorage
            localStorage.removeItem('currentUser');
            localStorage.removeItem('analysisHistory');
            
            showToast('Successfully signed out', 'success');
            
            // Redirect to home
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
            
            return { success: true };
        } catch (error) {
            console.error('Sign out error:', error);
            showToast('Failed to sign out', 'error');
            return { success: false, error: error.message };
        } finally {
            hideLoading();
        }
    }

    // Set current user
    setCurrentUser(user) {
        this.currentUser = user;
        this.isAuthenticated = true;
        window.PrivacyAnalyzer.currentUser = user;
        window.PrivacyAnalyzer.isAuthenticated = true;
        
        // Save to localStorage
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        // Track login event
        trackEvent('user_login', {
            method: user.provider || 'email',
            user_id: user.uid
        });
    }

    // Get current user
    getCurrentUser() {
        return this.currentUser;
    }

    // Check if user is authenticated
    isUserAuthenticated() {
        return this.isAuthenticated;
    }

    // Simulate API call delay
    async simulateApiCall(delay = 1000) {
        return new Promise(resolve => setTimeout(resolve, delay));
    }
}

// Initialize auth manager
const authManager = new AuthManager();

// ===== DOM EVENT LISTENERS =====

document.addEventListener('DOMContentLoaded', function() {
    // Form references
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    
    // Button references
    const googleSignInBtns = document.querySelectorAll('#googleSignIn, #googleSignUp');
    const githubSignInBtns = document.querySelectorAll('#githubSignIn, #githubSignUp');
    
    // Login form submission
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value;
            
            if (!validateForm(this)) return;
            
            await authManager.signInWithEmail(email, password);
        });
    }
    
    // Signup form submission
    if (signupForm) {
        signupForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const name = document.getElementById('signupName').value.trim();
            const email = document.getElementById('signupEmail').value.trim();
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            // Validate passwords match
            if (password !== confirmPassword) {
                showToast('Passwords do not match', 'error');
                return;
            }
            
            if (!validateForm(this)) return;
            
            await authManager.signUpWithEmail(email, password, name);
        });
    }
    
    // Forgot password form submission
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const email = document.getElementById('resetEmail').value.trim();
            
            if (!validateForm(this)) return;
            
            const result = await authManager.resetPassword(email);
            if (result.success) {
                showLogin();
            }
        });
    }
    
    // Google sign in buttons
    googleSignInBtns.forEach(btn => {
        btn.addEventListener('click', async function(e) {
            e.preventDefault();
            await authManager.signInWithGoogle();
        });
    });
    
    // GitHub sign in buttons
    githubSignInBtns.forEach(btn => {
        btn.addEventListener('click', async function(e) {
            e.preventDefault();
            await authManager.signInWithGitHub();
        });
    });
    
    // Password visibility toggles
    document.querySelectorAll('.password-toggle').forEach(toggle => {
        toggle.addEventListener('click', function() {
            const input = this.previousElementSibling;
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });
    
    // Password strength checker
    const signupPassword = document.getElementById('signupPassword');
    if (signupPassword) {
        signupPassword.addEventListener('input', function() {
            checkPasswordStrength(this.value);
        });
    }
    
    // Sign out functionality for dashboard pages
    const signOutBtns = document.querySelectorAll('#signOutBtn');
    signOutBtns.forEach(btn => {
        btn.addEventListener('click', async function(e) {
            e.preventDefault();
            await authManager.signOut();
        });
    });
});

// ===== FORM SWITCHING FUNCTIONS =====

function showLogin() {
    document.getElementById('loginForm').classList.remove('hidden');
    document.getElementById('signupForm').classList.add('hidden');
    document.getElementById('forgotPasswordForm').classList.add('hidden');
    
    document.querySelector('.auth-title').textContent = 'Welcome Back';
    document.querySelector('.auth-subtitle').textContent = 'Sign in to analyze your privacy';
}

function showSignup() {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('signupForm').classList.remove('hidden');
    document.getElementById('forgotPasswordForm').classList.add('hidden');
    
    document.querySelector('.auth-title').textContent = 'Create Account';
    document.querySelector('.auth-subtitle').textContent = 'Join thousands protecting their privacy';
}

function showForgotPassword() {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('signupForm').classList.add('hidden');
    document.getElementById('forgotPasswordForm').classList.remove('hidden');
}

// ===== PASSWORD STRENGTH CHECKER =====

function checkPasswordStrength(password) {
    const strengthFill = document.getElementById('strengthFill');
    const strengthText = document.getElementById('strengthText');
    
    if (!strengthFill || !strengthText) return;
    
    let strength = 0;
    let feedback = [];
    
    // Length check
    if (password.length >= 8) strength += 25;
    else feedback.push('at least 8 characters');
    
    // Uppercase check
    if (/[A-Z]/.test(password)) strength += 25;
    else feedback.push('uppercase letter');
    
    // Lowercase check
    if (/[a-z]/.test(password)) strength += 25;
    else feedback.push('lowercase letter');
    
    // Number or special character check
    if (/[\d\W]/.test(password)) strength += 25;
    else feedback.push('number or special character');
    
    // Update UI
    strengthFill.style.width = strength + '%';
    
    if (strength === 0) {
        strengthFill.className = 'strength-fill';
        strengthText.textContent = 'Password strength';
    } else if (strength < 50) {
        strengthFill.className = 'strength-fill weak';
        strengthText.textContent = 'Weak - needs ' + feedback.join(', ');
    } else if (strength < 75) {
        strengthFill.className = 'strength-fill medium';
        strengthText.textContent = 'Medium - add ' + feedback.join(', ');
    } else if (strength < 100) {
        strengthFill.className = 'strength-fill good';
        strengthText.textContent = 'Good - add ' + feedback.join(', ');
    } else {
        strengthFill.className = 'strength-fill strong';
        strengthText.textContent = 'Strong password';
    }
}

// ===== PASSWORD TOGGLE FUNCTION =====

function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const toggle = input.nextElementSibling;
    const icon = toggle.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// ===== AUTH GUARD FOR PROTECTED PAGES =====

function requireAuth() {
    if (!authManager.isUserAuthenticated()) {
        showToast('Please sign in to access this page', 'warning');
        window.location.href = 'auth.html';
        return false;
    }
    return true;
}

// Check auth on protected pages
document.addEventListener('DOMContentLoaded', function() {
    const protectedPages = ['dashboard.html', 'analyzer.html', 'results.html', 'recommendations.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if (protectedPages.includes(currentPage)) {
        requireAuth();
    }
});

// Export auth manager
window.authManager = authManager;
