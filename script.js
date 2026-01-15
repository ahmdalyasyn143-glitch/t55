// Dubai Car Recovery & Towing Services - JavaScript

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// Initialize all website functionality
function initializeWebsite() {
    // Mobile menu functionality
    initializeMobileMenu();
    
    // Smooth scrolling for navigation links
    initializeSmoothScrolling();
    
    // Header scroll effect
    initializeHeaderScroll();
    
    // Contact form handling (if added later)
    initializeContactForm();
    
    // Floating buttons animation
    initializeFloatingButtons();
    
    // SEO and analytics tracking
    initializeSEOTracking();
    
    // Emergency call tracking
    initializeCallTracking();
    
    // WhatsApp integration
    initializeWhatsAppIntegration();
    
    // Page load animations
    initializeAnimations();
}

// Mobile Menu Functionality
function initializeMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
        
        // Close mobile menu when clicking on nav links
        const navItems = document.querySelectorAll('.nav-links a');
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });
    }
}

// Smooth Scrolling for Navigation
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Header Scroll Effect
function initializeHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Hide header on scroll down, show on scroll up
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            header.classList.add('hidden');
        } else {
            header.classList.remove('hidden');
        }
        
        lastScrollY = currentScrollY;
    });
}

// Contact Form Handling (for future implementation)
function initializeContactForm() {
    const contactForm = document.querySelector('#contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Collect form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Basic validation
            if (validateContactForm(data)) {
                // Send WhatsApp message with form data
                sendWhatsAppMessage(data);
            }
        });
    }
}

// Validate contact form
function validateContactForm(data) {
    let isValid = true;
    
    // Remove previous error messages
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(msg => msg.remove());
    
    // Validate required fields
    const requiredFields = ['name', 'phone', 'message'];
    requiredFields.forEach(field => {
        if (!data[field] || data[field].trim() === '') {
            showFieldError(field, 'This field is required');
            isValid = false;
        }
    });
    
    // Validate phone number
    if (data.phone && !isValidPhoneNumber(data.phone)) {
        showFieldError('phone', 'Please enter a valid phone number');
        isValid = false;
    }
    
    return isValid;
}

// Show field error message
function showFieldError(fieldName, message) {
    const field = document.querySelector(`[name="${fieldName}"]`);
    if (field) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.color = '#ef4444';
        errorDiv.style.fontSize = '0.9rem';
        errorDiv.style.marginTop = '0.5rem';
        
        field.parentNode.appendChild(errorDiv);
        field.style.borderColor = '#ef4444';
    }
}

// Validate phone number
function isValidPhoneNumber(phone) {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{8,20}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Send WhatsApp message with contact data
function sendWhatsAppMessage(data) {
    const message = `
🚗 NEW TOWING SERVICE REQUEST 🚗

Name: ${data.name}
Phone: ${data.phone}
${data.email ? `Email: ${data.email}` : ''}
Service Type: ${data.serviceType || 'General Inquiry'}
Location: ${data.location || 'Not specified'}

Message: ${data.message}

📍 Please provide your exact location for faster service.
    `.trim();
    
    const whatsappUrl = `https://wa.me/971524728886?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Floating Buttons Animation
function initializeFloatingButtons() {
    const floatingButtons = document.querySelectorAll('.floating-btn');
    
    floatingButtons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.animationPlayState = 'paused';
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.animationPlayState = 'running';
        });
    });
}

// SEO and Analytics Tracking
function initializeSEOTracking() {
    // Track page views for analytics
    if (typeof gtag !== 'undefined') {
        gtag('config', 'GA_MEASUREMENT_ID', {
            page_title: document.title,
            page_location: window.location.href
        });
    }
    
    // Track important user interactions
    trackUserInteractions();
}

// Track User Interactions for SEO
function trackUserInteractions() {
    // Track phone calls
    const callButtons = document.querySelectorAll('a[href^="tel:"]');
    callButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (typeof gtag !== 'undefined') {
                gtag('event', 'phone_call', {
                    event_category: 'Contact',
                    event_label: 'Phone Call Click',
                    value: 1
                });
            }
            
            // Store in localStorage for tracking
            localStorage.setItem('last_interaction', JSON.stringify({
                type: 'phone_call',
                timestamp: new Date().toISOString(),
                phone: '0524728886'
            }));
        });
    });
    
    // Track WhatsApp clicks
    const whatsappButtons = document.querySelectorAll('a[href*="wa.me"]');
    whatsappButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (typeof gtag !== 'undefined') {
                gtag('event', 'whatsapp_click', {
                    event_category: 'Contact',
                    event_label: 'WhatsApp Click',
                    value: 1
                });
            }
            
            localStorage.setItem('last_interaction', JSON.stringify({
                type: 'whatsapp',
                timestamp: new Date().toISOString(),
                phone: '971524728886'
            }));
        });
    });
}

// Call Tracking
function initializeCallTracking() {
    const phoneNumber = '0524728886';
    
    // Add click-to-call functionality
    document.body.addEventListener('click', function(e) {
        if (e.target.closest('a[href^="tel:"]')) {
            const button = e.target.closest('a[href^="tel:"]');
            
            // Show confirmation for mobile users
            if (window.innerWidth <= 768) {
                showCallConfirmation(phoneNumber);
            }
        }
    });
}

// Show call confirmation dialog
function showCallConfirmation(phoneNumber) {
    const modal = createModal(`
        <div style="text-align: center; padding: 2rem;">
            <i class="fas fa-phone" style="font-size: 3rem; color: #ff6b35; margin-bottom: 1rem;"></i>
            <h3 style="margin-bottom: 1rem;">Call Dubai Recovery Services</h3>
            <p style="font-size: 1.2rem; font-weight: bold; margin-bottom: 2rem;">${phoneNumber}</p>
            <div style="display: flex; gap: 1rem; justify-content: center;">
                <button onclick="window.location.href='tel:+971524728886'" style="background: #ff6b35; color: white; border: none; padding: 12px 24px; border-radius: 8px; font-weight: bold;">Call Now</button>
                <button onclick="closeModal()" style="background: #6b7280; color: white; border: none; padding: 12px 24px; border-radius: 8px;">Cancel</button>
            </div>
        </div>
    `);
}

// WhatsApp Integration
function initializeWhatsAppIntegration() {
    // Add dynamic WhatsApp messages based on page section
    const whatsappButtons = document.querySelectorAll('a[href*="wa.me"]');
    
    whatsappButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const section = getCurrentSection();
            let message = getWhatsAppMessage(section);
            
            const whatsappUrl = `https://wa.me/971524728886?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    });
}

// Get current section user is viewing
function getCurrentSection() {
    const sections = ['hero', 'services', 'areas', 'contact'];
    const scrollPosition = window.scrollY + window.innerHeight / 2;
    
    for (let section of sections) {
        const element = document.getElementById(section);
        if (element) {
            const elementTop = element.offsetTop;
            const elementBottom = elementTop + element.offsetHeight;
            
            if (scrollPosition >= elementTop && scrollPosition <= elementBottom) {
                return section;
            }
        }
    }
    
    return 'hero';
}

// Get appropriate WhatsApp message based on section
function getWhatsAppMessage(section) {
    const messages = {
        hero: "Hi! I need emergency towing service in Dubai. Please help me with vehicle recovery.",
        services: "Hello! I'd like to know more about your towing services. Can you help me with flatbed towing?",
        areas: "Hi! Do you provide towing services in my area of Dubai? I need vehicle recovery assistance.",
        contact: "Hello! I need to contact you regarding towing services in Dubai. Can you assist me?"
    };
    
    return messages[section] || messages.hero;
}

// Page Load Animations
function initializeAnimations() {
    // Intersection Observer for animations
    const animatedElements = document.querySelectorAll('.service-card, .feature-item, .contact-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '50px'
    });
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Create Modal
function createModal(content) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        border-radius: 16px;
        max-width: 400px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        animation: slideIn 0.3s ease;
    `;
    
    modalContent.innerHTML = content;
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    // Close modal when clicking overlay
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    return modal;
}

// Close Modal
function closeModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
    
    @keyframes slideIn {
        from { transform: translateY(-50px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
    
    .header.scrolled {
        background: rgba(30, 64, 175, 0.95);
        backdrop-filter: blur(20px);
    }
    
    .header.hidden {
        transform: translateY(-100%);
    }
    
    .nav-links.active {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: rgba(30, 64, 175, 0.98);
        padding: 2rem;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        backdrop-filter: blur(20px);
    }
    
    .mobile-menu-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .mobile-menu-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .mobile-menu-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
    
    body.menu-open {
        overflow: hidden;
    }
    
    @media (max-width: 1024px) {
        .nav-links {
            display: none;
        }
        
        .nav-links.active {
            display: flex !important;
        }
    }
`;

document.head.appendChild(style);

// Emergency Service Banner (optional)
function showEmergencyBanner() {
    const banner = document.createElement('div');
    banner.style.cssText = `
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        background: linear-gradient(135deg, #ff6b35 0%, #f56500 100%);
        color: white;
        padding: 1rem;
        text-align: center;
        z-index: 999;
        transform: translateY(100%);
        transition: transform 0.5s ease;
    `;
    
    banner.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: center; gap: 1rem; flex-wrap: wrap;">
            <span style="font-weight: bold;">🚨 24/7 Emergency Towing Available</span>
            <a href="tel:+971524728886" style="background: white; color: #ff6b35; padding: 8px 16px; border-radius: 6px; text-decoration: none; font-weight: bold;">Call: 0524728886</a>
            <button onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; color: white; font-size: 1.2rem; cursor: pointer;">✕</button>
        </div>
    `;
    
    document.body.appendChild(banner);
    
    // Show banner after 3 seconds
    setTimeout(() => {
        banner.style.transform = 'translateY(0)';
    }, 3000);
    
    // Auto hide after 10 seconds
    setTimeout(() => {
        if (banner.parentElement) {
            banner.style.transform = 'translateY(100%)';
            setTimeout(() => banner.remove(), 500);
        }
    }, 13000);
}

// Initialize emergency banner on page load
setTimeout(showEmergencyBanner, 2000);

// Service Worker Registration (for PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Export functions for testing
window.DubaiRecoveryServices = {
    initializeWebsite,
    createModal,
    closeModal,
    sendWhatsAppMessage,
    getWhatsAppMessage,
    validateContactForm
};