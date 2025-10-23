// ========================================
// Phuria Consultancy - Interactive Features
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ========== Smooth Scrolling ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========== Mobile Menu Toggle ==========
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            
            // Animate hamburger icon
            this.classList.toggle('active');
        });

        // Close menu when clicking a link
        const navLinks = mainNav.querySelectorAll('.nav-list a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mainNav.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = mainNav.contains(event.target);
            const isClickOnToggle = menuToggle.contains(event.target);
            
            if (!isClickInsideNav && !isClickOnToggle && mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });
    }

    // ========== FAQ Accordion ==========
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            const answer = this.nextElementSibling;
            
            // Close all other FAQs
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== this) {
                    otherQuestion.setAttribute('aria-expanded', 'false');
                    const otherAnswer = otherQuestion.nextElementSibling;
                    if (otherAnswer) {
                        otherAnswer.style.maxHeight = null;
                    }
                }
            });
            
            // Toggle current FAQ
            if (isExpanded) {
                this.setAttribute('aria-expanded', 'false');
                answer.style.maxHeight = null;
            } else {
                this.setAttribute('aria-expanded', 'true');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // ========== Contact Form Handling ==========
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Validate phone number (basic)
            const phonePattern = /^[0-9]{10}$/;
            if (!phonePattern.test(data.phone)) {
                alert('Please enter a valid 10-digit phone number');
                return;
            }
            
            // Here you would typically send data to a server
            // For now, we'll simulate a successful submission
            console.log('Form submitted with data:', data);
            
            // Track conversion (placeholder for Google Analytics / Tag Manager)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'conversion', {
                    'send_to': 'AW-CONVERSION_ID/CONVERSION_LABEL',
                    'value': 1.0,
                    'currency': 'INR'
                });
            }
            
            // Track Facebook Pixel event (placeholder)
            if (typeof fbq !== 'undefined') {
                fbq('track', 'Lead', {
                    content_name: data.service || 'General Consultation',
                    content_category: 'Financial Advisory'
                });
            }
            
            // Show success message
            formSuccess.style.display = 'block';
            contactForm.reset();
            
            // Scroll to success message
            formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
            // Hide success message after 10 seconds
            setTimeout(function() {
                formSuccess.style.display = 'none';
            }, 10000);
            
            // In production, you would send data to your backend like this:
            /*
            fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            })
            .then(response => response.json())
            .then(result => {
                formSuccess.style.display = 'block';
                contactForm.reset();
            })
            .catch(error => {
                alert('An error occurred. Please try again or contact us directly.');
                console.error('Error:', error);
            });
            */
        });
    }

    // ========== Scroll to Top Button ==========
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    if (scrollToTopBtn) {
        // Show/hide button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        });
        
        // Scroll to top when clicked
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ========== Header Shadow on Scroll ==========
    const header = document.querySelector('.header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 50) {
                header.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
            } else {
                header.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
            }
        });
    }

    // ========== Intersection Observer for Animations ==========
    // Animate elements when they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe service cards, step cards, testimonials
    const animateElements = document.querySelectorAll('.service-card, .step-card, .testimonial-card, .detail-card');
    animateElements.forEach(el => {
        observer.observe(el);
    });

    // ========== Active Navigation Highlighting ==========
    // Highlight nav link based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-list a[href^="#"]');
    
    function highlightNavigation() {
        const scrollPosition = window.pageYOffset + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavigation);
    
    // ========== Form Field Validation Feedback ==========
    const formInputs = document.querySelectorAll('.contact-form input, .contact-form select, .contact-form textarea');
    
    formInputs.forEach(input => {
        // Add validation on blur
        input.addEventListener('blur', function() {
            if (this.hasAttribute('required') && !this.value.trim()) {
                this.style.borderColor = '#E53E3E';
            } else if (this.type === 'email' && this.value) {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(this.value)) {
                    this.style.borderColor = '#E53E3E';
                } else {
                    this.style.borderColor = '#48BB78';
                }
            } else if (this.type === 'tel' && this.value) {
                const phonePattern = /^[0-9]{10}$/;
                if (!phonePattern.test(this.value)) {
                    this.style.borderColor = '#E53E3E';
                } else {
                    this.style.borderColor = '#48BB78';
                }
            } else if (this.value) {
                this.style.borderColor = '#48BB78';
            }
        });
        
        // Reset border on focus
        input.addEventListener('focus', function() {
            this.style.borderColor = '#4AA5C0';
        });
    });

    // ========== Track CTA Button Clicks ==========
    const ctaButtons = document.querySelectorAll('.btn-primary, .cta-nav');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            
            // Track with Google Analytics (if available)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                    'event_category': 'CTA',
                    'event_label': buttonText,
                    'value': 1
                });
            }
            
            // Track with Facebook Pixel (if available)
            if (typeof fbq !== 'undefined') {
                fbq('track', 'InitiateCheckout', {
                    content_name: buttonText
                });
            }
            
            console.log('CTA clicked:', buttonText);
        });
    });

    // ========== Service Link Tracking ==========
    const serviceLinks = document.querySelectorAll('.service-link');
    
    serviceLinks.forEach(link => {
        link.addEventListener('click', function() {
            const serviceName = this.closest('.service-card').querySelector('h3').textContent;
            
            if (typeof gtag !== 'undefined') {
                gtag('event', 'service_interest', {
                    'event_category': 'Services',
                    'event_label': serviceName,
                    'value': 1
                });
            }
            
            console.log('Service interest:', serviceName);
        });
    });

    // ========== Resource Download Tracking ==========
    // Note: This is a placeholder. In production, implement actual download functionality
    const resourceButtons = document.querySelectorAll('.resource-card .btn');
    
    resourceButtons.forEach(button => {
        button.addEventListener('click', function() {
            const resourceName = this.closest('.resource-card').querySelector('h4').textContent;
            
            if (typeof gtag !== 'undefined') {
                gtag('event', 'download', {
                    'event_category': 'Resources',
                    'event_label': resourceName,
                    'value': 1
                });
            }
            
            console.log('Resource download:', resourceName);
        });
    });

    // ========== Lazy Loading for Images ==========
    // If you add images later, this will lazy load them
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });

        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // ========== Print Friendly ==========
    // Prepare page for printing
    window.addEventListener('beforeprint', function() {
        console.log('Preparing to print...');
        // Expand all FAQ items for printing
        faqQuestions.forEach(question => {
            question.setAttribute('aria-expanded', 'true');
            const answer = question.nextElementSibling;
            if (answer) {
                answer.style.maxHeight = 'none';
            }
        });
    });

    window.addEventListener('afterprint', function() {
        console.log('Printing complete');
        // Collapse FAQ items after printing
        faqQuestions.forEach(question => {
            question.setAttribute('aria-expanded', 'false');
            const answer = question.nextElementSibling;
            if (answer) {
                answer.style.maxHeight = null;
            }
        });
    });

    // ========== Keyboard Navigation Improvements ==========
    // Trap focus in mobile menu when open
    const firstFocusableElement = mainNav?.querySelector('a');
    const focusableElements = mainNav?.querySelectorAll('a, button');
    const lastFocusableElement = focusableElements?.[focusableElements.length - 1];

    if (mainNav && menuToggle) {
        menuToggle.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
                if (mainNav.classList.contains('active')) {
                    firstFocusableElement?.focus();
                }
            }
        });
    }

    // ========== Console Welcome Message ==========
    console.log('%c🎉 Welcome to Phuria Consultancy! 🎉', 'color: #4AA5C0; font-size: 20px; font-weight: bold;');
    console.log('%cPut Your Money on Auto-Grow', 'color: #F59E42; font-size: 14px;');
    console.log('%cWebsite built with care for licensed financial advisory services.', 'color: #0B4F6C; font-size: 12px;');
    
    // ========== Performance Monitoring (Optional) ==========
    if ('performance' in window && 'PerformanceObserver' in window) {
        // Log page load time
        window.addEventListener('load', function() {
            setTimeout(function() {
                const perfData = window.performance.timing;
                const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
                console.log(`Page load time: ${pageLoadTime}ms`);
                
                // Send to analytics if needed
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'timing_complete', {
                        'name': 'load',
                        'value': pageLoadTime,
                        'event_category': 'Performance'
                    });
                }
            }, 0);
        });
    }

});

// ========== External Helper Functions ==========

// Function to format phone numbers (can be used for display)
function formatPhoneNumber(phoneNumber) {
    const cleaned = ('' + phoneNumber).replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
        return match[1] + ' ' + match[2] + ' ' + match[3];
    }
    return phoneNumber;
}

// Function to validate email
function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

// Function to track custom events (helper for analytics)
function trackEvent(category, action, label, value) {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label,
            'value': value
        });
    }
    console.log('Event tracked:', { category, action, label, value });
}

// Export functions for use in other scripts if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        formatPhoneNumber,
        isValidEmail,
        trackEvent
    };
}
