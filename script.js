document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            // Optional: Implement mobile menu dropdown logic here
            console.log('Mobile menu clicked');
        });
    }

    // Tabs functionality (Trending Now)
    const tabButtons = document.querySelectorAll('.tabs .tab');
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from siblings
            const parent = button.parentElement;
            parent.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            // Add active class to clicked
            button.classList.add('active');
        });
    });

    // Mobile Categories functionality
    const catPills = document.querySelectorAll('.mobile-categories .cat-pill');
    catPills.forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('.mobile-categories .cat-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
        });
    });
});
