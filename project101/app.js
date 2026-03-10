document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '0';
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.padding = '0.5rem 0';
            navbar.style.boxShadow = 'none';
        }
    });

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('.nav-links a[href^="#"], .hero-actions a[href^="#"], .footer-links a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Adjust for fixed header
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Update active state
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                });
                if (this.classList.contains('nav-link') || this.parentElement.classList.contains('nav-links')) {
                    this.classList.add('active');
                }
            }
        });
    });

    // Mobile Menu Toggle (Basic representation)
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navActions = document.querySelector('.nav-actions');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            // Simple toggle for demo - in a real app would use a proper slide-out menu
            const isHidden = window.getComputedStyle(navLinks).display === 'none';
            if (isHidden) {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.right = '0';
                navLinks.style.background = 'white';
                navLinks.style.padding = '1rem';
                navLinks.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';

                navActions.style.display = 'flex';
                navActions.style.position = 'absolute';
                navActions.style.top = '100%';
                navActions.style.marginTop = '150px'; // hacky offset for demo
                navActions.style.left = '0';
                navActions.style.right = '0';
                navActions.style.background = 'white';
                navActions.style.padding = '1rem';
                navActions.style.justifyContent = 'center';
            } else {
                navLinks.style.display = '';
                navActions.style.display = '';
            }
        });
    }

    // Horizontal Scroll for Events
    const eventsGrid = document.getElementById('eventsGrid');
    const eventPrev = document.getElementById('eventPrev');
    const eventNext = document.getElementById('eventNext');

    if (eventsGrid && eventPrev && eventNext) {
        const scrollAmount = 350; // Width of card + gap

        eventNext.addEventListener('click', () => {
            eventsGrid.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });

        eventPrev.addEventListener('click', () => {
            eventsGrid.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });

        // Hide/show arrows based on scroll position
        const toggleArrows = () => {
            const isAtStart = eventsGrid.scrollLeft <= 5;
            const isAtEnd = eventsGrid.scrollLeft + eventsGrid.clientWidth >= eventsGrid.scrollWidth - 5;

            eventPrev.style.opacity = isAtStart ? '0.3' : '1';
            eventPrev.style.pointerEvents = isAtStart ? 'none' : 'auto';

            eventNext.style.opacity = isAtEnd ? '0.3' : '1';
            eventNext.style.pointerEvents = isAtEnd ? 'none' : 'auto';
        };

        eventsGrid.addEventListener('scroll', toggleArrows);
        window.addEventListener('resize', toggleArrows);
        toggleArrows(); // Initial check
    }
});
