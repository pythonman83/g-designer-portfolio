// =========================================================
        // TRADUCTIONS
        // =========================================================
        const translationsEN = {
            'loading': 'LOADING PORTFOLIO',
            'nav-home': 'Home',
            'nav-about': 'About',
            'nav-projects': 'Projects',
            'nav-skills': 'Skills',
            'nav-stats': 'Statistic',
            'nav-contact': 'Contact',
            'hero-title': 'GAME DESIGNER',
            'hero-subtitle': 'UI/UX • DESIGNER • CREATIVE',
            'hero-description': 'Creating immersive gaming experiences and innovative user interfaces. Specialized in designing futuristic and interactive gaming universes.',
            'btn-projects': 'VIEW PROJECTS',
            'btn-contact': 'CONTACT',
            'section-about': 'ABOUT',
            'about-title': 'UI/UX DESIGNER SPECIALIZED IN VIDEO GAMES',
            'about-p1': 'Passionate about the video game universe, I create intuitive user interfaces and memorable gaming experiences. My expertise covers game design, interface prototyping and creating immersive visual universes.',
            'about-p2': 'My passion for game design and user experience drives me to constantly explore new technologies and trends to create innovative interfaces that push the boundaries of interactivity.',
            'section-projects': 'PROJECTS',
            'featured-title': '🎮 FEATURED GAME: PLASMA WARRIORS',
            'featured-description': 'Click on the image to download my latest interactive game project',
            'project1-title': 'CYBER QUEST',
            'project1-desc': 'Futuristic action RPG with an innovative combat system and cyberpunk graphics.',
            'project2-title': 'NEON RACER',
            'project2-desc': 'Arcade racing game with neon visual effects and dynamic user interface.',
            'project3-title': 'SPACE STRATEGY',
            'project3-desc': 'Space strategy game with resource management and optimized complex interface.',
            'project4-title': 'PIXEL LEGENDS',
            'project4-desc': 'Retro-futuristic RPG blending pixel art and modern effects with turn-based combat.',
            'project5-title': 'GALAXY DEFENSE',
            'project5-desc': 'Space tower defense with innovative mechanics and intuitive user interface.',
            'project6-title': 'WARRIOR ARENA',
            'project6-desc': 'Competitive multiplayer combat game with ranking and character customization.',
            'section-skills': 'SKILLS',
            'section-stats': 'STATISTICS',
            'stats-1': 'COMPLETED PROJECTS',
            'stats-2': 'SATISFIED CUSTOMERS',
            'stats-3': 'YEARS OF EXPERIENCE',
            'stats-4': 'SATISFACTION RATE',
            'skill1': 'UI/UX DESIGN',
            'skill2': 'GAME DESIGN',
            'skill3': 'FIGMA / ADOBE XD',
            'skill4': 'UNITY / UNREAL',
            'skill5': 'PROTOTYPING',
            'skill6': 'WIREFRAMING',
            'skill7': '3D MODELING',
            'skill8': 'ANIMATION',
            'section-contact': 'CONTACT',
            'form-name': 'NAME',
            'form-email': 'EMAIL',
            'form-message': 'MESSAGE',
            'form-submit': 'SEND',
            'placeholder-name': 'Enter your full name here...',
            'placeholder-email': 'Enter your email address here...',
            'placeholder-message': 'Enter your message here...',
            'footer': 'Jean-Claude Lugo. All rights reserved.'
            
        };

        let currentLang = 'fr';

        function translatePage(lang) {
            if (lang === 'en') {
                document.querySelectorAll('[data-translate]').forEach(element => {
                    const key = element.getAttribute('data-translate');
                    if (translationsEN[key]) {
                        element.textContent = translationsEN[key];
                    }
                });
                
                document.querySelectorAll('[data-translate-placeholder]').forEach(element => {
                    const key = element.getAttribute('data-translate-placeholder');
                    if (translationsEN[key]) {
                        element.placeholder = translationsEN[key];
                    }
                });
                
                document.getElementById('langIcon').textContent = 'FR';
                document.documentElement.setAttribute('lang', 'en');
            } else {
                location.reload();
            }
        }

        document.getElementById('langToggle').addEventListener('click', function() {
            currentLang = currentLang === 'fr' ? 'en' : 'fr';
            translatePage(currentLang);
        });

        // =========================================================
        // PDF GENERATION - WINDOW.PRINT NATIVE PREMIUM
        // =========================================================
        document.getElementById('pdfBtn').addEventListener('click', function() {
            const btn = this;
            
            // Changer le texte du bouton
            const originalText = btn.textContent;
            btn.textContent = currentLang === 'en' ? 'PREPARING...' : 'PRÉPARATION...';
            btn.classList.add('generating');
            
            console.log('🖨️ Préparation de l\'impression...');
            
            // Petit délai pour que l'interface se mette à jour
            setTimeout(function() {
                // Ouvrir la boîte de dialogue d'impression native
                window.print();
                
                // Restaurer le bouton après l'impression
                setTimeout(function() {
                    btn.classList.remove('generating');
                    btn.textContent = originalText;
                    console.log('✅ Impression préparée');
                }, 500);
            }, 300);
        });

        // =========================================================
        // LOADING SCREEN
        // =========================================================
        window.addEventListener('load', function() {
            setTimeout(function() {
                document.getElementById('loadingScreen').classList.add('hidden');
            }, 2000);
        });

        let dots = 0;
        setInterval(function() {
            dots = (dots + 1) % 4;
            const dotsEl = document.getElementById('loadingDots');
            if(dotsEl) dotsEl.textContent = '.'.repeat(dots);
        }, 500);

        // =========================================================
        // MATRIX RAIN
        // =========================================================
        function createMatrixRain() {
            const matrixBg = document.getElementById('matrixBg');
            const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
            
            for (let i = 0; i < 35; i++) {
                const column = document.createElement('div');
                column.className = 'matrix-column';
                column.style.left = Math.random() * 100 + '%';
                column.style.animationDuration = (Math.random() * 10 + 12) + 's';
                column.style.animationDelay = Math.random() * 5 + 's';
                
                let text = '';
                for (let j = 0; j < 25; j++) {
                    text += chars[Math.floor(Math.random() * chars.length)] + '<br>';
                }
                column.innerHTML = text;
                matrixBg.appendChild(column);
            }
        }
        createMatrixRain();

        // =========================================================
        // ENERGY PARTICLES
        // =========================================================
        function createEnergyParticles() {
            const container = document.getElementById('particleContainer');
            for (let i = 0; i < 60; i++) {
                const particle = document.createElement('div');
                particle.className = 'energy-particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.bottom = '-10px';
                particle.style.animationDuration = (Math.random() * 6 + 6) + 's';
                particle.style.animationDelay = Math.random() * 6 + 's';
                container.appendChild(particle);
            }
        }
        createEnergyParticles();

        // =========================================================
        // THEME TOGGLE
        // =========================================================
        const themeToggle = document.getElementById('themeToggle');
        const sunIcon = document.getElementById('sunIcon');
        const moonIcon = document.getElementById('moonIcon');
        const html = document.documentElement;

        const currentTheme = localStorage.getItem('theme') || 'dark';
        html.setAttribute('data-theme', currentTheme);
        updateThemeIcon(currentTheme);

        themeToggle.addEventListener('click', function() {
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });

        function updateThemeIcon(theme) {
            if (theme === 'dark') {
                sunIcon.style.display = 'none';
                moonIcon.style.display = 'block';
            } else {
                sunIcon.style.display = 'block';
                moonIcon.style.display = 'none';
            }
        }

        // =========================================================
        // NAVBAR SCROLL EFFECT
        // =========================================================
        const navbar = document.querySelector('.navbar');
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // =========================================================
        // ACTIVE NAV LINK
        // =========================================================
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        window.addEventListener('scroll', function() {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (window.scrollY >= (sectionTop - 150)) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });

        // =========================================================
        // SMOOTH SCROLL
        // =========================================================
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offsetTop = target.offsetTop - 100;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // =========================================================
        // SCROLL ANIMATIONS
        // =========================================================
        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -80px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    const skillCard = entry.target.querySelector('.skill-card');
                    if (skillCard) {
                        const progressBar = skillCard.querySelector('.skill-progress');
                        if (progressBar && !progressBar.classList.contains('animated')) {
                            const progress = progressBar.getAttribute('data-progress');
                            progressBar.classList.add('animated');
                            progressBar.textContent = progress + '%';
                            setTimeout(function() {
                                progressBar.style.width = progress + '%';
                            }, 400);
                        }
                    }
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-in').forEach(element => {
            observer.observe(element);
        });

        // =========================================================
        // SCROLL TO TOP
        // =========================================================
        const scrollTopBtn = document.getElementById('scrollTop');

        window.addEventListener('scroll', function() {
            if (window.scrollY > 400) {
                scrollTopBtn.classList.add('active');
            } else {
                scrollTopBtn.classList.remove('active');
            }
        });

        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // =========================================================
        // MUSIC CONTROL
        // =========================================================
        const backgroundMusic = document.getElementById('backgroundMusic');
        const musicToggle = document.getElementById('musicToggle');
        const volumeSlider = document.getElementById('volumeSlider');
        const volumeValue = document.getElementById('volumeValue');
        let isMusicPlaying = false;

        backgroundMusic.volume = 0.5;

        musicToggle.addEventListener('click', function() {
            if (isMusicPlaying) {
                backgroundMusic.pause();
                musicToggle.textContent = '▶️';
                musicToggle.setAttribute('aria-label', 'Lecture musique');
                musicToggle.setAttribute('title', 'Lecture musique');
            } else {
                backgroundMusic.play().catch(function(error) {
                    console.log('Erreur de lecture audio:', error);
                });
                musicToggle.textContent = '⏸️';
                musicToggle.setAttribute('aria-label', 'Pause musique');
                musicToggle.setAttribute('title', 'Pause musique');
            }
            isMusicPlaying = !isMusicPlaying;
        });

        volumeSlider.addEventListener('input', function() {
            const volume = this.value / 100;
            backgroundMusic.volume = volume;
            volumeValue.textContent = this.value + '%';
        });

        // =========================================================
        // ANIMATIONS TOGGLE
        // =========================================================
        const animationsToggle = document.getElementById('animationsToggle');
        let animationsPaused = false;

        animationsToggle.addEventListener('click', function() {
            animationsPaused = !animationsPaused;
            
            if (animationsPaused) {
                document.body.classList.add('animations-paused');
                animationsToggle.textContent = '▶️';
                animationsToggle.setAttribute('aria-label', 'Reprendre les animations');
                animationsToggle.setAttribute('title', 'Reprendre les animations');
            } else {
                document.body.classList.remove('animations-paused');
                animationsToggle.textContent = '⏸️';
                animationsToggle.setAttribute('aria-label', 'Pause animations');
                animationsToggle.setAttribute('title', 'Pause animations');
            }
        });

        // =========================================================
        // FORM SUBMISSION
        // =========================================================
        const contactForm = document.getElementById('contactForm');
        const formMessage = document.getElementById('formMessage');
        const submitBtn = document.getElementById('submitBtn');

        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            submitBtn.disabled = true;
            const originalText = submitBtn.textContent;
            submitBtn.textContent = currentLang === 'en' ? 'SENDING...' : 'ENVOI EN COURS...';
            formMessage.style.display = 'none';
            
            const formData = new FormData(contactForm);
            
            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    formMessage.textContent = currentLang === 'en' ? '✓ MESSAGE SENT SUCCESSFULLY!' : '✓ MESSAGE ENVOYÉ AVEC SUCCÈS !';
                    formMessage.style.display = 'block';
                    formMessage.style.background = 'rgba(0, 255, 128, 0.2)';
                    formMessage.style.border = '2px solid var(--neon-green)';
                    formMessage.style.color = 'var(--neon-green)';
                    contactForm.reset();
                } else {
                    throw new Error('Erreur réseau');
                }
            } catch (error) {
                formMessage.textContent = currentLang === 'en' ? '✗ ERROR: Please try again' : '✗ ERREUR : Veuillez réessayer';
                formMessage.style.display = 'block';
                formMessage.style.background = 'rgba(255, 0, 0, 0.2)';
                formMessage.style.border = '2px solid #ff0000';
                formMessage.style.color = '#ff0000';
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
                
                setTimeout(function() {
                    formMessage.style.display = 'none';
                }, 5000);
            }
        });

        // =========================================================
        // FOOTER YEAR
        // =========================================================
        document.getElementById('currentYear').textContent = new Date().getFullYear();

        // =========================================================
        // ACCESSIBILITY - REDUCED MOTION
        // =========================================================
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        
        if (prefersReducedMotion.matches) {
            document.body.classList.add('animations-paused');
        }

        // =========================================================
        // KEYBOARD NAVIGATION
        // =========================================================
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                const activeElement = document.activeElement;
                if (activeElement) {
                    activeElement.blur();
                }
            }
        });

        
    // === Menu responsive ===
    // const toggleBtn = document.getElementById("navbarToggle");
    // const navbarMenu = document.getElementById("navbarMenu");

    // toggleBtn.addEventListener("click", () => {
    //     toggleBtn.classList.toggle("active");
    //     navbarMenu.classList.toggle("active");
    // });

    // Fermer le menu quand on clique sur un lien
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            navbarMenu.classList.remove("active");
            toggleBtn.classList.remove("active");
        });

        // =========================================================
// NAVBAR TOGGLE RESPONSIVE PREMIUM
// =========================================================
// =========================================================
// NAVBAR TOGGLE RESPONSIVE FIXED FOR BOOTSTRAP 5.3.0
// =========================================================
document.addEventListener("DOMContentLoaded", function () {
    const toggleBtn = document.getElementById("navbarToggle");
    const navbarMenu = document.getElementById("navbarMenu");

    if (toggleBtn && navbarMenu) {
        // Ouvrir / fermer le menu
        toggleBtn.addEventListener("click", function () {
            this.classList.toggle("active");
            navbarMenu.classList.toggle("active");
        });

        // Fermer le menu lorsqu’un lien est cliqué
        document.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", () => {
                navbarMenu.classList.remove("active");
                toggleBtn.classList.remove("active");
            });
        });
    }
});

    });

// === NAVBAR BURGER TOGGLE ===
document.addEventListener("DOMContentLoaded", function() {
  const toggleBtn = document.getElementById("navbarToggle");
  const navbarMenu = document.getElementById("navbarMenu");

  if (toggleBtn && navbarMenu) {
    toggleBtn.addEventListener("click", () => {
      toggleBtn.classList.toggle("active");
      navbarMenu.classList.toggle("active");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        toggleBtn.classList.remove("active");
        navbarMenu.classList.remove("active");
      });
    });
  }
});

// Améliorations pour page prémium + //

class CustomCursor {
    constructor() {
        // Créer le curseur principal (le cercle)
        this.cursor = document.createElement('div');
        this.cursor.className = 'custom-cursor';
        document.body.appendChild(this.cursor);
        
        // Créer le point central
        this.dot = document.createElement('div');
        this.dot.className = 'cursor-dot';
        document.body.appendChild(this.dot);
        
        // Variables pour le smooth following
        this.mouseX = 0;
        this.mouseY = 0;
        this.cursorX = 0;
        this.cursorY = 0;
        
        // Pour le trail de particules
        this.particleTimer = 0;
        
        this.init();
    }
    
    init() {
        // Suivre la position de la souris
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
            
            // Créer des particules de temps en temps
            this.particleTimer++;
            if (this.particleTimer % 3 === 0) { // Une particule tous les 3 mouvements
                this.createParticle(e.clientX, e.clientY);
            }
        });
        
        // Effet hover sur les éléments interactifs
        const interactiveElements = 'a, button, .project-card, .skill-card, input, textarea, .cyber-btn, .nav-link, .control-btn';
        
        document.addEventListener('mouseover', (e) => {
            if (e.target.closest(interactiveElements)) {
                this.cursor.classList.add('hover');
            }
        });
        
        document.addEventListener('mouseout', (e) => {
            if (e.target.closest(interactiveElements)) {
                this.cursor.classList.remove('hover');
            }
        });
        
        // Effet click
        document.addEventListener('mousedown', () => {
            this.cursor.classList.add('click');
        });
        
        document.addEventListener('mouseup', () => {
            this.cursor.classList.remove('click');
        });
        
        // Lancer l'animation
        this.animate();
    }
    
    createParticle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'cursor-particle';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        document.body.appendChild(particle);
        
        // Supprimer après l'animation
        setTimeout(() => particle.remove(), 600);
    }
    
    animate() {
        // Smooth following avec lerp (linear interpolation)
        // Le curseur suit la souris avec un léger retard pour un effet fluide
        this.cursorX += (this.mouseX - this.cursorX) * 0.15;
        this.cursorY += (this.mouseY - this.cursorY) * 0.15;
        
        // Positionner le curseur principal (avec smooth)
        this.cursor.style.left = this.cursorX + 'px';
        this.cursor.style.top = this.cursorY + 'px';
        
        // Positionner le point central (sans smooth, suit directement)
        this.dot.style.left = this.mouseX + 'px';
        this.dot.style.top = this.mouseY + 'px';
        
        // Continuer l'animation
        requestAnimationFrame(() => this.animate());
    }
}

// Initialiser le curseur personnalisé (seulement sur desktop)
if (window.innerWidth > 768) {
    document.addEventListener('DOMContentLoaded', function() {
        new CustomCursor();
    });
}


// Parallax multi-couches
class ParallaxEffect {
    constructor() {
        this.layers = document.querySelectorAll('[data-parallax-speed]');
        this.init();
    }
    
    init() {
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX - window.innerWidth / 2) / window.innerWidth;
            const y = (e.clientY - window.innerHeight / 2) / window.innerHeight;
            
            this.layers.forEach(layer => {
                const speed = layer.dataset.parallaxSpeed || 1;
                const moveX = x * speed * 50;
                const moveY = y * speed * 50;
                layer.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
        });
    }
}

class LightningEffect {
    constructor() {
        this.container = document.createElement('div');
        this.container.className = 'lightning-container';
        document.body.appendChild(this.container);
        this.createLightning();
    }
    
    createLightning() {
        setInterval(() => {
            if (Math.random() > 0.7) {
                const bolt = this.generateBolt();
                this.container.appendChild(bolt);
                setTimeout(() => bolt.remove(), 500);
            }
        }, 3000);
    }
    
    generateBolt() {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.className = 'lightning-bolt';
        svg.style.left = Math.random() * 100 + '%';
        svg.setAttribute('width', '4');
        svg.setAttribute('height', '100%');
        
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const height = window.innerHeight;
        let d = `M 2 0`;
        let y = 0;
        
        while (y < height) {
            const nextY = y + Math.random() * 100 + 50;
            const nextX = 2 + (Math.random() - 0.5) * 30;
            d += ` L ${nextX} ${nextY}`;
            y = nextY;
        }
        
        path.setAttribute('d', d);
        path.setAttribute('stroke', 'var(--neon-cyan)');
        path.setAttribute('stroke-width', '2');
        path.setAttribute('fill', 'none');
        path.setAttribute('filter', 'url(#glow)');
        
        svg.appendChild(path);
        return svg;
    }
}

class Card3DTilt {
    constructor(card) {
        this.card = card;
        this.card.addEventListener('mousemove', (e) => this.handleMove(e));
        this.card.addEventListener('mouseleave', () => this.handleLeave());
    }
    
    handleMove(e) {
        const rect = this.card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        this.card.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale3d(1.05, 1.05, 1.05)
        `;
    }
    
    handleLeave() {
        this.card.style.transform = `
            perspective(1000px)
            rotateX(0deg)
            rotateY(0deg)
            scale3d(1, 1, 1)
        `;
    }
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const value = entry.target;
            const target = parseInt(value.dataset.count);
            animateValue(value, 0, target, 2000);
            statsObserver.unobserve(entry.target);
        }
    });
});

function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = Math.floor(progress * (end - start) + start);
        element.textContent = current + (element.parentElement.classList.contains('percent') ? '%' : '');
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

document.querySelectorAll('.stat-value').forEach(stat => {
    statsObserver.observe(stat);
});

class VisitorCounter {
    constructor() {
        this.counter = document.createElement('div');
        this.counter.className = 'visitor-counter';
       // --- Version multilingue du compteur ---
const isEnglish = document.documentElement.lang === "en";

this.counter.innerHTML = `
    <div class="counter-label">${
        isEnglish ? "👥 ONLINE VISITORS" : "👥 VISITEURS EN LIGNE"
    }</div>
    <div class="counter-value">0</div>
`;

        document.body.appendChild(this.counter);
        
        this.count = Math.floor(Math.random() * 50) + 20;
        this.animateCounter();
        this.updatePeriodically();
    }
    
    animateCounter() {
        let current = 0;
        const target = this.count;
        const increment = Math.ceil(target / 30);
        
        const animation = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(animation);
            }
            this.counter.querySelector('.counter-value').textContent = current;
        }, 50);
    }
    
    updatePeriodically() {
        setInterval(() => {
            const change = Math.floor(Math.random() * 5) - 2;
            this.count = Math.max(15, this.count + change);
            this.counter.querySelector('.counter-value').textContent = this.count;
        }, 15000);
    }
}

new VisitorCounter();

// Lazy loading optimisé avec IntersectionObserver
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.add('loaded');
            imageObserver.unobserve(img);
        }
    });
}, {
    rootMargin: '50px'
});

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// Détecter préférence système
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

function handleThemeChange(e) {
    if (!localStorage.getItem('theme')) {
        const theme = e.matches ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', theme);
    }
}

prefersDark.addEventListener('change', handleThemeChange);
handleThemeChange(prefersDark);




class AchievementSystem {
    constructor() {
        this.achievements = {
            'first_visit': { 
                name: 'Premier Contact', 
                desc: 'Première visite du portfolio',
                icon: '🎯'
            },
            'scroll_master': { 
                name: 'Explorateur', 
                desc: 'Scroll jusqu\'en bas de la page',
                icon: '📜'
            },
            'hover_hunter': { 
                name: 'Chasseur de Hover', 
                desc: 'Hover 10 éléments différents',
                icon: '🎮'
            },
            'form_completed': { 
                name: 'Communicateur', 
                desc: 'Envoi d\'un message',
                icon: '📧'
            },
            'theme_switcher': { 
                name: 'Caméléon', 
                desc: 'Changer de thème 5 fois',
                icon: '🌗'
            }
        };
        
        this.unlocked = JSON.parse(localStorage.getItem('achievements') || '[]');
        this.init();
    }
    
    init() {
        // Premier achievement automatique
        this.unlock('first_visit');
        
        // Détecter scroll
        this.detectScroll();
        
        // Détecter hovers
        this.detectHovers();
        
        // Détecter changements de thème
        this.detectThemeChanges();
    }
    
    unlock(key) {
        if (!this.unlocked.includes(key)) {
            this.unlocked.push(key);
            localStorage.setItem('achievements', JSON.stringify(this.unlocked));
            this.showNotification(this.achievements[key]);
        }
    }
    
    showNotification(achievement) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-icon">${achievement.icon}</div>
            <div class="achievement-content">
                <div class="achievement-title">HISTORIQUE DÉBLOQUÉ !</div>
                <div class="achievement-name">${achievement.name}</div>
                <div class="achievement-desc">${achievement.desc}</div>
            </div>
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => notification.classList.add('show'), 100);
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 500);
        }, 5000);
    }
    
    detectScroll() {
        window.addEventListener('scroll', () => {
            if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 100) {
                this.unlock('scroll_master');
            }
        });
    }
    
    detectHovers() {
        let hoverCount = 0;
        const hoveredElements = new Set();
        
        document.querySelectorAll('a, button, .project-card').forEach(el => {
            el.addEventListener('mouseenter', function() {
                if (!hoveredElements.has(this)) {
                    hoveredElements.add(this);
                    hoverCount++;
                    if (hoverCount >= 10) {
                        achievementSystem.unlock('hover_hunter');
                    }
                }
            });
        });
    }
    
    detectThemeChanges() {
        let changeCount = 0;
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                changeCount++;
                if (changeCount >= 5) {
                    this.unlock('theme_switcher');
                }
            });
        }
    }
}

const achievementSystem = new AchievementSystem();

// Détecter envoi formulaire
document.getElementById('contactForm')?.addEventListener('submit', () => {
    achievementSystem.unlock('form_completed');
});

let matrixIntensity = 35;
const logo = document.querySelector('.navbar-brand');

logo.addEventListener('dblclick', () => {
    matrixIntensity = matrixIntensity === 35 ? 100 : 35;
    
    // Recréer la pluie avec nouvelle intensité
    const matrixBg = document.getElementById('matrixBg');
    matrixBg.innerHTML = '';
    
    for (let i = 0; i < matrixIntensity; i++) {
        const column = document.createElement('div');
        column.className = 'matrix-column';
        column.style.left = Math.random() * 100 + '%';
        column.style.animationDuration = (Math.random() * 10 + 12) + 's';
        column.style.animationDelay = Math.random() * 5 + 's';
        
        let text = '';
        const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
        for (let j = 0; j < 25; j++) {
            text += chars[Math.floor(Math.random() * chars.length)] + '<br>';
        }
        column.innerHTML = text;
        matrixBg.appendChild(column);
    }
    
    // Notification
    const msg = document.createElement('div');
    msg.className = 'matrix-msg';
    msg.textContent = matrixIntensity === 100 ? 'MATRIX OVERLOAD !' : 'MATRIX NORMAL';
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 2000);
});




// Améliorations pour page prémium + //
// =========================================================
// 📱 CORRECTION DU SCROLL TACTILE MOBILE
// =========================================================
// Ce code réactive le défilement tactile sur tous les appareils mobiles
// Compatible: iOS Safari, Chrome Android, tous navigateurs modernes
// =========================================================

(function() {
    'use strict';
    
    // 1️⃣ DÉTECTION DE DISPOSITIF MOBILE
    // Vérifie si l'utilisateur est sur un appareil tactile
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (!isTouchDevice) return; // Si pas mobile, on sort immédiatement
    
    console.log('📱 Initialisation du correctif de scroll mobile...');
    
    // 2️⃣ FORCER LES PROPRIÉTÉS CSS POUR LE SCROLL
    // Applique les styles nécessaires pour garantir le scroll tactile
    const styleElement = document.createElement('style');
    styleElement.textContent = `
        /* Force le scroll tactile sur tous les éléments */
        html, body {
            -webkit-overflow-scrolling: touch !important;
            overflow-y: auto !important;
            overflow-x: hidden !important;
            touch-action: pan-y !important;
            overscroll-behavior-y: contain !important;
        }
        
        /* Empêche les overlays de bloquer le scroll */
        .matrix-bg,
        .aurora-bg,
        .holo-grid,
        .scan-line,
        #particleContainer,
        .orb {
            pointer-events: none !important;
            touch-action: none !important;
        }
        
        /* S'assure que le contenu principal est scrollable */
        #pdfContent {
            position: relative !important;
            z-index: 2 !important;
            touch-action: pan-y !important;
        }
        
        /* Garantit que les sections ne bloquent pas le scroll */
        section {
            position: relative !important;
            touch-action: pan-y !important;
        }
    `;
    
    // 3️⃣ INJECTION DES STYLES DANS LE DOM
    // Ajoute les styles au début du head pour priorité maximale
    document.head.insertBefore(styleElement, document.head.firstChild);
    
    // 4️⃣ VARIABLES POUR GÉRER LE SCROLL TACTILE
    let touchStartY = 0;        // Position Y du début du toucher
    let touchCurrentY = 0;      // Position Y actuelle du toucher
    let scrollVelocity = 0;     // Vélocité du scroll pour l'inertie
    let isScrolling = false;    // Indique si un scroll est en cours
    
    // 5️⃣ GESTIONNAIRE D'ÉVÉNEMENT: DÉBUT DU TOUCHER
    // Enregistre la position de départ quand l'utilisateur touche l'écran
    function handleTouchStart(e) {
        // On récupère la position Y du premier doigt
        touchStartY = e.touches[0].clientY;
        touchCurrentY = touchStartY;
        scrollVelocity = 0;
        isScrolling = false;
        
        console.log('👆 Touch start:', touchStartY);
    }
    
    // 6️⃣ GESTIONNAIRE D'ÉVÉNEMENT: MOUVEMENT DU TOUCHER
    // Gère le défilement pendant que l'utilisateur fait glisser son doigt
    function handleTouchMove(e) {
        isScrolling = true;
        
        // Position actuelle du doigt
        touchCurrentY = e.touches[0].clientY;
        
        // Calcul de la distance parcourue
        const touchDelta = touchStartY - touchCurrentY;
        
        // Calcul de la vélocité pour l'inertie
        scrollVelocity = touchDelta * 0.5;
        
        // On applique le scroll (le navigateur gère déjà ça normalement)
        // Cette ligne est là pour forcer le scroll si nécessaire
        if (Math.abs(touchDelta) > 5) {
            window.scrollBy(0, touchDelta * 0.1);
        }
        
        // Met à jour la position de départ pour le prochain calcul
        touchStartY = touchCurrentY;
    }
    
    // 7️⃣ GESTIONNAIRE D'ÉVÉNEMENT: FIN DU TOUCHER
    // Gère l'inertie quand l'utilisateur relâche son doigt
    function handleTouchEnd(e) {
        if (!isScrolling) return;
        
        console.log('👇 Touch end - vélocité:', scrollVelocity);
        
        // 8️⃣ EFFET D'INERTIE (MOMENTUM SCROLLING)
        // Simule le défilement fluide après le relâchement
        let momentum = scrollVelocity;
        const damping = 0.92; // Coefficient de ralentissement (92% de vitesse conservée)
        
        function applyMomentum() {
            // Si la vélocité est trop faible, on arrête
            if (Math.abs(momentum) < 0.5) {
                isScrolling = false;
                return;
            }
            
            // Applique le scroll avec la vélocité actuelle
            window.scrollBy(0, momentum);
            
            // Réduit progressivement la vélocité (effet de ralentissement)
            momentum *= damping;
            
            // Continue l'animation
            requestAnimationFrame(applyMomentum);
        }
        
        // Démarre l'animation d'inertie si la vélocité est suffisante
        if (Math.abs(momentum) > 1) {
            requestAnimationFrame(applyMomentum);
        } else {
            isScrolling = false;
        }
    }
    
    // 9️⃣ ACTIVATION DES ÉCOUTEURS D'ÉVÉNEMENTS
    // Attache les gestionnaires aux événements tactiles
    // Options: { passive: true } = n'appelle jamais preventDefault() = meilleure performance
    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchmove', handleTouchMove, { passive: true });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });
    
    // 🔟 CORRECTION DES ÉLÉMENTS FIXES QUI POURRAIENT BLOQUER
    // S'assure que tous les overlays ne bloquent pas les interactions
    function fixOverlayElements() {
        const fixedElements = [
            '.matrix-bg',
            '.aurora-bg', 
            '.holo-grid',
            '.scan-line',
            '#particleContainer',
            '.orb',
            '.orb1',
            '.orb2',
            '.orb3'
        ];
        
        fixedElements.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => {
                // Force les éléments à ne pas intercepter les événements tactiles
                el.style.pointerEvents = 'none';
                el.style.touchAction = 'none';
            });
        });
        
        console.log('✅ Overlays configurés pour ne pas bloquer le scroll');
    }
    
    // 1️⃣1️⃣ VÉRIFICATION DE LA HAUTEUR DU BODY
    // S'assure que le body a une hauteur suffisante pour scroller
    function ensureScrollableHeight() {
        const body = document.body;
        const html = document.documentElement;
        
        // Force une hauteur minimale si nécessaire
        if (body.scrollHeight <= window.innerHeight) {
            body.style.minHeight = (window.innerHeight + 100) + 'px';
        }
        
        console.log('📏 Hauteur du body:', body.scrollHeight, 'px');
        console.log('📱 Hauteur de la fenêtre:', window.innerHeight, 'px');
    }
    
    // 1️⃣2️⃣ CORRECTION DU VIEWPORT POUR iOS
    // Ajuste le viewport pour iOS Safari qui peut causer des problèmes
    function fixIOSViewport() {
        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
        
        if (isIOS) {
            // Empêche le zoom lors du double-tap sur iOS
            document.addEventListener('gesturestart', function(e) {
                e.preventDefault();
            }, { passive: false });
            
            // Ajuste le viewport pour iOS
            let viewportMeta = document.querySelector('meta[name="viewport"]');
            if (viewportMeta) {
                viewportMeta.setAttribute('content', 
                    'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no'
                );
            }
            
            console.log('🍎 Corrections iOS appliquées');
        }
    }
    
    // 1️⃣3️⃣ INITIALISATION AU CHARGEMENT COMPLET
    // Attend que tout soit chargé avant d'appliquer les corrections
    function initMobileScrollFix() {
        fixOverlayElements();
        ensureScrollableHeight();
        fixIOSViewport();
        
        console.log('✅ Correctif de scroll mobile activé avec succès!');
        console.log('📱 Type d\'appareil détecté: Mobile/Tactile');
    }
    
    // 1️⃣4️⃣ LANCEMENT DE L'INITIALISATION
    // Lance immédiatement et aussi après le chargement complet
    if (document.readyState === 'loading') {
        // Si le DOM n'est pas encore chargé, on attend
        document.addEventListener('DOMContentLoaded', initMobileScrollFix);
    } else {
        // Si le DOM est déjà chargé, on lance immédiatement
        initMobileScrollFix();
    }
    
    // Lance aussi après le chargement complet (images, etc.)
    window.addEventListener('load', fixOverlayElements);
    
    // 1️⃣5️⃣ RÉAPPLICATION LORS DU REDIMENSIONNEMENT
    // Réapplique les corrections si l'orientation change
    window.addEventListener('resize', function() {
        ensureScrollableHeight();
        fixOverlayElements();
        console.log('🔄 Corrections réappliquées après redimensionnement');
    });
    
    // 1️⃣6️⃣ FALLBACK: SCROLL PROGRAMMATIQUE
    // Si le scroll tactile ne fonctionne toujours pas, on offre une alternative
    let lastScrollTime = 0;
    window.addEventListener('scroll', function() {
        lastScrollTime = Date.now();
    }, { passive: true });
    
    // Vérifie si le scroll fonctionne après 3 secondes
    setTimeout(function() {
        const now = Date.now();
        if (now - lastScrollTime < 100) {
            console.log('✅ Scroll tactile fonctionne normalement');
        } else {
            console.warn('⚠️ Scroll tactile peut avoir des problèmes - Fallback activé');
            
            // Active un fallback pour forcer le scroll
            document.body.style.overflow = 'auto';
            document.documentElement.style.overflow = 'auto';
        }
    }, 3000);
    
})();

// =========================================================
// FIN DU CORRECTIF DE SCROLL MOBILE
// =========================================================
