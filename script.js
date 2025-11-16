// Custom JavaScript for Real Estate Landing Page

// Initialize tooltips
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Bootstrap tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl)
    })
    
    // Form submission handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitContactForm();
        });
    }
    
    // Newsletter form handling
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitNewsletterForm();
        });
    }
    
    // Add animation to elements when they come into view
    animateOnScroll();
    
    // Add smooth scrolling for all anchor links
    addSmoothScrolling();
});

// Handle contact form submission
function submitContactForm() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Simple validation
    if (!name || !email || !message) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // In a real application, you would send this data to a server
    console.log('Contact Form Submission:', { name, email, message });
    
    // Show success message
    alert('Thank you for your message! Our real estate experts will contact you soon.');
    
    // Reset form
    document.getElementById('contactForm').reset();
}

// Handle newsletter form submission
function submitNewsletterForm() {
    const emailInput = document.querySelector('#newsletterForm input[type="email"]');
    const email = emailInput.value;
    
    // Simple validation
    if (!email) {
        alert('Please enter your email address.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // In a real application, you would send this data to a server
    console.log('Newsletter Subscription:', { email });
    
    // Show success message
    alert('Thank you for subscribing to our newsletter! You will receive our latest property listings and market updates.');
    
    // Reset form
    document.getElementById('newsletterForm').reset();
}

// Add animation when elements come into view
function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fadeInUp');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe elements with animation
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
    
    document.querySelectorAll('.card').forEach(card => {
        observer.observe(card);
    });
}

// Add smooth scrolling for anchor links
function addSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Function to scroll to a specific section
function scrollToSection(sectionId) {
    const target = document.getElementById(sectionId);
    if (target) {
        window.scrollTo({
            top: target.offsetTop - 70,
            behavior: 'smooth'
        });
    }
}

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Add scrolled class for navbar styling
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        navbar.classList.add('navbar-transition');
    }
});

// Add CSS for navbar transition effect
const style = document.createElement('style');
style.innerHTML = `
    .navbar-transition {
        transition: all 0.3s ease;
    }
    
    .navbar.scrolled {
        background-color: rgba(10, 37, 64, 1) !important;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }
`;
document.head.appendChild(style);