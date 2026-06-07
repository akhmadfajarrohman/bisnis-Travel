/**
 * Jelajah Kita Travel - Landing Page Interactive Script
 * Built for MANOVA TECH Portfolio Showcase
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. HEADER SCROLL EFFECT & ACTIVE NAVIGATION LINK HIGHLIGHTER
    // ==========================================================================
    const header = document.querySelector('.main-header');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const handleScroll = () => {
        // Toggle sticky header class
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Highlight active navigation link on scroll
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial run on page load

    // ==========================================================================
    // 2. MOBILE HAMBURGER MENU DRAWERS
    // ==========================================================================
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking nav links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // ==========================================================================
    // 3. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target); // Stop observing after animate
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback for older browsers
        revealElements.forEach(el => el.classList.add('revealed'));
    }

    // ==========================================================================
    // 4. ITINERARY TAB INTERACTIVE NAVIGATION
    // ==========================================================================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active status from current active tab and panel
            document.querySelector('.tab-btn.active').classList.remove('active');
            document.querySelector('.tab-panel.active').classList.remove('active');

            // Set clicked button to active
            btn.classList.add('active');

            // Find target panel and make active
            const targetId = btn.getAttribute('data-tab');
            const targetPanel = document.getElementById(targetId);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });

    // ==========================================================================
    // 5. PHOTO GALLERY LIGHTBOX SYSTEM
    // ==========================================================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('galleryLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.querySelector('.lightbox-close');

    if (galleryItems.length > 0 && lightbox) {
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const img = item.querySelector('.gallery-img');
                const captionText = item.querySelector('.gallery-info h3').textContent + ' - ' + item.querySelector('.gallery-info p').textContent;
                
                lightbox.style.display = 'block';
                lightboxImg.src = img.src;
                lightboxCaption.textContent = captionText;
                document.body.style.overflow = 'hidden'; // Disable page scrolling
            });
        });

        const closeLightbox = () => {
            lightbox.style.display = 'none';
            lightboxImg.src = '';
            lightboxCaption.textContent = '';
            document.body.style.overflow = 'auto'; // Enable page scrolling
        };

        lightboxClose.addEventListener('click', closeLightbox);
        
        // Close when clicking background mask
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.style.display === 'block') {
                closeLightbox();
            }
        });
    }

    // ==========================================================================
    // 6. TESTIMONIALS SLIDER / CAROUSEL
    // ==========================================================================
    const testiCards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.slider-dots .dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentIndex = 0;
    let autoSlideInterval;

    if (testiCards.length > 0) {
        const updateSlider = (index) => {
            // Remove active class from cards
            testiCards.forEach(card => card.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));

            currentIndex = index;
            testiCards[currentIndex].classList.add('active');
            dots[currentIndex].classList.add('active');
        };

        const nextSlide = () => {
            let nextIndex = (currentIndex + 1) % testiCards.length;
            updateSlider(nextIndex);
        };

        const prevSlide = () => {
            let prevIndex = (currentIndex - 1 + testiCards.length) % testiCards.length;
            updateSlider(prevIndex);
        };

        // Manual controls click
        if (nextBtn && prevBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                resetAutoSlide();
            });
            prevBtn.addEventListener('click', () => {
                prevSlide();
                resetAutoSlide();
            });
        }

        // Dots click
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const targetIdx = parseInt(dot.getAttribute('data-index'), 10);
                updateSlider(targetIdx);
                resetAutoSlide();
            });
        });

        // Autoplay Interval
        const startAutoSlide = () => {
            autoSlideInterval = setInterval(nextSlide, 5000); // Change slide every 5s
        };

        const resetAutoSlide = () => {
            clearInterval(autoSlideInterval);
            startAutoSlide();
        };

        startAutoSlide(); // Launch autoplay
    }

    // ==========================================================================
    // 7. INTERACTIVE ACCORDION (FAQ)
    // ==========================================================================
    const faqToggles = document.querySelectorAll('.faq-toggle');

    faqToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const faqItem = toggle.parentElement;
            const faqContent = faqItem.querySelector('.faq-content');
            const isActive = faqItem.classList.contains('active');

            // Close all other FAQs
            document.querySelectorAll('.faq-item.active').forEach(openItem => {
                if (openItem !== faqItem) {
                    openItem.classList.remove('active');
                    openItem.querySelector('.faq-content').style.maxHeight = '0';
                }
            });

            // Toggle active state
            if (isActive) {
                faqItem.classList.remove('active');
                faqContent.style.maxHeight = '0';
            } else {
                faqItem.classList.add('active');
                faqContent.style.maxHeight = faqContent.scrollHeight + 'px';
            }
        });
    });

    // ==========================================================================
    // 8. FLOATING WHATSAPP CHAT POPUP WIDGET
    // ==========================================================================
    const waWidget = document.getElementById('waWidget');
    const waPopup = document.getElementById('waPopup');
    const waToggleBtn = document.getElementById('waToggleBtn');
    const waCloseBtn = document.getElementById('waCloseBtn');
    const waTime = document.getElementById('waTime');

    if (waWidget && waPopup && waToggleBtn) {
        
        // Show current time in message bubble
        if (waTime) {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            waTime.textContent = `${hours}:${minutes}`;
        }

        // Toggle chat box display
        waToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            waPopup.classList.toggle('show');
            // Remove notification dot badge when popup is opened
            const badge = waToggleBtn.querySelector('.wa-badge-dot');
            if (badge) badge.style.display = 'none';
        });

        // Close chat box
        if (waCloseBtn) {
            waCloseBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                waPopup.classList.remove('show');
            });
        }

        // Close on outer click
        document.addEventListener('click', (e) => {
            if (!waWidget.contains(e.target)) {
                waPopup.classList.remove('show');
            }
        });

        // Auto trigger chat popup after delay to grab attention (wow factor)
        setTimeout(() => {
            const isPopupOpen = waPopup.classList.contains('show');
            if (!isPopupOpen) {
                waPopup.classList.add('show');
            }
        }, 6000); // Open automatically after 6 seconds
    }

});
