/* =========================================
   HORIZON CORE ENGINE
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initCustomCursor();
    initSmoothScroll();
    initParallax();
    initMobileMenu();
    initContactForm();
});

/* =========================================
   PRELOADER
   ========================================= */
function initPreloader() {
    const preloader = document.getElementById('preloader');

    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 1000);
        }, 1500); // Minimal delay for dramatic effect
    });
}

/* =========================================
   CUSTOM CURSOR
   ========================================= */
function initCustomCursor() {
    const cursor = document.querySelector('.cursor');
    const hoverTriggers = document.querySelectorAll('.hover-trigger, a, button, input');

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    hoverTriggers.forEach(trigger => {
        trigger.addEventListener('mouseenter', () => {
            cursor.classList.add('hovered');
        });
        trigger.addEventListener('mouseleave', () => {
            cursor.classList.remove('hovered');
        });
    });
}

/* =========================================
   SMOOTH SCROLL & PARALLAX
   ========================================= */
function initSmoothScroll() {
    // Basic Momentum Scrolling simulation for "Old Money" smooth feel
    const body = document.body;
    const main = document.querySelector('main');

    let sx = 0, // For scroll-x
        sy = 0; // For scroll-y
    let dx = sx,
        dy = sy;

    // We will stick to native smooth scroll behavior via CSS 'scroll-behavior: smooth'
    // for reliability without external libraries, but add parallax hooks here.

    window.addEventListener('scroll', () => {
        sy = window.scrollY;
        requestAnimationFrame(() => applyParallax(sy));
    });
}

function initParallax() {
    // Parallax logic
    // Elements to animate
    const heroBg = document.querySelector('.hero-bg');
    const heroTitle = document.querySelector('.hero-title');
    const searchBar = document.querySelector('.search-bar-container');
    const gridItems = document.querySelectorAll('.grid-item');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;

        // Hero Parallax
        if (heroBg && scrolled < window.innerHeight) {
            heroBg.style.transform = `scale(1.1) translateY(${scrolled * 0.5}px)`;
            heroTitle.style.transform = `translateY(${scrolled * 0.3}px)`;
            searchBar.style.transform = `translateX(-50%) translateY(${scrolled * -0.2}px)`; // Moves up slightly faster
        }

        // Fade in elements on scroll
        gridItems.forEach(item => {
            const itemTop = item.getBoundingClientRect().top;
            const triggerPoint = window.innerHeight * 0.8;

            if (itemTop < triggerPoint) {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }
        });
    });
}

function applyParallax(scrollY) {
    // Add any continuous loop logic here if needed
}

/* =========================================
   MOBILE MENU
   ========================================= */
function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');

    toggle.addEventListener('click', () => {
        nav.classList.toggle('active');

        if (nav.classList.contains('active')) {
            // Disable scroll
            document.body.style.overflow = 'hidden';
            toggle.style.zIndex = '100'; // Ensure toggle is above menu
        } else {
            // Enable scroll
            document.body.style.overflow = '';
        }
    });

    // Close menu when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/* =========================================
   CONTACT FORM HANDLER
   ========================================= */
function initContactForm() {
    const form = document.querySelector('.minimal-form');
    const btn = document.querySelector('.submit-btn');
    const input = form.querySelector('input');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (input.value.trim() === '') return;

        // Simulate sending
        const originalText = btn.innerText;
        btn.innerText = 'Enviando...';
        btn.style.opacity = '0.7';

        setTimeout(() => {
            btn.innerText = 'Convite Solicitado';
            btn.style.backgroundColor = '#D4AF37'; // Gold
            btn.style.color = '#050505'; // Black
            btn.style.borderColor = '#D4AF37';
            input.value = '';

            // Reset after a few seconds
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.backgroundColor = 'transparent';
                btn.style.color = '#D4AF37';
                btn.style.borderColor = '#D4AF37';
                btn.style.opacity = '1';
            }, 5000);
        }, 2000);
    });
}
