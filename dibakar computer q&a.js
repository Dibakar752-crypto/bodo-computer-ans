// Dibakar Computer Q&A.js - Complete JavaScript

// Dark Mode Toggle Functionality
(function() {
    const darkToggle = document.getElementById('darkModeToggle');
    
    // Check localStorage for saved preference
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark');
        darkToggle.innerHTML = '☀️';
    }
    
    // Toggle dark mode on button click
    darkToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        const isDark = document.body.classList.contains('dark');
        darkToggle.innerHTML = isDark ? '☀️' : '🌙';
        localStorage.setItem('darkMode', isDark);
    });
})();

// Page Load Animation / Welcome Effect
(function() {
    window.addEventListener('load', function() {
        // Add a subtle fade-in animation to cards
        const cards = document.querySelectorAll('.qa-card, .highlight-block');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(10px)';
            card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 50);
        });
        
        // Log welcome message to console
        console.log('Dibakar Computer Q&A - बर' + "'" + ' रावाव कम्पिउटार सोलोंथाय | Developed by Dibakar Basumatary');
    });
})();

// Contact Items - Add click feedback
(function() {
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Don't interfere with links inside
            if (e.target.tagName === 'A') return;
            
            // Add a quick ripple effect
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
})();

// Copy Email to Clipboard (optional feature)
(function() {
    const emailElement = document.querySelector('.contact-ribbon a[href^="mailto"]');
    if (emailElement) {
        emailElement.addEventListener('click', function(e) {
            // Optional: show a small toast notification
            console.log('Email link clicked - opening mail client');
        });
    }
    
    const phoneElement = document.querySelector('.contact-ribbon a[href^="tel"]');
    if (phoneElement) {
        phoneElement.addEventListener('click', function() {
            console.log('Phone link clicked - opening dialer');
        });
    }
})();

// Dynamic Year in Footer (optional)
(function() {
    const footer = document.querySelector('footer');
    if (footer && !footer.querySelector('.year')) {
        const yearSpan = document.createElement('span');
        yearSpan.className = 'year';
        yearSpan.style.display = 'block';
        yearSpan.style.marginTop = '5px';
        yearSpan.style.fontSize = '9px';
        yearSpan.style.opacity = '0.7';
        yearSpan.innerHTML = `© ${new Date().getFullYear()} Dibakar Computer Q&A`;
        footer.appendChild(yearSpan);
    }
})();

// Smooth scroll behavior for any anchor links
(function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
})();

// Add keyboard shortcut: press 'D' to toggle dark mode (extra feature)
(function() {
    document.addEventListener('keydown', function(e) {
        if (e.key === 'd' || e.key === 'D') {
            const darkToggle = document.getElementById('darkModeToggle');
            if (darkToggle) {
                darkToggle.click();
                // Optional: show temporary indicator
                console.log('Dark mode toggled via keyboard shortcut (D)');
            }
        }
    });
})();

// Read Aloud Feature - Bodo Text (optional: highlight on click)
(function() {
    const bodoAnswers = document.querySelectorAll('.bodo-answer');
    bodoAnswers.forEach(answer => {
        answer.addEventListener('click', function() {
            // Just a visual feedback - shows the text is selectable
            this.style.backgroundColor = 'rgba(255, 193, 7, 0.15)';
            setTimeout(() => {
                this.style.backgroundColor = '';
            }, 300);
        });
    });
})();

// Track page view (simple analytics - local only)
(function() {
    let pageViews = localStorage.getItem('dibakarQaPageViews') || 0;
    pageViews = parseInt(pageViews) + 1;
    localStorage.setItem('dibakarQaPageViews', pageViews);
    console.log(`Dibakar Computer Q&A - Page views: ${pageViews}`);
})();

// Ensure all external links open safely
(function() {
    const allLinks = document.querySelectorAll('a[href^="http"]');
    allLinks.forEach(link => {
        if (!link.getAttribute('target')) {
            link.setAttribute('target', '_blank');
            link.setAttribute('rel', 'noopener noreferrer');
        }
    });
})();

// Fix for iOS Safari viewport issues
(function() {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    if (isIOS) {
        document.body.style.cursor = 'pointer';
    }
})();

// Add title attribute to all cards for better accessibility
(function() {
    const cards = document.querySelectorAll('.qa-card');
    cards.forEach((card, idx) => {
        const question = card.querySelector('.bodo-question');
        if (question) {
            card.setAttribute('aria-label', `Question ${idx + 1}: ${question.innerText.substring(0, 100)}`);
        }
    });
})();