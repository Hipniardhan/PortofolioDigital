// Portfolio Explorer JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu functionality
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                mobileMenu.classList.add('hidden');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            }
        });
    });

    // Active navigation highlighting
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const navItems = document.querySelectorAll('nav a[href^="#"]');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop && 
                window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('text-explorer-gold');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('text-explorer-gold');
            }
        });
    });

    // Navbar background on scroll
    const navbar = document.querySelector('nav');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-explorer-dark');
            navbar.classList.remove('bg-explorer-dark/90');
        } else {
            navbar.classList.remove('bg-explorer-dark');
            navbar.classList.add('bg-explorer-dark/90');
        }
    });

    // Animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fadeInUp');
            }
        });
    }, observerOptions);

    // Observe all elements with animation classes
    const animatedElements = document.querySelectorAll('.animate-fadeInUp, .animate-slideInLeft, .animate-slideInRight');
    animatedElements.forEach(el => {
        // Remove animation class initially
        el.classList.remove('animate-fadeInUp', 'animate-slideInLeft', 'animate-slideInRight');
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        observer.observe(el);
    });

    // Update animation styles when observed
    const style = document.createElement('style');
    style.textContent = `
        .animate-fadeInUp {
            animation: fadeInUp 0.6s ease-out forwards;
        }
        .animate-slideInLeft {
            animation: slideInLeft 0.5s ease-out forwards;
        }
        .animate-slideInRight {
            animation: slideInRight 0.5s ease-out forwards;
        }
    `;
    document.head.appendChild(style);

    // Contact form functionality
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };

        // Basic validation
        if (!formData.name || !formData.email || !formData.message) {
            showNotification('Mohon lengkapi semua field yang diperlukan!', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showNotification('Mohon masukkan email yang valid!', 'error');
            return;
        }

        // Simulate form submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Mengirim...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            contactForm.reset();
            showNotification('Pesan berhasil dikirim! Saya akan segera menghubungi Anda.', 'success');
        }, 2000);
    });

    // Project card hover effects
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Skill bars animation
    const skillBars = document.querySelectorAll('.skill-item');
    const skillObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target.querySelector('.bg-explorer-gold');
                const width = skillBar.style.width;
                skillBar.style.width = '0%';
                setTimeout(() => {
                    skillBar.style.transition = 'width 1.5s ease-out';
                    skillBar.style.width = width;
                }, 200);
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(skill => {
        skillObserver.observe(skill);
    });

    // Typing effect for hero section
    const heroTitle = document.querySelector('#home h1');
    if (heroTitle) {
        const text = heroTitle.innerHTML;
        heroTitle.innerHTML = '';
        let i = 0;
        
        function typeWriter() {
            if (i < text.length) {
                heroTitle.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }
        
        setTimeout(typeWriter, 1000);
    }

    // Particles effect for hero background
    createParticles();

    // Easter egg: Konami code
    let konamiCode = [];
    const konamiSequence = [
        'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
        'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
        'KeyB', 'KeyA'
    ];

    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.code);
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.join(',') === konamiSequence.join(',')) {
            activateExplorerMode();
        }
    });
});

// Language Translation System (ID & EN only)
const translations = {
    id: {
        // Navigation
        home: "Beranda",
        about: "Tentang",
        projects: "Proyek",
        skills: "Keahlian",
        contact: "Kontak",
        language: "Bahasa:",
        
        // Hero Section
        heroTitle: "Jelajahi Dunia Digital",
        heroSubtitle: "Seorang explorer digital yang menciptakan pengalaman web yang memukau dan inovatif",
        exploreWork: "Jelajahi Karya",
        contactMe: "Hubungi Saya",
        
        // About Section
        aboutTitle: "Tentang Explorer",
        aboutSubtitle: "Mengenal lebih dekat perjalanan eksplorasi digital saya",
        journeyTitle: "Perjalanan Eksplorasi",
        journeyText1: "Sebagai seorang explorer digital, saya telah menjelajahi berbagai teknologi web modern untuk menciptakan pengalaman digital yang tak terlupakan. Setiap proyek adalah petualangan baru yang menantang kreativitas dan inovasi.",
        journeyText2: "Dengan passion yang mendalam terhadap teknologi dan desain, saya terus mengeksplorasi frontier baru dalam pengembangan web, mencari cara-cara inovatif untuk menghadirkan solusi yang tidak hanya fungsional, tetapi juga menginspirasi.",
        visionTitle: "Visi Explorer",
        visionText: "Menjelajahi batas-batas teknologi web untuk menciptakan pengalaman digital yang revolusioner",
        missionTitle: "Misi Explorer",
        missionText: "Memberikan solusi web yang inovatif dan membantu klien merealisasikan visi digital mereka",
        expeditionTitle: "Ekspedisi",
        expeditionText: "Lebih dari 50+ proyek berhasil dijelajahi dengan tingkat kepuasan klien 98%",
        
        // Projects Section
        projectsTitle: "Ekspedisi Digital",
        projectsSubtitle: "Jelajahi beberapa proyek eksplorasi digital terbaik saya",
        
        // Skills Section
        skillsTitle: "Arsenal Explorer",
        skillsSubtitle: "Teknologi dan tools yang saya kuasai dalam setiap ekspedisi",
        frontend: "Frontend",
        backend: "Backend",
        devops: "DevOps",
        designTools: "Design & Tools",
        
        // Contact Section
        contactTitle: "Mulai Ekspedisi Bersama",
        contactSubtitle: "Siap untuk memulai perjalanan digital yang menakjubkan?",
        collaborateTitle: "Mari Berkolaborasi",
        collaborateText: "Apakah Anda memiliki ide proyek yang menantang? Atau butuh partner untuk eksplorasi teknologi terbaru? Saya siap untuk bergabung dalam petualangan digital Anda dan menciptakan sesuatu yang luar biasa bersama-sama.",
        followTitle: "Ikuti Ekspedisi Saya",
        nameLabel: "Nama",
        emailLabel: "Email",
        subjectLabel: "Subjek",
        messageLabel: "Pesan",
        sendMessage: "Kirim Pesan",
        
        // Footer
        footerText: "Menjelajahi frontier digital dengan passion dan inovasi",
        footerCopyright: "Made with",
        footerCoffee: "and lots of coffee"
    },
    en: {
        // Navigation
        home: "Home",
        about: "About",
        projects: "Projects",
        skills: "Skills",
        contact: "Contact",
        language: "Language:",
        
        // Hero Section
        heroTitle: "Explore the Digital World",
        heroSubtitle: "A digital explorer creating stunning and innovative web experiences",
        exploreWork: "Explore Work",
        contactMe: "Contact Me",
        
        // About Section
        aboutTitle: "About Explorer",
        aboutSubtitle: "Get to know my digital exploration journey",
        journeyTitle: "Exploration Journey",
        journeyText1: "As a digital explorer, I have navigated various modern web technologies to create unforgettable digital experiences. Every project is a new adventure that challenges creativity and innovation.",
        journeyText2: "With a deep passion for technology and design, I continue to explore new frontiers in web development, seeking innovative ways to deliver solutions that are not only functional but also inspiring.",
        visionTitle: "Explorer Vision",
        visionText: "Exploring the boundaries of web technology to create revolutionary digital experiences",
        missionTitle: "Explorer Mission",
        missionText: "Providing innovative web solutions and helping clients realize their digital vision",
        expeditionTitle: "Expedition",
        expeditionText: "More than 50+ projects successfully explored with 98% client satisfaction rate",
        
        // Projects Section
        projectsTitle: "Digital Expeditions",
        projectsSubtitle: "Explore some of my best digital exploration projects",
        
        // Skills Section
        skillsTitle: "Explorer Arsenal",
        skillsSubtitle: "Technologies and tools I master in every expedition",
        frontend: "Frontend",
        backend: "Backend",
        devops: "DevOps",
        designTools: "Design & Tools",
        
        // Contact Section
        contactTitle: "Start Journey Together",
        contactSubtitle: "Ready to start an amazing digital journey?",
        collaborateTitle: "Let's Collaborate",
        collaborateText: "Do you have a challenging project idea? Or need a partner for exploring the latest technology? I'm ready to join your digital adventure and create something extraordinary together.",
        followTitle: "Follow My Expedition",
        nameLabel: "Name",
        emailLabel: "Email",
        subjectLabel: "Subject",
        messageLabel: "Message",
        sendMessage: "Send Message",
        
        // Footer
        footerText: "Exploring digital frontiers with passion and innovation",
        footerCopyright: "Made with",
        footerCoffee: "and lots of coffee"
    }
};

let currentLanguage = 'id';

// Language Toggle Functions
function initLanguageToggle() {
    const languageToggle = document.getElementById('language-toggle');
    const languageDropdown = document.getElementById('language-dropdown');
    
    if (languageToggle && languageDropdown) {
        languageToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            languageDropdown.classList.toggle('hidden');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', () => {
            languageDropdown.classList.add('hidden');
        });
    }
}

function changeLanguage(lang) {
    currentLanguage = lang;
    updateContent();
    updateCurrentLangDisplay();
    
    // Close dropdown
    const dropdown = document.getElementById('language-dropdown');
    if (dropdown) {
        dropdown.classList.add('hidden');
    }
    
    // Show notification
    const langNames = {
        'id': 'Indonesia',
        'en': 'English'
    };
    showNotification(`Language changed to ${langNames[lang]}`, 'success');
}

function updateCurrentLangDisplay() {
    const currentLangElement = document.getElementById('current-lang');
    const langCodes = {
        'id': 'ID',
        'en': 'EN'
    };
    
    if (currentLangElement) {
        currentLangElement.textContent = langCodes[currentLanguage];
    }
    
    // Update mobile language buttons
    const mobileButtons = document.querySelectorAll('.lang-option-mobile');
    mobileButtons.forEach(button => {
        button.classList.remove('bg-explorer-gold', 'text-white');
        button.classList.add('border-explorer-gold/30');
    });
    
    const activeButton = document.querySelector(`[onclick="changeLanguage('${currentLanguage}')"].lang-option-mobile`);
    if (activeButton) {
        activeButton.classList.add('bg-explorer-gold', 'text-white');
        activeButton.classList.remove('border-explorer-gold/30');
    }
}

function updateContent() {
    const t = translations[currentLanguage];
    
    // Update all translatable elements
    updateElementsByAttribute('data-translate', t);
    
    // Update specific elements with complex content
    updateComplexElements(t);
}

function updateComplexElements(t) {
    // Update hero section
    const heroTitle = document.querySelector('h1');
    if (heroTitle) heroTitle.textContent = t.heroTitle;
    
    const heroSubtitle = document.querySelector('.text-xl.md\\:text-2xl');
    if (heroSubtitle) heroSubtitle.textContent = t.heroSubtitle;
    
    // Update buttons
    const exploreBtn = document.querySelector('button[onclick*="scrollToSection"]');
    if (exploreBtn) {
        exploreBtn.innerHTML = `<i class="fas fa-rocket mr-2"></i>${t.exploreWork}`;
    }
    
    const contactBtn = document.querySelector('a[href*="wa.me"]');
    if (contactBtn) {
        contactBtn.textContent = t.contactMe;
    }
    
    // Update section titles and content
    updateSectionContent(t);
}

function updateSectionContent(t) {
    // About section
    const aboutTitle = document.querySelector('#about h2');
    if (aboutTitle) {
        aboutTitle.innerHTML = `<i class="fas fa-user-astronaut mr-3"></i>${t.aboutTitle}`;
    }
    
    const aboutSubtitle = document.querySelector('#about p.text-xl');
    if (aboutSubtitle) aboutSubtitle.textContent = t.aboutSubtitle;
    
    // Update about content text
    const journeyTitle = document.querySelector('#about h3');
    if (journeyTitle) journeyTitle.textContent = t.journeyTitle;
    
    const journeyTexts = document.querySelectorAll('#about .leading-relaxed');
    if (journeyTexts.length >= 2) {
        journeyTexts[0].textContent = t.journeyText1;
        journeyTexts[1].textContent = t.journeyText2;
    }
    
    // Update vision, mission, expedition
    const visionCards = document.querySelectorAll('#about .space-y-6 h4');
    const visionTexts = document.querySelectorAll('#about .space-y-6 p');
    
    if (visionCards.length >= 3 && visionTexts.length >= 3) {
        visionCards[0].textContent = t.visionTitle;
        visionTexts[0].textContent = t.visionText;
        visionCards[1].textContent = t.missionTitle;
        visionTexts[1].textContent = t.missionText;
        visionCards[2].textContent = t.expeditionTitle;
        visionTexts[2].textContent = t.expeditionText;
    }
    
    // Projects section
    const projectsTitle = document.querySelector('#projects h2');
    if (projectsTitle) {
        projectsTitle.innerHTML = `<i class="fas fa-star mr-3"></i>${t.projectsTitle}`;
    }
    
    const projectsSubtitle = document.querySelector('#projects p.text-xl');
    if (projectsSubtitle) projectsSubtitle.textContent = t.projectsSubtitle;
    
    // Skills section
    const skillsTitle = document.querySelector('#skills h2');
    if (skillsTitle) {
        skillsTitle.innerHTML = `<i class="fas fa-tools mr-3"></i>${t.skillsTitle}`;
    }
    
    const skillsSubtitle = document.querySelector('#skills p.text-xl');
    if (skillsSubtitle) skillsSubtitle.textContent = t.skillsSubtitle;
    
    // Update skill categories
    const skillCategories = document.querySelectorAll('.skill-category h3');
    if (skillCategories.length >= 4) {
        skillCategories[0].textContent = t.frontend;
        skillCategories[1].textContent = t.backend;
        skillCategories[2].textContent = t.devops;
        skillCategories[3].textContent = t.designTools;
    }
    
    // Contact section
    const contactTitle = document.querySelector('#contact h2');
    if (contactTitle) {
        contactTitle.innerHTML = `<i class="fas fa-paper-plane mr-3"></i>${t.contactTitle}`;
    }
    
    const contactSubtitle = document.querySelector('#contact p.text-xl');
    if (contactSubtitle) contactSubtitle.textContent = t.contactSubtitle;
    
    // Update contact content
    const collaborateTitle = document.querySelector('#contact h3');
    if (collaborateTitle) collaborateTitle.textContent = t.collaborateTitle;
    
    const collaborateText = document.querySelector('#contact .leading-relaxed');
    if (collaborateText) collaborateText.textContent = t.collaborateText;
    
    const followTitle = document.querySelector('#contact h4');
    if (followTitle) followTitle.textContent = t.followTitle;
    
    // Update form labels
    const labels = document.querySelectorAll('#contact label');
    if (labels.length >= 4) {
        labels[0].textContent = t.nameLabel;
        labels[1].textContent = t.emailLabel;
        labels[2].textContent = t.subjectLabel;
        labels[3].textContent = t.messageLabel;
    }
    
    // Update submit button
    const submitBtn = document.querySelector('#contact button[type="submit"]');
    if (submitBtn) {
        submitBtn.innerHTML = `<i class="fas fa-rocket mr-2"></i>${t.sendMessage}`;
    }
    
    // Footer
    const footerText = document.querySelector('footer p');
    if (footerText) footerText.textContent = t.footerText;
    
    const footerCopyright = document.querySelector('footer .text-gray-400');
    if (footerCopyright) {
        footerCopyright.innerHTML = `&copy; 2025 Digital Explorer. ${t.footerCopyright} <i class="fas fa-heart text-explorer-gold"></i> ${t.footerCoffee}`;
    }
}

function updateElementsByAttribute(attribute, translations) {
    const elements = document.querySelectorAll(`[${attribute}]`);
    elements.forEach(element => {
        const key = element.getAttribute(attribute);
        if (translations[key]) {
            if (element.tagName === 'INPUT' && element.type === 'submit') {
                element.value = translations[key];
            } else if (element.placeholder !== undefined) {
                element.placeholder = translations[key];
            } else {
                element.textContent = translations[key];
            }
        }
    });
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transform translate-x-full transition-transform duration-300 ${
        type === 'success' ? 'bg-green-600' : 
        type === 'error' ? 'bg-red-600' : 'bg-explorer-gold'
    } text-white`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Smooth scrolling function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initLanguageToggle();
    updateCurrentLangDisplay();
    
    // Mobile menu functionality
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            
            // Animate hamburger icon
            const icon = mobileMenuBtn.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                icon.className = 'fas fa-bars text-xl';
            } else {
                icon.className = 'fas fa-times text-xl';
            }
        });
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                    const icon = mobileMenuBtn.querySelector('i');
                    icon.className = 'fas fa-bars text-xl';
                }
            }
        });
    });
    
    // Contact form functionality
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get current language text
            const t = translations[currentLanguage];
            const successMessage = currentLanguage === 'id' ? 
                'Pesan berhasil dikirim!' : 
                'Message sent successfully!';
            
            showNotification(successMessage, 'success');
            contactForm.reset();
        });
    }
    
    // Scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animations
    document.querySelectorAll('.animate-fadeInUp').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Add floating animation to project cards
    document.querySelectorAll('.project-card').forEach((card, index) => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Easter egg: Konami Code
    let konamiCode = [];
    const konamiSequence = [
        'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
        'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
        'KeyB', 'KeyA'
    ];
    
    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.code);
        konamiCode = konamiCode.slice(-10);
        
        if (konamiCode.join(',') === konamiSequence.join(',')) {
            showNotification('🚀 Explorer Mode Activated! 🚀', 'success');
            document.body.style.animation = 'rainbow 2s infinite';
            
            setTimeout(() => {
                document.body.style.animation = '';
            }, 5000);
        }
    });
});

// Add rainbow animation for easter egg
const style = document.createElement('style');
style.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);

// Utility functions
function createParticles() {
    const heroSection = document.querySelector('#home');
    if (!heroSection) return;

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'absolute w-1 h-1 bg-explorer-gold rounded-full opacity-70';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 3 + 's';
        particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
        particle.classList.add('animate-pulse-slow');
        
        heroSection.appendChild(particle);

        // Random movement
        setInterval(() => {
            particle.style.transform = `translate(${(Math.random() - 0.5) * 20}px, ${(Math.random() - 0.5) * 20}px)`;
        }, 2000);
    }
}

function activateExplorerMode() {
    showNotification('🚀 Explorer Mode Activated! Welcome, fellow explorer!', 'success');
    
    // Add special effects
    document.body.style.animation = 'none';
    document.body.style.background = 'linear-gradient(45deg, #1a1a2e, #16213e, #0f3460, #e94560)';
    document.body.style.backgroundSize = '400% 400%';
    document.body.style.animation = 'gradient 10s ease infinite';
    
    // Add gradient animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes gradient {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
    `;
    document.head.appendChild(style);
    
    // Add floating elements
    for (let i = 0; i < 10; i++) {
        const floatingElement = document.createElement('div');
        floatingElement.innerHTML = ['🚀', '⭐', '🌟', '💫', '🔬'][Math.floor(Math.random() * 5)];
        floatingElement.style.position = 'fixed';
        floatingElement.style.left = Math.random() * window.innerWidth + 'px';
        floatingElement.style.top = window.innerHeight + 'px';
        floatingElement.style.fontSize = '2rem';
        floatingElement.style.zIndex = '9999';
        floatingElement.style.pointerEvents = 'none';
        floatingElement.style.animation = `floatUp ${Math.random() * 3 + 3}s linear infinite`;
        
        document.body.appendChild(floatingElement);
        
        setTimeout(() => {
            floatingElement.remove();
        }, 6000);
    }
    
    // Add float up animation
    const floatStyle = document.createElement('style');
    floatStyle.textContent = `
        @keyframes floatUp {
            from {
                transform: translateY(0);
                opacity: 1;
            }
            to {
                transform: translateY(-100vh);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(floatStyle);
}

// Performance monitoring
let performanceMetrics = {
    pageLoadTime: 0,
    scrollEvents: 0,
    clickEvents: 0
};

window.addEventListener('load', function() {
    performanceMetrics.pageLoadTime = performance.now();
    console.log(`🚀 Explorer Portfolio loaded in ${performanceMetrics.pageLoadTime.toFixed(2)}ms`);
});

window.addEventListener('scroll', function() {
    performanceMetrics.scrollEvents++;
});

document.addEventListener('click', function() {
    performanceMetrics.clickEvents++;
});

// Debug mode
window.explorerDebug = {
    metrics: performanceMetrics,
    showMetrics: function() {
        console.table(this.metrics);
    },
    enableParticles: function() {
        createParticles();
    },
    testNotification: function() {
        showNotification('Test notification from Explorer Debug Mode!', 'info');
    }
};

console.log('🧭 Explorer Portfolio System Ready!');
console.log('Type explorerDebug.showMetrics() to see performance data');
console.log('Type explorerDebug.testNotification() to test notifications');
console.log('Try the Konami Code for a surprise! ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️BA');