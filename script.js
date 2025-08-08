document.addEventListener('DOMContentLoaded', function() {
    // Change projects section background when interacting with projects
    const projectsSection = document.querySelector('.projects-section');
    const projectCards = document.querySelectorAll('.project-card');
    const viewDetailButtons = document.querySelectorAll('.view-details-btn');
    
    // Array of background color classes
    const bgColors = ['color-change-1', 'color-change-2', 'color-change-3'];
    
    // Add click event to project cards
    projectCards.forEach((card, index) => {
        card.addEventListener('click', function() {
            // Remove all color classes first
            projectsSection.classList.remove('color-change-1', 'color-change-2', 'color-change-3');
            
            // Add the specific color class
            projectsSection.classList.add(bgColors[index]);
        });
    });
    
    // Add click event to view details buttons
    viewDetailButtons.forEach((button, index) => {
        button.addEventListener('click', function(e) {
            // Prevent event bubbling to the card
            e.stopPropagation();
            
            // Remove all color classes first
            projectsSection.classList.remove('color-change-1', 'color-change-2', 'color-change-3');
            
            // Add the specific color class
            projectsSection.classList.add(bgColors[index]);
        });
    });

    // Form submission with pink alert
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Create pink alert
            const alert = document.createElement('div');
            alert.className = 'alert-pink';
            alert.textContent = 'Thank you for your message! I will get back to you soon.';
            document.body.appendChild(alert);
            
            // Remove alert after animation
            setTimeout(() => {
                alert.remove();
            }, 3000);
            
            this.reset();
        });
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

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Image error handling
    document.querySelectorAll('img').forEach(img => {
        img.onerror = function() {
            if(this.classList.contains('card-img-top')) {
                this.src = 'https://via.placeholder.com/400x300?text=Project+Image';
            } else if(this.classList.contains('hero-bg-image')) {
                this.src = 'https://via.placeholder.com/1920x1080?text=Background+Image';
            }
            this.style.border = '2px dashed var(--pink-dark)';
        };
        
        // Check if image failed to load
        if (!img.complete || img.naturalWidth === 0) {
            img.dispatchEvent(new Event('error'));
        }
    });
});




