// ===== LOADER INTELLIGENT =====
let loaderTimeout;

function showLoader() {
    // Attend 300ms avant d'afficher le loader
    // Si la page charge plus vite que ça, le loader ne s'affiche JAMAIS
    loaderTimeout = setTimeout(() => {
        if (!document.querySelector('.page-loader')) {
            const loader = document.createElement('div');
            loader.className = 'page-loader';
            loader.innerHTML = `
                <div class="loader-overlay"></div>
                <div class="loader-content">
                    <div class="afro-spinner"></div>
                    <div class="loader-text">Afro Shop</div>
                </div>
            `;
            document.body.appendChild(loader);
            
            // Auto-disparition après 2 secondes max (sécurité)
            setTimeout(() => {
                hideLoader();
            }, 2000);
        }
    }, 300); // Délai avant apparition
}

function hideLoader() {
    clearTimeout(loaderTimeout); // Annule l'apparition si pas encore démarrée
    const loader = document.querySelector('.page-loader');
    if (loader) {
        loader.classList.add('fade-out');
        setTimeout(() => {
            loader.style.display = 'none';
            // Nettoyer le DOM
            if (loader.parentNode) {
                loader.parentNode.removeChild(loader);
            }
        }, 300);
    }
}

// ===== INITIALISATION =====
document.addEventListener('DOMContentLoaded', function() {
    // Montrer le loader UNIQUEMENT si la page tarde à charger
    showLoader();
    
    // Initialiser les autres fonctionnalités
    initMobileMenu();
    initImageErrorHandler();
    initScrollProgress();
});

// Cacher le loader quand tout est chargé
window.addEventListener('load', function() {
    hideLoader();
    initAnimations(); // Lancer les animations après chargement complet
});

// ===== MENU MOBILE =====
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            const icon = this.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });

        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.classList.add('fa-bars');
                    icon.classList.remove('fa-times');
                }
            });
        });

        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                navMenu.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.classList.add('fa-bars');
                    icon.classList.remove('fa-times');
                }
            }
        });
    }
}

// ===== GESTIONNAIRE D'ERREURS D'IMAGES =====
function initImageErrorHandler() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            if (!this.hasAttribute('data-error-handled')) {
                this.setAttribute('data-error-handled', 'true');
                this.src = 'https://placehold.co/600x400/e63946/white?text=Afro+Shop';
            }
        });
    });
}

// ===== BARRE DE PROGRESSION DU SCROLL =====
function initScrollProgress() {
    const scrollProgress = document.getElementById('scrollProgress');
    if (scrollProgress) {
        window.addEventListener('scroll', function() {
            const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
            const scrollProgressWidth = (window.scrollY / scrollTotal) * 100;
            scrollProgress.style.width = scrollProgressWidth + '%';
        });
    }
}

// ===== ANIMATIONS AU SCROLL =====
function initAnimations() {
    const revealElements = document.querySelectorAll('.produit-card, .feature, .section-title, .hero > *');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px'
    });
    
    revealElements.forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
    
    // Animation du hero
    const heroElements = document.querySelectorAll('.hero h1, .hero p, .hero .btn');
    heroElements.forEach((el, index) => {
        el.style.animation = `slideInUp 0.6s ease forwards ${index * 0.2}s`;
    });
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});