// Yupii Delivery Manual - JavaScript
// Handles navigation and interactive features

class YupiiManual {
    constructor() {
        this.currentSection = 'bienvenida';
        this.isMobile = window.innerWidth <= 1024;
        this.init();
    }

    init() {
        this.initMermaid();
        this.setupNavigation();
        this.setupMobileMenu();
        this.setupResponsive();
        this.loadInitialSection();
        this.setupScrollToTop();
    }

    // Initialize Mermaid diagrams
    initMermaid() {
        // Wait for mermaid to be loaded
        const initializeMermaid = () => {
            if (typeof mermaid !== 'undefined') {
                mermaid.initialize({
                    startOnLoad: false, // We'll manually trigger rendering
                    theme: 'default',
                    themeVariables: {
                        primaryColor: '#00AEEF',
                        primaryTextColor: '#000000',
                        primaryBorderColor: '#185E8D',
                        lineColor: '#185E8D',
                        secondaryColor: '#f8f9fa',
                        tertiaryColor: '#ffffff',
                        background: '#ffffff',
                        mainBkg: '#ffffff',
                        secondBkg: '#f8f9fa',
                        tertiaryBkg: '#ffffff'
                    },
                    flowchart: {
                        htmlLabels: true,
                        curve: 'basis',
                        padding: 15
                    },
                    sequence: {
                        diagramMarginX: 50,
                        diagramMarginY: 10,
                        actorMargin: 50,
                        width: 150,
                        height: 65,
                        boxMargin: 10,
                        boxTextMargin: 5,
                        noteMargin: 10,
                        messageMargin: 35
                    }
                });

                // Initial render
                this.renderMermaidDiagrams();
            } else {
                // Retry after a short delay if mermaid isn't loaded yet
                setTimeout(initializeMermaid, 100);
            }
        };

        initializeMermaid();
    }

    // Render Mermaid diagrams in the current active section
    renderMermaidDiagrams() {
        if (typeof mermaid === 'undefined') {
            return;
        }

        setTimeout(() => {
            const activeSection = document.querySelector('.content-section.active');
            if (activeSection) {
                const mermaidElements = activeSection.querySelectorAll('.mermaid:not([data-processed])');
                
                mermaidElements.forEach((element, index) => {
                    // Generate unique ID for each mermaid diagram
                    const diagramId = `mermaid-${this.currentSection}-${index}-${Date.now()}`;
                    element.id = diagramId;
                    
                    // Get the mermaid code
                    const mermaidCode = element.textContent.trim();
                    
                    if (mermaidCode) {
                        // Clear the element
                        element.innerHTML = '';
                        
                        // Render the diagram
                        mermaid.render(diagramId + '-svg', mermaidCode).then(({ svg }) => {
                            element.innerHTML = svg;
                            element.setAttribute('data-processed', 'true');
                        }).catch(error => {
                            console.error('Mermaid rendering error:', error);
                            element.innerHTML = '<p style="color: red;">Error rendering diagram</p>';
                        });
                    }
                });
            }
        }, 200);
    }

    // Setup navigation functionality
    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const sectionId = link.getAttribute('data-section');
                this.showSection(sectionId);
                this.setActiveNavLink(link);
                
                // Close mobile menu if open
                if (this.isMobile) {
                    this.closeMobileMenu();
                }
            });
        });
    }

    // Show specific section
    showSection(sectionId) {
        // Hide all sections
        const allSections = document.querySelectorAll('.content-section');
        allSections.forEach(section => {
            section.classList.remove('active');
        });

        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            this.currentSection = sectionId;
            
            // Re-render mermaid diagrams for the new section
            this.renderMermaidDiagrams();
            
            // Scroll to top of main content
            const mainContent = document.getElementById('mainContent');
            if (mainContent) {
                mainContent.scrollTop = 0;
            }
        }
    }

    // Set active navigation link
    setActiveNavLink(activeLink) {
        // Remove active class from all links
        const allLinks = document.querySelectorAll('.nav-link');
        allLinks.forEach(link => {
            link.classList.remove('active');
        });

        // Add active class to current link
        activeLink.classList.add('active');
    }

    // Setup mobile menu functionality
    setupMobileMenu() {
        const navToggle = document.getElementById('navToggle');
        const sidebar = document.getElementById('sidebar');

        if (navToggle && sidebar) {
            navToggle.addEventListener('click', () => {
                this.toggleMobileMenu();
            });

            // Close menu when clicking outside (on overlay)
            document.addEventListener('click', (e) => {
                if (this.isMobile && 
                    sidebar.classList.contains('open') &&
                    !sidebar.contains(e.target) && 
                    !navToggle.contains(e.target)) {
                    this.closeMobileMenu();
                }
            });

            // Close menu on escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && sidebar.classList.contains('open')) {
                    this.closeMobileMenu();
                }
            });
        }
    }

    // Toggle mobile menu
    toggleMobileMenu() {
        const navToggle = document.getElementById('navToggle');
        const sidebar = document.getElementById('sidebar');

        if (navToggle && sidebar) {
            navToggle.classList.toggle('open');
            sidebar.classList.toggle('open');
            
            // Prevent body scroll when menu is open
            if (sidebar.classList.contains('open')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        }
    }

    // Close mobile menu
    closeMobileMenu() {
        const navToggle = document.getElementById('navToggle');
        const sidebar = document.getElementById('sidebar');

        if (navToggle && sidebar) {
            navToggle.classList.remove('open');
            sidebar.classList.remove('open');
            document.body.style.overflow = '';
        }
    }

    // Setup responsive behavior
    setupResponsive() {
        window.addEventListener('resize', () => {
            const wasMobile = this.isMobile;
            this.isMobile = window.innerWidth <= 1024;

            // If switching from mobile to desktop, close mobile menu
            if (wasMobile && !this.isMobile) {
                this.closeMobileMenu();
            }

            // Re-render mermaid diagrams on resize
            this.renderMermaidDiagrams();
        });
    }

    // Load initial section
    loadInitialSection() {
        // Check URL hash for initial section
        const hash = window.location.hash.substring(1);
        const initialSection = hash || 'bienvenida';
        
        this.showSection(initialSection);
        
        // Set active nav link
        const activeLink = document.querySelector(`[data-section="${initialSection}"]`);
        if (activeLink) {
            this.setActiveNavLink(activeLink);
        }
    }

    // Setup scroll to top functionality
    setupScrollToTop() {
        // Add smooth scrolling behavior to navigation
        const style = document.createElement('style');
        style.textContent = `
            html {
                scroll-behavior: smooth;
            }
        `;
        document.head.appendChild(style);
    }

    // Utility method to get current section
    getCurrentSection() {
        return this.currentSection;
    }

    // Utility method to check if mobile
    getIsMobile() {
        return this.isMobile;
    }
}

// Search functionality (basic implementation)
class YupiiSearch {
    constructor() {
        this.searchResults = [];
        this.isSearching = false;
    }

    // Simple text search across all sections
    search(query) {
        if (!query || query.length < 2) {
            return [];
        }

        this.isSearching = true;
        this.searchResults = [];
        
        const sections = document.querySelectorAll('.content-section');
        const searchTerms = query.toLowerCase().split(' ');

        sections.forEach(section => {
            const sectionId = section.id;
            const sectionTitle = section.querySelector('h2')?.textContent || '';
            const sectionText = section.textContent.toLowerCase();

            // Check if all search terms are found in the section
            const matchesAllTerms = searchTerms.every(term => 
                sectionText.includes(term)
            );

            if (matchesAllTerms) {
                this.searchResults.push({
                    id: sectionId,
                    title: sectionTitle,
                    section: section
                });
            }
        });

        this.isSearching = false;
        return this.searchResults;
    }

    // Highlight search terms in text
    highlightText(text, query) {
        if (!query) return text;
        
        const searchTerms = query.toLowerCase().split(' ');
        let highlightedText = text;

        searchTerms.forEach(term => {
            const regex = new RegExp(`(${term})`, 'gi');
            highlightedText = highlightedText.replace(regex, '<mark>$1</mark>');
        });

        return highlightedText;
    }

    // Clear search results
    clearSearch() {
        this.searchResults = [];
        // Remove any existing highlights
        const highlights = document.querySelectorAll('mark');
        highlights.forEach(mark => {
            const parent = mark.parentNode;
            parent.replaceChild(document.createTextNode(mark.textContent), mark);
            parent.normalize();
        });
    }
}

// Accessibility enhancements
class YupiiAccessibility {
    constructor() {
        this.init();
    }

    init() {
        this.setupKeyboardNavigation();
        this.setupFocusManagement();
        this.setupARIA();
    }

    // Setup keyboard navigation
    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // Navigate sections with arrow keys
            if (e.altKey) {
                const navLinks = Array.from(document.querySelectorAll('.nav-link'));
                const currentIndex = navLinks.findIndex(link => link.classList.contains('active'));

                if (e.key === 'ArrowDown' && currentIndex < navLinks.length - 1) {
                    e.preventDefault();
                    navLinks[currentIndex + 1].click();
                    navLinks[currentIndex + 1].focus();
                } else if (e.key === 'ArrowUp' && currentIndex > 0) {
                    e.preventDefault();
                    navLinks[currentIndex - 1].click();
                    navLinks[currentIndex - 1].focus();
                }
            }
        });
    }

    // Setup focus management
    setupFocusManagement() {
        // Ensure proper focus order
        const focusableElements = [
            '.nav-link',
            'button',
            '[href]',
            'input',
            'select',
            'textarea',
            '[tabindex]:not([tabindex="-1"])'
        ];

        // Add focus visible styles
        const style = document.createElement('style');
        style.textContent = `
            .nav-link:focus-visible,
            button:focus-visible {
                outline: 3px solid var(--primary-blue);
                outline-offset: 2px;
            }
        `;
        document.head.appendChild(style);
    }

    // Setup ARIA attributes
    setupARIA() {
        // Add ARIA labels to navigation
        const sidebar = document.getElementById('sidebar');
        if (sidebar) {
            sidebar.setAttribute('role', 'navigation');
            sidebar.setAttribute('aria-label', 'Manual sections');
        }

        // Add ARIA expanded to mobile toggle
        const navToggle = document.getElementById('navToggle');
        if (navToggle) {
            navToggle.setAttribute('aria-label', 'Toggle navigation menu');
            navToggle.setAttribute('aria-expanded', 'false');
            
            // Update aria-expanded when menu toggles
            const observer = new MutationObserver(() => {
                const isOpen = sidebar?.classList.contains('open');
                navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            });
            
            if (sidebar) {
                observer.observe(sidebar, { attributes: true, attributeFilter: ['class'] });
            }
        }

        // Add ARIA live region for section changes
        const liveRegion = document.createElement('div');
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.className = 'sr-only';
        liveRegion.style.cssText = `
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
        `;
        document.body.appendChild(liveRegion);

        // Announce section changes
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                const sectionName = link.textContent.trim();
                liveRegion.textContent = `Navegando a la sección: ${sectionName}`;
            });
        });
    }
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Wait a bit for external scripts to load
    setTimeout(() => {
        // Initialize main application
        window.yupiiManual = new YupiiManual();
        window.yupiiSearch = new YupiiSearch();
        window.yupiiAccessibility = new YupiiAccessibility();

        // Add loading state management
        document.body.classList.add('loaded');

        console.log('Yupii Manual initialized successfully');
    }, 100);

    // Performance monitoring
    if ('performance' in window) {
        window.addEventListener('load', () => {
            const loadTime = performance.now();
            console.log(`Yupii Manual loaded in ${Math.round(loadTime)}ms`);
        });
    }

    // Service worker registration for offline capability (if needed in future)
    if ('serviceWorker' in navigator) {
        // Uncomment when service worker is implemented
        // navigator.serviceWorker.register('/sw.js');
    }
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('Yupii Manual Error:', e.error);
    // Could implement error reporting here
});

// Unhandled promise rejection handling
window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled Promise Rejection:', e.reason);
    e.preventDefault();
});

// Export for potential testing or external access
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { YupiiManual, YupiiSearch, YupiiAccessibility };
}
