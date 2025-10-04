// ===== THEME MANAGEMENT =====

class ThemeManager {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        // Set initial theme
        this.applyTheme(this.currentTheme);
        
        // Add event listeners
        this.addEventListeners();
        
        // Update theme toggle button
        this.updateThemeToggle();
    }

    addEventListeners() {
        // Theme toggle button
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.toggleTheme();
            });
        }

        // Listen for system theme changes
        if (window.matchMedia) {
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            mediaQuery.addEventListener('change', (e) => {
                if (this.currentTheme === 'auto') {
                    this.applyTheme('auto');
                }
            });
        }

        // Keyboard shortcut (Ctrl/Cmd + Shift + T)
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
                e.preventDefault();
                this.toggleTheme();
            }
        });
    }

    toggleTheme() {
        const themes = ['light', 'dark'];
        const currentIndex = themes.indexOf(this.currentTheme);
        const nextTheme = themes[(currentIndex + 1) % themes.length];
        
        this.setTheme(nextTheme);
        
        // Add visual feedback
        this.showThemeChangeAnimation();
        
        // Track theme change
        if (window.PrivacyAnalyzer && window.PrivacyAnalyzer.utils) {
            window.PrivacyAnalyzer.utils.trackEvent('theme_changed', {
                from_theme: this.currentTheme,
                to_theme: nextTheme
            });
        }
    }

    setTheme(theme) {
        this.currentTheme = theme;
        this.applyTheme(theme);
        this.saveTheme(theme);
        this.updateThemeToggle();
        
        // Dispatch custom event
        window.dispatchEvent(new CustomEvent('themeChanged', {
            detail: { theme: theme }
        }));
    }

    applyTheme(theme) {
        const root = document.documentElement;
        
        if (theme === 'auto') {
            // Use system preference
            const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
            theme = prefersDark ? 'dark' : 'light';
        }
        
        root.setAttribute('data-theme', theme);
        
        // Update meta theme-color for mobile browsers
        this.updateMetaThemeColor(theme);
        
        // Update any theme-dependent elements
        this.updateThemeElements(theme);
    }

    updateMetaThemeColor(theme) {
        let metaThemeColor = document.querySelector('meta[name="theme-color"]');
        
        if (!metaThemeColor) {
            metaThemeColor = document.createElement('meta');
            metaThemeColor.name = 'theme-color';
            document.head.appendChild(metaThemeColor);
        }
        
        const colors = {
            light: '#ffffff',
            dark: '#111827'
        };
        
        metaThemeColor.content = colors[theme] || colors.light;
    }

    updateThemeElements(theme) {
        // Update any elements that need special handling for themes
        const themeElements = document.querySelectorAll('[data-theme-element]');
        
        themeElements.forEach(element => {
            const elementType = element.getAttribute('data-theme-element');
            
            switch (elementType) {
                case 'logo':
                    this.updateLogo(element, theme);
                    break;
                case 'image':
                    this.updateImage(element, theme);
                    break;
                case 'chart':
                    this.updateChart(element, theme);
                    break;
            }
        });
    }

    updateLogo(element, theme) {
        const lightSrc = element.getAttribute('data-light-src');
        const darkSrc = element.getAttribute('data-dark-src');
        
        if (lightSrc && darkSrc) {
            element.src = theme === 'dark' ? darkSrc : lightSrc;
        }
    }

    updateImage(element, theme) {
        const lightSrc = element.getAttribute('data-light-src');
        const darkSrc = element.getAttribute('data-dark-src');
        
        if (lightSrc && darkSrc) {
            element.src = theme === 'dark' ? darkSrc : lightSrc;
        }
    }

    updateChart(element, theme) {
        // Trigger chart update if chart library is available
        if (window.Chart && element.chart) {
            const chartColors = this.getChartColors(theme);
            element.chart.options.plugins.legend.labels.color = chartColors.text;
            element.chart.options.scales.x.ticks.color = chartColors.text;
            element.chart.options.scales.y.ticks.color = chartColors.text;
            element.chart.update();
        }
    }

    getChartColors(theme) {
        const colors = {
            light: {
                text: '#374151',
                grid: '#e5e7eb',
                background: '#ffffff'
            },
            dark: {
                text: '#f3f4f6',
                grid: '#4b5563',
                background: '#111827'
            }
        };
        
        return colors[theme] || colors.light;
    }

    updateThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        if (!themeToggle) return;
        
        const icon = themeToggle.querySelector('i');
        if (!icon) return;
        
        // Update icon based on current theme
        icon.className = this.currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        
        // Update tooltip
        const tooltip = this.currentTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
        themeToggle.setAttribute('title', tooltip);
        themeToggle.setAttribute('aria-label', tooltip);
    }

    showThemeChangeAnimation() {
        // Create a brief animation to indicate theme change
        const body = document.body;
        body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        
        setTimeout(() => {
            body.style.transition = '';
        }, 300);
        
        // Ripple effect on theme toggle button
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.style.transform = 'scale(1.1)';
            setTimeout(() => {
                themeToggle.style.transform = '';
            }, 150);
        }
    }

    saveTheme(theme) {
        try {
            localStorage.setItem('theme', theme);
            window.PrivacyAnalyzer.theme = theme;
        } catch (error) {
            console.warn('Could not save theme preference:', error);
        }
    }

    getCurrentTheme() {
        return this.currentTheme;
    }

    // Get system theme preference
    getSystemTheme() {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
        return 'light';
    }

    // Check if user prefers reduced motion
    prefersReducedMotion() {
        return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    // Apply theme-specific styles to dynamic content
    applyThemeToElement(element, theme = this.currentTheme) {
        if (!element) return;
        
        element.setAttribute('data-theme', theme);
        
        // Apply theme-specific classes if needed
        const themeClasses = {
            light: 'theme-light',
            dark: 'theme-dark'
        };
        
        // Remove existing theme classes
        Object.values(themeClasses).forEach(className => {
            element.classList.remove(className);
        });
        
        // Add current theme class
        if (themeClasses[theme]) {
            element.classList.add(themeClasses[theme]);
        }
    }

    // Get theme-appropriate colors for dynamic content
    getThemeColors(theme = this.currentTheme) {
        const colors = {
            light: {
                primary: '#30baf6',
                secondary: '#10b981',
                background: '#ffffff',
                surface: '#f9fafb',
                text: '#111827',
                textSecondary: '#6b7280',
                border: '#e5e7eb',
                success: '#10b981',
                warning: '#f59e0b',
                error: '#ef4444',
                info: '#3b82f6'
            },
            dark: {
                primary: '#60c9f7',
                secondary: '#34d399',
                background: '#111827',
                surface: '#1f2937',
                text: '#ffffff',
                textSecondary: '#d1d5db',
                border: '#4b5563',
                success: '#34d399',
                warning: '#fbbf24',
                error: '#f87171',
                info: '#60a5fa'
            }
        };
        
        return colors[theme] || colors.light;
    }
}

// Initialize theme manager
const themeManager = new ThemeManager();

// Export for global access
window.themeManager = themeManager;

// Utility functions for theme management
window.setTheme = (theme) => themeManager.setTheme(theme);
window.toggleTheme = () => themeManager.toggleTheme();
window.getCurrentTheme = () => themeManager.getCurrentTheme();
window.getThemeColors = (theme) => themeManager.getThemeColors(theme);

// Listen for theme changes and update charts/visualizations
window.addEventListener('themeChanged', (e) => {
    const newTheme = e.detail.theme;
    
    // Update any existing charts
    if (window.Chart) {
        Chart.helpers.each(Chart.instances, (instance) => {
            const colors = themeManager.getChartColors(newTheme);
            
            // Update chart options
            if (instance.options.plugins && instance.options.plugins.legend) {
                instance.options.plugins.legend.labels.color = colors.text;
            }
            
            if (instance.options.scales) {
                Object.keys(instance.options.scales).forEach(scaleKey => {
                    const scale = instance.options.scales[scaleKey];
                    if (scale.ticks) {
                        scale.ticks.color = colors.text;
                    }
                    if (scale.grid) {
                        scale.grid.color = colors.grid;
                    }
                });
            }
            
            instance.update();
        });
    }
    
    // Show theme change notification
    if (window.PrivacyAnalyzer && window.PrivacyAnalyzer.utils) {
        const themeName = newTheme.charAt(0).toUpperCase() + newTheme.slice(1);
        window.PrivacyAnalyzer.utils.showToast(`Switched to ${themeName} mode`, 'info', 2000);
    }
});

// Auto-apply theme based on time of day (optional feature)
function autoThemeByTime() {
    const hour = new Date().getHours();
    const isDayTime = hour >= 6 && hour < 18;
    const suggestedTheme = isDayTime ? 'light' : 'dark';
    
    if (themeManager.getCurrentTheme() !== suggestedTheme) {
        return suggestedTheme;
    }
    
    return null;
}

// Export auto theme suggestion
window.autoThemeByTime = autoThemeByTime;
