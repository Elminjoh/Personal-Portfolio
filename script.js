// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu functionality
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenu && navMenu) {
        mobileMenu.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Active navigation highlight
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');

    function highlightNav() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    function updateNavbar() {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    }

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.tech-item, .project-card, .contact-item');
    animateElements.forEach(el => {
        observer.observe(el);
    });

    // Typing effect for hero title
    function typeWriter(element, text, speed = 50) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // Project card hover effects
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        const overlay = card.querySelector('.project-overlay');
        const image = card.querySelector('.project-image img');
        
        card.addEventListener('mouseenter', () => {
            if (image) {
                image.style.transform = 'scale(1.1)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (image) {
                image.style.transform = 'scale(1)';
            }
        });
    });

    // Email functionality using EmailJS
    // Initialize EmailJS
    emailjs.init("tZZXaJBv1isRnAMYa"); // You'll need to replace this with your actual public key
    
    // Contact form handling
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');
    const submitBtn = document.getElementById('submit-btn');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(contactForm);
            const name = (formData.get('name') || '').trim();
            const email = (formData.get('email') || '').trim();
            const message = (formData.get('message') || '').trim();

            // Basic validation before sending
            if (!name || !email || !message) {
                showMessage('Please fill in your name, email and message.', 'error');
                return;
            }
            if (!isValidEmail(email)) {
                showMessage('Please enter a valid email address.', 'error');
                return;
            }

            // Show loading state
            submitBtn.classList.add('loading');
            formMessage.style.display = 'none';

            // Include several common EmailJS variable names so the template
            // populates correctly regardless of how it was set up.
            const templateParams = {
                from_name: name,
                from_email: email,
                name: name,
                email: email,
                reply_to: email,
                title: `New portfolio message from ${name}`,
                message: message,
                to_email: 'Elminjoh@gmail.com' // Your email address
            };

            // Send email using EmailJS
            emailjs.send('service_huqsnyl', 'template_m1hj00j', templateParams)
                .then(function(response) {
                    console.log('Email sent successfully:', response);
                    showMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
                    contactForm.reset();
                })
                .catch(function(error) {
                    console.error('Email sending failed:', error);
                    const detail = (error && (error.text || error.message)) ? ` (${error.text || error.message})` : '';
                    showMessage(`Failed to send message. Please email me directly at Elminjoh@gmail.com.${detail}`, 'error');
                })
                .finally(function() {
                    submitBtn.classList.remove('loading');
                });
        });
    }
    
    function showMessage(text, type) {
        formMessage.textContent = text;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }

    // Email validation
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Add notification styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            z-index: 1001;
            max-width: 400px;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            closeNotification(notification);
        });
        
        // Auto close after 5 seconds
        setTimeout(() => {
            closeNotification(notification);
        }, 5000);
    }

    function closeNotification(notification) {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }

    // Parallax effect for hero section
    function parallaxEffect() {
        const scrolled = window.pageYOffset;
        const heroImage = document.querySelector('.hero-image');
        
        if (heroImage && scrolled < window.innerHeight) {
            const rate = scrolled * -0.5;
            heroImage.style.transform = `translateY(${rate}px)`;
        }
    }

    // Tech stack item animations
    const techItems = document.querySelectorAll('.tech-item');
    techItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });

    // Project cards stagger animation
    const projectCardsAnim = document.querySelectorAll('.project-card');
    projectCardsAnim.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
    });

    // Scroll progress indicator
    function updateScrollProgress() {
        const scrollProgress = document.createElement('div');
        scrollProgress.id = 'scroll-progress';
        scrollProgress.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
            z-index: 1002;
            transition: width 0.1s ease;
        `;
        
        if (!document.getElementById('scroll-progress')) {
            document.body.appendChild(scrollProgress);
        }
        
        const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        document.getElementById('scroll-progress').style.width = scrolled + '%';
    }

    // Event listeners
    window.addEventListener('scroll', () => {
        highlightNav();
        updateNavbar();
        parallaxEffect();
        updateScrollProgress();
    });

    window.addEventListener('resize', () => {
        // Close mobile menu on resize
        if (window.innerWidth > 768) {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // Initialize functions
    highlightNav();
    updateNavbar();
    updateScrollProgress();

    // Add loading animation to images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.classList.add('loaded');
        });
        
        // If image is already loaded
        if (img.complete) {
            img.classList.add('loaded');
        }
    });

    // Add hover effect to social links
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.1)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Easter egg: Konami code
    let konamiCode = [];
    const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA
    
    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.keyCode);
        
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.length === konamiSequence.length && 
            konamiCode.every((code, index) => code === konamiSequence[index])) {
            showNotification('🎉 Konami Code activated! You found the easter egg!', 'success');
            
            // Add some fun animation
            document.body.style.animation = 'pulse 0.5s ease-in-out 3';
            
            setTimeout(() => {
                document.body.style.animation = '';
            }, 1500);
            
            konamiCode = [];
        }
    });

    console.log('Portfolio loaded successfully! 🚀');
});

// Lightbox gallery for featured projects
document.addEventListener('DOMContentLoaded', function() {
    const galleries = {
        elmiviceai: [
            { src: 'images/elmiviceai.jpg', caption: 'Admin dashboard — conversations, bookings and revenue at a glance' },
            { src: 'images/evai-branding.jpg', caption: 'Widget branding studio with a live chat preview' },
            { src: 'images/evai-chatbot.jpg', caption: 'The AI chatbot widget in action' },
            { src: 'images/evai-embed.jpg', caption: 'One-line embed code to add the chatbot to any website' }
        ],
        ballonrank: [
            { src: 'images/ballonrank-home.webp', caption: 'Landing page — fantasy football where every player is someone you actually play with' },
            { src: 'images/ballonrank-rules.webp', caption: 'Scoring rules — points depend on the position a player is picked in, with captains and auto-subs' },
            { src: 'images/ballonrank-signup.webp', caption: 'Sign-up creates the player profile that teammates pick from' },
            { src: 'images/ballonrank-mobile.webp', caption: 'Landing page on a phone' },
            { src: 'images/ballonrank-mobile-rules.webp', caption: 'Scoring rules on a phone' }
        ],
        cardealership: [
            { src: 'images/car-dealership.webp', caption: 'Home page with a quick search by make, body type and budget' },
            { src: 'images/car-dealership-search.webp', caption: 'Stock search with filters for make, budget, fuel, gearbox and features' },
            { src: 'images/car-dealership-booking.webp', caption: 'Booking a viewing or test drive — only free slots are shown' },
            { src: 'images/car-dealership-admin.webp', caption: 'Admin dashboard — stock value, leads, appointments and a 12-month sales chart' },
            { src: 'images/car-dealership-roles.webp', caption: 'Role-based admin — each member of staff only sees what they need' },
            { src: 'images/car-dealership-offer.webp', caption: 'Sell your car — the dealer\'s offer appears in the customer\'s account' }
        ],
        hairbooking: [
            { src: 'images/hair-booking.webp', caption: 'Home page — one of five colour palettes the owner can switch between' },
            { src: 'images/hair-booking-calendar.webp', caption: 'Booking calendar that only offers times where the whole appointment fits' },
            { src: 'images/hair-booking-confirm.webp', caption: 'Check and send — the slot is held as soon as the request is sent' },
            { src: 'images/hair-booking-admin.webp', caption: 'Admin dashboard — requests to confirm, today and the week ahead' },
            { src: 'images/hair-booking-email.webp', caption: 'Instant email to the stylist with confirm, WhatsApp and calendar buttons' },
            { src: 'images/hair-booking-mobile.webp', caption: 'The whole admin panel works on a phone' }
        ]
    };

    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;
    const imgEl = document.getElementById('lightbox-img');
    const captionEl = document.getElementById('lightbox-caption');
    const counterEl = document.getElementById('lightbox-counter');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    let currentSet = [];
    let currentIndex = 0;

    function render() {
        const item = currentSet[currentIndex];
        imgEl.src = item.src;
        imgEl.alt = item.caption;
        captionEl.textContent = item.caption;
        counterEl.textContent = `${currentIndex + 1} / ${currentSet.length}`;
    }

    function openGallery(key) {
        currentSet = galleries[key] || [];
        if (!currentSet.length) return;
        currentIndex = 0;
        render();
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeGallery() {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    function next() { currentIndex = (currentIndex + 1) % currentSet.length; render(); }
    function prev() { currentIndex = (currentIndex - 1 + currentSet.length) % currentSet.length; render(); }

    // Buttons that open a gallery
    document.querySelectorAll('.gallery-trigger').forEach(btn => {
        btn.addEventListener('click', () => openGallery(btn.getAttribute('data-gallery')));
    });

    // Clicking a featured project image also opens its gallery
    document.querySelectorAll('.project-card--featured').forEach(card => {
        const trigger = card.querySelector('.gallery-trigger');
        const img = card.querySelector('.project-image--tall img');
        if (trigger && img) {
            img.style.cursor = 'pointer';
            img.addEventListener('click', () => openGallery(trigger.getAttribute('data-gallery')));
        }
    });

    closeBtn.addEventListener('click', closeGallery);
    nextBtn.addEventListener('click', next);
    prevBtn.addEventListener('click', prev);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeGallery(); });
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') closeGallery();
        else if (e.key === 'ArrowRight') next();
        else if (e.key === 'ArrowLeft') prev();
    });
});