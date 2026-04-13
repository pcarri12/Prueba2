document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initMobileMenu();
    initForms();
    highlightActiveLink();
    initTeamModal();
});

/**
 * Scroll Reveal Animations
 * Uses Intersection Observer to add 'revealed' class to elements with [data-reveal]
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('[data-reveal]');
    
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // observer.unobserve(entry.target); // Keep observing for re-entry if desired
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        observer.observe(el);
    });
}

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('nav-links-active');
            // Simplified for this version, you can add more logic here
        });
    }
}

/**
 * Form Submission Logic - Fully Functional (Simulated)
 */
function initForms() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = form.querySelector('button[type="submit"]');
            const feedback = form.querySelector('.form-feedback');
            const originalBtnText = submitBtn.textContent;
            
            // Basic validation
            if (!form.checkValidity()) {
                if (feedback) {
                    feedback.textContent = 'Por favor, rellena todos los campos correctamente.';
                    feedback.className = 'form-feedback error';
                }
                return;
            }

            // Simulate loading state
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;

            // Simulate API call
            try {
                await new Promise(resolve => setTimeout(resolve, 1500));
                
                // Show success feedback
                if (feedback) {
                    feedback.textContent = '¡Gracias! Tu mensaje ha sido enviado correctamente.';
                    feedback.className = 'form-feedback success';
                }
                
                // Reset form
                form.reset();
                
            } catch (error) {
                if (feedback) {
                    feedback.textContent = 'Lo sentimos, hubo un error al enviar el mensaje. Inténtalo de nuevo.';
                    feedback.className = 'form-feedback error';
                }
            } finally {
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    });
}

/**
 * Highlight active link in navbar
 */
function highlightActiveLink() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('.nav-link');
    
    links.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/**
 * Team Modal System
 */
function initTeamModal() {
    const modal = document.getElementById('team-modal');
    if (!modal) return;

    const cards = document.querySelectorAll('.doctor-card');
    const closeBtn = modal.querySelector('.modal-close');
    
    const modalImg = document.getElementById('modal-image');
    const modalName = document.getElementById('modal-name');
    const modalRole = document.getElementById('modal-role');
    const modalBio = document.getElementById('modal-bio');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            const name = card.querySelector('h3').textContent;
            const role = card.querySelector('p').textContent;
            const bio = card.getAttribute('data-bio');
            const imgSrc = card.querySelector('img').src;

            modalImg.src = imgSrc;
            modalName.textContent = name;
            modalRole.textContent = role;
            modalBio.textContent = bio;

            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}
