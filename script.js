
// =================================
// GROWTHPILOT - JAVASCRIPT
// =================================

// 1. Scroll reveal animation

const revealElements = document.querySelectorAll(
    '.service-card, .about, .portfolio-card, .contact'
);

revealElements.forEach(element => {
    element.classList.add('reveal');
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});


// 2. Navigation link interactions

const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.forEach(item => item.classList.remove('active-link'));
        link.classList.add('active-link');
    });
});


// 3. Dynamic copyright year

const footerText = document.querySelector('footer p');

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} GrowthPilot. Built for growth.`;
}

console.log("GrowthPilot website initialized successfully!");
