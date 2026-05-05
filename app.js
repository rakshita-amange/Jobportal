// Shared Logic for CareerHub

document.addEventListener('DOMContentLoaded', () => {
    console.log('CareerHub Initialized');

    // Add fade-in animation to all main elements
    const mainContent = document.querySelector('main');
    if (mainContent) {
        mainContent.classList.add('fade-in');
    }

    // Navbar Scroll Effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(15, 23, 42, 0.95)';
            nav.style.padding = '1rem 5%';
        } else {
            nav.style.background = 'rgba(15, 23, 42, 0.8)';
            nav.style.padding = '1.5rem 5%';
        }
    });

    // Handle Checkbox Progress (Simplified for Demo)
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(cb => {
        cb.addEventListener('change', () => {
            updateProgress();
        });
    });

    function updateProgress() {
        const total = checkboxes.length;
        if (total === 0) return;
        const checked = document.querySelectorAll('input[type="checkbox"]:checked').length;
        const percent = (checked / total) * 100;
        
        const fill = document.querySelector('.progress-fill');
        if (fill) {
            fill.style.width = percent + '%';
        }
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
