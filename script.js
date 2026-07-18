// ==================== HAMBURGER MENU ==================== 
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');

// Toggle hamburger menu
if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ==================== ACTIVE NAV LINK ==================== 
function setActiveNavLink() {
    function normalizePath(p) {
        if (!p) return 'index.html';
        // remove query/hash
        p = p.split('?')[0].split('#')[0];
        // treat root or trailing slash as index
        if (p === '/' || p === '') return 'index.html';
        const parts = p.split('/').filter(Boolean);
        return parts.length ? parts[parts.length - 1] : 'index.html';
    }

    const currentPage = normalizePath(window.location.pathname);

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href') || '';
        // skip anchors
        if (href.startsWith('#')) return;

        let resolvedPath = href;
        try {
            const urlObj = new URL(href, window.location.href);
            // Skip external links (different origin) so they don't match the site's pages
            if (urlObj.origin !== window.location.origin) return;
            resolvedPath = urlObj.pathname;
        } catch (e) {
            // keep href as-is
        }

        const linkPage = normalizePath(resolvedPath);
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });
}

setActiveNavLink();

// Immediate visual feedback: mark clicked nav link active while navigating
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        // don't prevent normal navigation; this just gives immediate feedback
    });
});

// ==================== SMOOTH SCROLLING ==================== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== EMAILJS INITIALIZATION ==================== 
// Initialize EmailJS with your public key
// Sign up at https://www.emailjs.com/ to get your keys
try {
    if (typeof emailjs !== 'undefined') {
        emailjs.init({
            publicKey: '01sn-v83Tbcx_hubo'
        });
    }
} catch (err) {
    console.warn('EmailJS not available:', err.message);
}

// ==================== FORM HANDLING ==================== 
const contactForm = document.getElementById('contactForm');
const TARGET_EMAIL = 'issadgroup@hotmail.com';

if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Get form values using the IDs that actually exist on the contact page
        const nameInput = document.getElementById('name') || document.getElementById('fullName');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject') || document.getElementById('serviceType');
        const messageInput = document.getElementById('message');
        const consentCheckbox = document.getElementById('consent');

        const name = (nameInput ? nameInput.value : '').trim();
        const email = (emailInput ? emailInput.value : '').trim();
        const serviceTypeInput = document.getElementById('serviceType');
        const subject = serviceTypeInput ? serviceTypeInput.value : (subjectInput ? subjectInput.value : '');
        const serviceTypeLabel = serviceTypeInput ? (serviceTypeInput.options[serviceTypeInput.selectedIndex]?.text || subject) : subject;
        const message = (messageInput ? messageInput.value : '').trim();
        const submittedAt = new Date().toLocaleString();
        const businessName = (document.getElementById('businessName')?.value || '').trim();
        const phone = (document.getElementById('phone')?.value || '').trim();
        const workPreferenceValue = contactForm.querySelector('input[name="workPreference"]:checked')?.value || '';
        const workPreference = workPreferenceValue === 'in-person' ? 'In-Person (Bolingbrook, IL Office)' : workPreferenceValue === 'virtual' ? 'Virtually (Secure Online Portal)' : '';
        const consent = consentCheckbox ? consentCheckbox.checked : true;
        const formDebug = document.getElementById('formDebug');

        if (formDebug) {
            formDebug.classList.remove('success', 'error');
            formDebug.textContent = '';
        }
        
        // Validation
        if (!name || !email || !subject || !message || (consentCheckbox && !consent)) {
            showFormMessage('Please fill in all required fields', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFormMessage('Please enter a valid email address', 'error');
            return;
        }

        // Email verification
        // const verifyEmail = async (email) => {
        //     const response = await fetch(`https://api.zerobounce.net/v2/validate?email=${email}&?api_key=2e4324d5179348ef8f1d6a6b12e3cdee`);
        //     const data = await response.json();
        //     return data.status === 'valid';
        // }
        // const isValid = await verifyEmail(email)
        // if (!isValid) {
        //     showFormMessage('This Email Address does not exist. Please enter a valid email', 'error')
        //     return;
        // }
        
        // Prepare for submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Send email using EmailJS
        // Template parameters - these will be inserted into your email template
        const fullMessage = `Full Name: ${name}\n` +
            (businessName ? `Business Name: ${businessName}\n` : '') +
            `Email: ${email}\n` +
            (phone ? `Phone Number: ${phone}\n` : '') +
            `Service Needed: ${serviceTypeLabel}\n` +
            (workPreference ? `Preferred Contact Method: ${workPreference}\n` : '') +
            `\nMessage / Details:\n${message}`;

        const templateParams = {
            from_name: name,
            from_email: TARGET_EMAIL,
            reply_to: email,
            sender_email: email,
            subject: subject,
            title: subject,
            time: submittedAt,
            name: name,
            email: email,
            message: fullMessage,
            to_email: TARGET_EMAIL,
            to: TARGET_EMAIL,
            recipient_email: TARGET_EMAIL
        };
        
        // Send the email
        // Replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with your actual EmailJS IDs
        if (typeof emailjs === 'undefined' || !emailjs.send) {
            console.error('EmailJS SDK is not loaded.');
            showFormMessage('Email service is unavailable right now. Please refresh the page or email us directly at info@issadsyphax.com', 'error');
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            return;
        }

        emailjs.send('service_y71c0v9', 'template_8981a74', templateParams)
            .then(function(response) {
                console.log('SUCCESS!', response.status, response.text);
                showFormMessage('Thank you! Your message has been sent successfully. We will contact you within 24 hours.', 'success');
                if (formDebug) {
                    const status = response && typeof response.status !== 'undefined' ? response.status : 'n/a';
                    const text = response && response.text ? response.text : 'OK';
                    const requestId = response && (response.id || response.requestId || response.request_id)
                        ? (response.id || response.requestId || response.request_id)
                        : 'n/a';
                    formDebug.classList.remove('error');
                    formDebug.classList.add('success');
                    formDebug.textContent = 'Delivery debug: status=' + status + ', text=' + text + ', requestId=' + requestId + ', time=' + new Date().toLocaleString();
                }
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, function(error) {
                console.error('FAILED...', error);
                showFormMessage('Sorry, there was an error sending your message. Please try again or email us directly at info@issadsyphax.com', 'error');
                if (formDebug) {
                    const status = error && typeof error.status !== 'undefined' ? error.status : 'n/a';
                    const text = error && (error.text || error.message) ? (error.text || error.message) : 'Unknown error';
                    const detailsStr = error && error.details ? String(error.details) : 'n/a';
                    formDebug.classList.remove('success');
                    formDebug.classList.add('error');
                    formDebug.textContent = 'Delivery debug: status=' + status + ', text=' + text + ', details=' + detailsStr + ', time=' + new Date().toLocaleString();
                }
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
    });
}

// Show form message
function showFormMessage(message, type) {
    const messageDiv = document.getElementById('formMessage');
    if (messageDiv) {
        messageDiv.textContent = message;
        messageDiv.className = `form-message ${type}`;
        
        // Auto-hide success message after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                messageDiv.classList.remove('success');
                messageDiv.textContent = '';
            }, 5000);
        }
    }
}

// ==================== SCROLL ANIMATIONS ==================== 
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply animation to cards and sections
document.querySelectorAll('.feature-card, .service-item, .testimonial, .stat-card, .credential-card, .expertise-item, .faq-item').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// ==================== MOBILE MENU CLOSE ON SCROLL ==================== 
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        clearTimeout(scrollTimeout);
    }
    
    scrollTimeout = setTimeout(() => {
        if (hamburger && hamburger.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }, 100);
});

// ==================== SCROLL TO TOP BUTTON ==================== 
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.id = 'scrollToTopBtn';
document.body.appendChild(scrollToTopBtn);

// Add styles for scroll-to-top button
const style = document.createElement('style');
style.textContent = `
    .scroll-to-top {
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: linear-gradient(135deg, #3498db, #2c3e50);
        color: white;
        border: none;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.5rem;
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 999;
        transition: all 0.3s ease;
        box-shadow: 0 5px 15px rgba(52, 152, 219, 0.4);
    }
    
    .scroll-to-top:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 25px rgba(52, 152, 219, 0.6);
    }
    
    .scroll-to-top.show {
        display: flex;
    }
    
    @media (max-width: 480px) {
        .scroll-to-top {
            width: 40px;
            height: 40px;
            bottom: 20px;
            right: 20px;
            font-size: 1.2rem;
        }
    }
`;
document.head.appendChild(style);

// Show/hide scroll to top button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
});

// Scroll to top on click
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== FAQ TOGGLE ==================== 
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const title = item.querySelector('h3');
    const content = item.querySelector('p');
    
    if (title && content) {
        title.style.cursor = 'pointer';
        title.style.userSelect = 'none';
        
        // Initially hide content
        let isOpen = false;
        content.style.maxHeight = 'none';
        
        title.addEventListener('click', () => {
            isOpen = !isOpen;
            
            if (isOpen) {
                // The content is visible by default, so we don't need to do anything
                item.style.backgroundColor = '#e8f4f8';
            } else {
                item.style.backgroundColor = '';
            }
        });
    }
});

// ==================== LAZY LOADING SIMULATION ==================== 
// Removed the global body opacity fade to prevent page flicker on navigation

// ==================== ANALYTICS PLACEHOLDER ==================== 
// Replace with your actual analytics code (Google Analytics, Mixpanel, etc.)
console.log('Website loaded successfully at:', new Date().toLocaleString());

// ==================== CONTACT SHORTCUTS ==================== 
// Add hover effects to quick contact buttons
const quickBtns = document.querySelectorAll('.quick-btn');
quickBtns.forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// ==================== FEATURE HIGHLIGHTING ==================== 
// Highlight features on scroll
const featureCards = document.querySelectorAll('.feature-card');
featureCards.forEach((card, index) => {
    card.style.setProperty('--delay', `${index * 0.1}s`);
});

// Add stagger animation
const featureStyle = document.createElement('style');
featureStyle.textContent = `
    .feature-card {
        animation: slideInUp 0.6s ease backwards;
        animation-delay: calc(var(--delay, 0s));
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(featureStyle);

// ==================== PERFORMANCE OPTIMIZATION ==================== 
// Debounce function for resize events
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

// Handle window resize with debounce
const handleResize = debounce(() => {
    setActiveNavLink();
}, 250);

window.addEventListener('resize', handleResize);

// ==================== INTUIT MODAL HANDLING ==================== 
const intuitLinkBtn = document.getElementById('intuitLinkBtn');
const instructionModal = document.getElementById('instructionModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalConfirmBtn = document.getElementById('modalConfirmBtn');
const modalCancelBtn = document.getElementById('modalCancelBtn');

// Open modal when clicking Intuit Link button
if (intuitLinkBtn) {
    intuitLinkBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
    });
}

// Open modal function
function openModal() {
    if (instructionModal) {
        instructionModal.classList.add('show');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
}

// Close modal function
function closeModal() {
    if (instructionModal) {
        instructionModal.classList.remove('show');
        document.body.style.overflow = 'auto'; // Restore scrolling
    }
}

// Close button click
if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
}

// Cancel button click
if (modalCancelBtn) {
    modalCancelBtn.addEventListener('click', closeModal);
}

// Proceed button click - only this redirects to Intuit
if (modalConfirmBtn) {
    modalConfirmBtn.addEventListener('click', () => {
        closeModal();
        window.open('https://www.intuit.com', '_blank', 'noopener,noreferrer');
    });
}

// Close modal when clicking outside
if (instructionModal) {
    instructionModal.addEventListener('click', (e) => {
        if (e.target === instructionModal) {
            closeModal();
        }
    });
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && instructionModal && instructionModal.classList.contains('show')) {
        closeModal();
    }
});

// Service steps now display descriptions inline with smaller font — no popups
