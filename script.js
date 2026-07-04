/* ==========================================================================
   --- MOTOR ENGINE: OCEAN BURGER INTERACTIVE ROUTINES ---
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. MOBILE RESPONSIVE NAVIGATION OVERLAY ---
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const individualLinks = document.querySelectorAll('.nav-links a');

    if (mobileMenuToggle && navLinks) {
        // Toggle menu active state on click
        mobileMenuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuToggle.classList.toggle('open');
        });

        // Close menu panel immediately upon selecting any target internal link
        individualLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenuToggle.classList.remove('open');
            });
        });
    }


    // --- 2. CULINARY MENU MATRIX FILTERING ---
    const menuTabs = document.querySelectorAll('.menu-tab-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Manage UI Active state classes
            menuTabs.forEach(btn => btn.classList.remove('active'));
            tab.classList.add('active');

            const selectedCategory = tab.getAttribute('data-category');

            // Iterate cards and filter display visibility matrix
            menuCards.forEach(card => {
                const cardType = card.getAttribute('data-type');
                
                if (selectedCategory === 'all' || cardType === selectedCategory) {
                    // Re-inject layout matching CSS rules natively
                    card.style.display = '';
                    // Trigger minor timeout animation reveal sequence
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(15px)';
                    // Complete structural removal post fade transition duration
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });


    // --- 3. SCROLL REVEAL SCENERY LAYER (INTERSECTION OBSERVER) ---
    const animatedElements = document.querySelectorAll('.fade-in-element');

    const observerSettings = {
        root: null, // Relative to device viewport container limits
        threshold: 0.12, // Execute trigger callback when 12% item boundary registers visible
        rootMargin: '0px 0px -40px 0px' // Offset element bottom execution line slightly
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Cease processing element structural metrics to conserve memory footprint
                observer.unobserve(entry.target);
            }
        });
    }, observerSettings);

    animatedElements.forEach(element => {
        scrollObserver.observe(element);
    });


    // --- 4. HIGH-RESOLUTION INTERACTIVE LIGHTBOX SYSTEM ---
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxTargetImage = document.getElementById('lightboxTargetImage');
    const lightboxCloseButton = document.getElementById('lightboxClose');

    if (galleryItems.length > 0 && lightboxModal && lightboxTargetImage) {
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const embeddedImg = item.querySelector('img');
                if (embeddedImg) {
                    // Pull explicit image string properties onto target viewer tags
                    lightboxTargetImage.src = embeddedImg.src;
                    lightboxTargetImage.alt = embeddedImg.alt;
                    lightboxModal.classList.add('active');
                    document.body.style.overflow = 'hidden'; // Halt parent page trailing scroll
                }
            });
        });

        // Close functions
        const closeLightbox = () => {
            lightboxModal.classList.remove('active');
            document.body.style.overflow = ''; // Release parent scrolling restriction safely
            setTimeout(() => {
                lightboxTargetImage.src = ''; // Clean image path assets out of memory
            }, 400);
        };

        lightboxCloseButton.addEventListener('click', closeLightbox);

        // Close on black background mask area click
        lightboxModal.addEventListener('click', (event) => {
            if (event.target === lightboxModal) {
                closeLightbox();
            }
        });

        // Close modal gracefully on pressing ESC key
        window.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && lightboxModal.classList.contains('active')) {
                closeLightbox();
            }
        });
    }


    // --- 5. RESERVATION ENGINE DISPATCH ENGINE INTERCEPTION ---
    const reservationForm = document.getElementById('resForm');

    if (reservationForm) {
        reservationForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Halt native HTTP reload actions

            // Read layout data elements securely
            const clientName = document.getElementById('resName').value;
            const requestedDate = document.getElementById('resDate').value;
            const chosenTime = document.getElementById('resTime').value;
            const volumeGuests = document.getElementById('resGuests').value;

            // Generate clean feedback response message
            const confirmationMessage = `Thank you, ${clientName}.\nYour booking request for a table of ${volumeGuests} on ${requestedDate} at ${chosenTime} has been received.\nOur Concierge desk will email your table allocation within the hour.`;
            
            alert(confirmationMessage);
            
            // Clean interface parameters smoothly
            reservationForm.reset();
        });
    }
});