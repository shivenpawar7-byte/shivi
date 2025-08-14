// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initializeHeader();
    initializeScrollAnimations();
    initializeMobileMenu();
    initializeButtons();
    initializeFloatingElements();
    initializeTestimonials();
    initializePricingCards();
    initializePreviewModal();
    initializeFormValidation();
});

// Header functionality
function initializeHeader() {
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        // Add/remove scrolled class for styling
        if (currentScrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Hide/show header based on scroll direction
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }

        lastScrollY = currentScrollY;
    });

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Mobile menu functionality
function initializeMobileMenu() {
    // Create mobile menu toggle button
    const nav = document.querySelector('.nav');
    const navLinks = document.querySelector('.nav-links');
    
    // Create hamburger menu button
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.className = 'mobile-menu-btn';
    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    mobileMenuBtn.setAttribute('aria-label', 'Toggle mobile menu');
    
    // Insert mobile menu button
    nav.insertBefore(mobileMenuBtn, navLinks);
    
    // Toggle mobile menu
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-open');
        const icon = mobileMenuBtn.querySelector('i');
        
        if (navLinks.classList.contains('mobile-open')) {
            icon.className = 'fas fa-times';
        } else {
            icon.className = 'fas fa-bars';
        }
    });

    // Close mobile menu when clicking on links
    const mobileLinks = navLinks.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('mobile-open');
            mobileMenuBtn.querySelector('i').className = 'fas fa-bars';
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && navLinks.classList.contains('mobile-open')) {
            navLinks.classList.remove('mobile-open');
            mobileMenuBtn.querySelector('i').className = 'fas fa-bars';
        }
    });
}

// Scroll animations
function initializeScrollAnimations() {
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
    const animatedElements = document.querySelectorAll(
        '.feature-card, .chapter-item, .testimonial-card, .pricing-card, .section-title'
    );
    
    animatedElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });

    // Animated counters for stats
    const statNumbers = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });
}

// Counter animation
function animateCounter(element) {
    const text = element.textContent;
    const number = parseFloat(text.replace(/[^\d.]/g, ''));
    const suffix = text.replace(/[\d.]/g, '');
    
    let current = 0;
    const increment = number / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= number) {
            current = number;
            clearInterval(timer);
        }
        
        if (text.includes('.')) {
            element.textContent = current.toFixed(1) + suffix;
        } else {
            element.textContent = Math.floor(current).toLocaleString() + suffix;
        }
    }, 20);
}

// Button interactions
function initializeButtons() {
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Purchase button functionality
    const purchaseButtons = document.querySelectorAll('.btn-primary');
    purchaseButtons.forEach(button => {
        button.addEventListener('click', handlePurchase);
    });

    // Preview button functionality
    const previewButtons = document.querySelectorAll('.btn-secondary, .btn-outline');
    previewButtons.forEach(button => {
        if (button.textContent.includes('Preview') || button.textContent.includes('Read')) {
            button.addEventListener('click', openPreviewModal);
        }
    });
}

// Purchase handling
function handlePurchase(e) {
    e.preventDefault();
    
    const button = e.currentTarget;
    const originalText = button.innerHTML;
    
    // Show loading state
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    button.disabled = true;
    
    // Simulate purchase process
    setTimeout(() => {
        // Show success state
        button.innerHTML = '<i class="fas fa-check"></i> Purchase Successful!';
        button.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        
        // Show thank you modal
        showThankYouModal();
        
        // Reset button after 3 seconds
        setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
            button.style.background = '';
        }, 3000);
    }, 2000);
}

// Thank you modal
function showThankYouModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <i class="fas fa-check-circle" style="color: #10b981; font-size: 3rem;"></i>
                <h2>Thank You for Your Purchase!</h2>
            </div>
            <div class="modal-body">
                <p>Your e-book download will begin shortly. Check your email for the download link and additional resources.</p>
                <div class="download-progress">
                    <div class="progress-bar">
                        <div class="progress-fill"></div>
                    </div>
                    <p class="progress-text">Preparing your download...</p>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-primary" onclick="closeThankYouModal()">
                    <i class="fas fa-download"></i> Start Download
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Animate progress bar
    setTimeout(() => {
        const progressFill = modal.querySelector('.progress-fill');
        progressFill.style.width = '100%';
    }, 500);
    
    // Auto close after 5 seconds
    setTimeout(() => {
        closeThankYouModal();
    }, 5000);
}

function closeThankYouModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        modal.remove();
    }
}

// Preview modal
function initializePreviewModal() {
    // Create modal HTML
    const modalHTML = `
        <div id="preview-modal" class="modal-overlay" style="display: none;">
            <div class="modal-content preview-modal">
                <div class="modal-header">
                    <h2>E-book Preview</h2>
                    <button class="modal-close" onclick="closePreviewModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="preview-reader">
                        <div class="reader-page">
                            <h3>Chapter 1: The Foundation of Success</h3>
                            <p>Success isn't just about working harder; it's about working smarter and developing the right mindset. In this comprehensive guide, you'll discover the fundamental principles that separate achievers from dreamers.</p>
                            
                            <h4>The Success Mindset</h4>
                            <p>Your mindset is the foundation upon which all success is built. It's not just about positive thinking—it's about developing a growth-oriented perspective that sees challenges as opportunities and failures as learning experiences.</p>
                            
                            <blockquote>
                                "The only impossible journey is the one you never begin." - Tony Robbins
                            </blockquote>
                            
                            <p>Throughout this chapter, we'll explore:</p>
                            <ul>
                                <li>The psychology of successful people</li>
                                <li>How to overcome limiting beliefs</li>
                                <li>Practical exercises for mindset transformation</li>
                                <li>Case studies of remarkable success stories</li>
                            </ul>
                            
                            <p class="preview-note">This is just a sample of what awaits you in the complete e-book. Continue reading to unlock your full potential!</p>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-outline" onclick="closePreviewModal()">Close Preview</button>
                    <button class="btn btn-primary" onclick="handlePurchase(event)">
                        <i class="fas fa-shopping-cart"></i> Purchase Full E-book
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function openPreviewModal(e) {
    e.preventDefault();
    const modal = document.getElementById('preview-modal');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Animate modal in
    setTimeout(() => {
        modal.querySelector('.modal-content').style.transform = 'scale(1)';
        modal.querySelector('.modal-content').style.opacity = '1';
    }, 10);
}

function closePreviewModal() {
    const modal = document.getElementById('preview-modal');
    modal.style.display = 'none';
    document.body.style.overflow = '';
}

// Floating elements animation
function initializeFloatingElements() {
    const floatingElements = document.querySelectorAll('.floating-element');
    
    floatingElements.forEach((element, index) => {
        // Add random movement
        setInterval(() => {
            const randomX = (Math.random() - 0.5) * 20;
            const randomY = (Math.random() - 0.5) * 20;
            
            element.style.transform = `translate(${randomX}px, ${randomY}px)`;
        }, 3000 + index * 1000);
    });
}

// Testimonials functionality
function initializeTestimonials() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    // Add hover effects for testimonials
    testimonialCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(-4px) scale(1)';
        });
    });
}

// Pricing cards functionality
function initializePricingCards() {
    const pricingCards = document.querySelectorAll('.pricing-card');
    
    pricingCards.forEach(card => {
        const button = card.querySelector('.btn');
        
        // Add click tracking
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            const planName = card.querySelector('h3').textContent;
            const price = card.querySelector('.amount').textContent;
            
            console.log(`Selected plan: ${planName} - $${price}`);
            
            // Simulate plan selection
            showPlanSelection(planName, price);
        });
    });
}

// Plan selection
function showPlanSelection(planName, price) {
    // Remove previous selections
    document.querySelectorAll('.pricing-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Add selection to clicked card
    event.target.closest('.pricing-card').classList.add('selected');
    
    // Show confirmation
    const confirmation = document.createElement('div');
    confirmation.className = 'plan-confirmation';
    confirmation.innerHTML = `
        <div class="confirmation-content">
            <i class="fas fa-check-circle"></i>
            <span>Selected: ${planName} Plan - $${price}</span>
        </div>
    `;
    
    document.body.appendChild(confirmation);
    
    // Remove confirmation after 3 seconds
    setTimeout(() => {
        confirmation.remove();
    }, 3000);
}

// Form validation (for potential contact forms)
function initializeFormValidation() {
    // Email validation
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Add validation to any email inputs
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('blur', (e) => {
            const email = e.target.value;
            const isValid = validateEmail(email);
            
            if (email && !isValid) {
                e.target.classList.add('invalid');
                showFieldError(e.target, 'Please enter a valid email address');
            } else {
                e.target.classList.remove('invalid');
                hideFieldError(e.target);
            }
        });
    });
}

function showFieldError(field, message) {
    hideFieldError(field); // Remove any existing error
    
    const error = document.createElement('div');
    error.className = 'field-error';
    error.textContent = message;
    
    field.parentNode.insertBefore(error, field.nextSibling);
}

function hideFieldError(field) {
    const error = field.parentNode.querySelector('.field-error');
    if (error) {
        error.remove();
    }
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    // Close modals with Escape key
    if (e.key === 'Escape') {
        closePreviewModal();
        closeThankYouModal();
    }
    
    // Navigate through buttons with Tab
    if (e.key === 'Tab') {
        // Ensure proper focus indicators
        const focusedElement = document.activeElement;
        if (focusedElement.classList.contains('btn')) {
            focusedElement.style.outline = '2px solid var(--primary-color)';
            focusedElement.style.outlineOffset = '2px';
        }
    }
});

// Performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimize scroll events
const optimizedScrollHandler = debounce((e) => {
    // Any additional scroll handling can go here
}, 16); // ~60fps

window.addEventListener('scroll', optimizedScrollHandler);

// Add CSS for animations and effects
const additionalStyles = `
<style>
.animate-on-scroll {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s ease-out;
}

.animate-in {
    opacity: 1;
    transform: translateY(0);
}

.ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    pointer-events: none;
    animation: ripple-animation 0.6s ease-out;
}

@keyframes ripple-animation {
    0% {
        transform: scale(0);
        opacity: 1;
    }
    100% {
        transform: scale(1);
        opacity: 0;
    }
}

.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2000;
    backdrop-filter: blur(5px);
}

.modal-content {
    background: white;
    border-radius: var(--radius-2xl);
    max-width: 90vw;
    max-height: 90vh;
    overflow-y: auto;
    transform: scale(0.9);
    opacity: 0;
    transition: all 0.3s ease-out;
}

.preview-modal {
    width: 800px;
}

.modal-header {
    padding: var(--spacing-6);
    border-bottom: 1px solid var(--gray-200);
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.modal-close {
    background: none;
    border: none;
    font-size: var(--font-size-xl);
    cursor: pointer;
    color: var(--gray-500);
    padding: var(--spacing-2);
    border-radius: 50%;
    transition: var(--transition-base);
}

.modal-close:hover {
    background: var(--gray-100);
    color: var(--gray-700);
}

.modal-body {
    padding: var(--spacing-6);
}

.modal-footer {
    padding: var(--spacing-6);
    border-top: 1px solid var(--gray-200);
    display: flex;
    gap: var(--spacing-4);
    justify-content: flex-end;
}

.preview-reader {
    font-family: Georgia, serif;
    line-height: 1.8;
    color: var(--gray-800);
}

.reader-page h3 {
    color: var(--primary-color);
    margin-bottom: var(--spacing-6);
}

.reader-page h4 {
    margin: var(--spacing-6) 0 var(--spacing-3);
    color: var(--gray-900);
}

.reader-page blockquote {
    background: var(--gray-50);
    border-left: 4px solid var(--primary-color);
    padding: var(--spacing-4);
    margin: var(--spacing-6) 0;
    font-style: italic;
}

.reader-page ul {
    margin: var(--spacing-4) 0;
    padding-left: var(--spacing-6);
}

.reader-page li {
    margin-bottom: var(--spacing-2);
}

.preview-note {
    background: linear-gradient(135deg, var(--primary-color), var(--primary-light));
    color: white;
    padding: var(--spacing-4);
    border-radius: var(--radius-lg);
    text-align: center;
    font-weight: 500;
    margin-top: var(--spacing-8);
}

.download-progress {
    margin: var(--spacing-6) 0;
}

.progress-bar {
    width: 100%;
    height: 8px;
    background: var(--gray-200);
    border-radius: var(--radius-lg);
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
    width: 0%;
    transition: width 3s ease-out;
}

.progress-text {
    text-align: center;
    margin-top: var(--spacing-3);
    color: var(--gray-600);
}

.mobile-menu-btn {
    display: none;
    background: none;
    border: none;
    font-size: var(--font-size-xl);
    color: var(--primary-color);
    cursor: pointer;
    padding: var(--spacing-2);
}

.plan-confirmation {
    position: fixed;
    top: 100px;
    right: var(--spacing-6);
    background: var(--success-color);
    color: white;
    padding: var(--spacing-4) var(--spacing-6);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-lg);
    z-index: 1500;
    animation: slideInRight 0.3s ease-out;
}

@keyframes slideInRight {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

.confirmation-content {
    display: flex;
    align-items: center;
    gap: var(--spacing-3);
}

.pricing-card.selected {
    border-color: var(--success-color);
    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
}

.field-error {
    color: var(--danger-color);
    font-size: var(--font-size-sm);
    margin-top: var(--spacing-1);
}

input.invalid {
    border-color: var(--danger-color);
}

@media (max-width: 768px) {
    .mobile-menu-btn {
        display: block;
    }
    
    .nav-links {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        flex-direction: column;
        padding: var(--spacing-4);
        box-shadow: var(--shadow-lg);
        transform: translateY(-100%);
        opacity: 0;
        visibility: hidden;
        transition: all var(--transition-base);
    }
    
    .nav-links.mobile-open {
        transform: translateY(0);
        opacity: 1;
        visibility: visible;
    }
    
    .modal-content {
        margin: var(--spacing-4);
        width: calc(100% - 2rem);
    }
    
    .preview-modal {
        width: 100%;
    }
    
    .modal-footer {
        flex-direction: column;
    }
}
</style>
`;

// Add the additional styles to the document
document.head.insertAdjacentHTML('beforeend', additionalStyles);