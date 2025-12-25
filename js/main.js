document.addEventListener('DOMContentLoaded', () => {
    // Hero Slider Implementation
    const heroImage = document.querySelector('.hero-image');
    const dots = document.querySelectorAll('.hero-slider-dots .dot');
    
    // Safety check for hero elements
    if (heroImage && dots.length > 0) {
        const slides = [
            'assets/hero-bg.jpg',
            'assets/car-1.jpg',
            'assets/car-2.jpg',
            'assets/hero-bg.jpg' 
        ];

        let currentSlide = 0;
        const slideInterval = 5000; 

        function updateSlide(index) {
            heroImage.style.opacity = '0';
            
            setTimeout(() => {
                heroImage.src = slides[index];
                heroImage.onload = () => {
                    heroImage.style.opacity = '1';
                };
                setTimeout(() => { heroImage.style.opacity = '1'; }, 50);
            }, 200); 

            dots.forEach(dot => dot.classList.remove('active'));
            dots[index].classList.add('active');

            currentSlide = index;
        }

        function nextSlide() {
            let next = (currentSlide + 1) % slides.length;
            updateSlide(next);
        }

        let slideTimer = setInterval(nextSlide, slideInterval);

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                clearInterval(slideTimer); 
                updateSlide(index);
                slideTimer = setInterval(nextSlide, slideInterval); 
            });
        });

        heroImage.style.transition = 'opacity 0.5s ease-in-out';
    }

    // Top Features Filtering Logic
    const filterButtons = document.querySelectorAll('.filter-btn');
    const carCards = document.querySelectorAll('.car-card');

    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                button.classList.add('active');

                const filterValue = button.getAttribute('data-filter');

                carCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    
                    if (filterValue === 'all' || filterValue === category) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                    }
                });
            });
        });
    }

    // Stats Counter Animation
    const statsSection = document.querySelector('#stats-section');
    const statNumbers = document.querySelectorAll('.stat-number');
    let started = false; 

    if (statsSection && statNumbers.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !started) {
                    statNumbers.forEach(num => startCount(num));
                    started = true;
                }
            });
        }, { threshold: 0.5 }); 

        observer.observe(statsSection);
    }

    function startCount(el) {
        const target = parseInt(el.getAttribute('data-target'));
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 2000; 
        const step = 20; 
        const increment = target / (duration / step);
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                el.innerText = target + suffix;
                clearInterval(timer);
            } else {
                el.innerText = Math.ceil(current) + suffix;
            }
        }, step);
    }

    // Scroll Spy for Navigation Active State
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section, footer'); // Include footer

    function changeActiveNav() {
        let index = sections.length;

        // Decrease index until the current scroll position is less than the section offset
        // Added offset of 150px to trigger earlier
        while(--index && window.scrollY + 150 < sections[index].offsetTop) {}
        
        navLinks.forEach((link) => link.classList.remove('active'));
        
        if (index >= 0 && sections[index]) {
            const currentId = sections[index].getAttribute('id');
            // Select link that links to this id
            const activeLink = document.querySelector(`.nav-link[href="#${currentId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    }

    // Add click event to update active state immediately
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Short timeout to allow scroll to start, but click gives immediate feedback
            navLinks.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });

    window.addEventListener('scroll', changeActiveNav);
    
    // Initial call
    changeActiveNav();
});
