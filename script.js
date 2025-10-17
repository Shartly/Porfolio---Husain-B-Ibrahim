// Student Portfolio Interactive JavaScript

// Smooth scroll navigation
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 120;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            entry.target.style.animationDelay = '0s';
        }
    });
}, observerOptions);

// Initialize animations on page load
document.addEventListener('DOMContentLoaded', () => {
    // Animate sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.classList.add('fade-in');
        observer.observe(section);
    });

    // Animate individual cards
    const animatedElements = document.querySelectorAll(
        '.education-item, .experience-item, .reference-item, .info-grid div, .skills-list li, .trainings-list li'
    );
    animatedElements.forEach((element, index) => {
        element.classList.add('fade-in');
        element.style.transitionDelay = `${(index % 6) * 0.1}s`;
        observer.observe(element);
    });

    // Welcome console message
    console.log('%c🎓 Welcome to Husain\'s Portfolio! 🚀', 'font-size: 20px; color: #6366f1; font-weight: bold;');
});

// Active navigation highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 200) {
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

// Parallax effect for hero section
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const hero = document.querySelector('#hero');
            if (hero) {
                const scrolled = window.pageYOffset;
                const heroHeight = hero.offsetHeight;
                if (scrolled < heroHeight) {
                    hero.style.transform = `translateY(${scrolled * 0.5}px)`;
                    hero.style.opacity = Math.max(0, 1 - scrolled / heroHeight);
                }
            }
            ticking = false;
        });
        ticking = true;
    }
});

// Typing animation for career objective
const careerText = document.querySelector('#hero p');
if (careerText) {
    const originalText = careerText.textContent;
    careerText.textContent = '';
    careerText.style.opacity = '1';
    let charIndex = 0;
    
    setTimeout(() => {
        const typingInterval = setInterval(() => {
            if (charIndex < originalText.length) {
                careerText.textContent += originalText.charAt(charIndex);
                charIndex++;
            } else {
                clearInterval(typingInterval);
                // Add cursor blink effect
                careerText.style.borderRight = '3px solid white';
                setTimeout(() => {
                    careerText.style.borderRight = 'none';
                }, 500);
            }
        }, 40);
    }, 800);
}

// Profile picture interactions
const profilePic = document.querySelector('.profile-pic');
if (profilePic) {
    let bounceTimeout;
    
    profilePic.addEventListener('mouseenter', function() {
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = 'profileBounce 0.6s ease';
        }, 10);
    });
    
    // Random bounce animation
    setInterval(() => {
        if (!profilePic.matches(':hover')) {
            profilePic.style.animation = 'profileBounce 0.6s ease';
        }
    }, 8000);
}

// Add dynamic bounce animation
const style = document.createElement('style');
style.textContent = `
    @keyframes profileBounce {
        0%, 100% { transform: scale(1) rotate(0deg); }
        25% { transform: scale(1.1) rotate(-5deg); }
        50% { transform: scale(1.15) rotate(5deg); }
        75% { transform: scale(1.1) rotate(-5deg); }
    }
`;
document.head.appendChild(style);

// Skills hover effects with emojis
const skillItems = document.querySelectorAll('.skills-list li');
skillItems.forEach((skill) => {
    skill.addEventListener('mouseenter', function() {
        const emoji = this.querySelector('::before') || this;
        this.style.animation = 'skillPulse 0.5s ease';
    });
    
    skill.addEventListener('mouseleave', function() {
        this.style.animation = '';
    });
});

// Certificate image modal
const certImages = document.querySelectorAll('.cert-image');
certImages.forEach(img => {
    img.style.cursor = 'pointer';
    
    img.addEventListener('click', function() {
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.95);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            cursor: pointer;
            animation: fadeIn 0.3s ease;
        `;
        
        const modalImg = document.createElement('img');
        modalImg.src = this.src;
        modalImg.style.cssText = `
            max-width: 90%;
            max-height: 90%;
            border-radius: 16px;
            box-shadow: 0 20px 80px rgba(99, 102, 241, 0.5);
            animation: zoomIn 0.3s ease;
        `;
        
        const closeBtn = document.createElement('div');
        closeBtn.innerHTML = '✕';
        closeBtn.style.cssText = `
            position: absolute;
            top: 30px;
            right: 30px;
            font-size: 40px;
            color: white;
            cursor: pointer;
            background: rgba(255, 255, 255, 0.1);
            width: 60px;
            height: 60px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
        `;
        
        closeBtn.addEventListener('mouseenter', function() {
            this.style.background = 'white';
            this.style.color = '#1e293b';
            this.style.transform = 'rotate(90deg) scale(1.1)';
        });
        
        closeBtn.addEventListener('mouseleave', function() {
            this.style.background = 'rgba(255, 255, 255, 0.1)';
            this.style.color = 'white';
            this.style.transform = 'rotate(0deg) scale(1)';
        });
        
        modal.appendChild(modalImg);
        modal.appendChild(closeBtn);
        document.body.appendChild(modal);
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target === closeBtn) {
                modal.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => {
                    document.body.removeChild(modal);
                }, 300);
            }
        });
    });
});

// Scroll-to-top button
const scrollBtn = document.createElement('button');
scrollBtn.innerHTML = '🚀';
scrollBtn.setAttribute('aria-label', 'Scroll to top');
scrollBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    color: white;
    border: none;
    font-size: 28px;
    cursor: pointer;
    opacity: 0;
    transform: scale(0);
    transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    z-index: 999;
    box-shadow: 0 8px 30px rgba(99, 102, 241, 0.5);
`;

document.body.appendChild(scrollBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 400) {
        scrollBtn.style.opacity = '1';
        scrollBtn.style.transform = 'scale(1)';
    } else {
        scrollBtn.style.opacity = '0';
        scrollBtn.style.transform = 'scale(0)';
    }
});

scrollBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
    
    scrollBtn.style.animation = 'rocketLaunch 0.6s ease';
    setTimeout(() => {
        scrollBtn.style.animation = '';
    }, 600);
});

scrollBtn.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.15) rotate(15deg)';
    this.style.boxShadow = '0 12px 40px rgba(99, 102, 241, 0.7)';
});

scrollBtn.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1) rotate(0deg)';
    this.style.boxShadow = '0 8px 30px rgba(99, 102, 241, 0.5)';
});

// Add rocket launch animation
const animStyle = document.createElement('style');
animStyle.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
    
    @keyframes zoomIn {
        from { transform: scale(0.8); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
    }
    
    @keyframes rocketLaunch {
        0% { transform: scale(1) rotate(0deg); }
        50% { transform: scale(0.8) rotate(-10deg) translateY(-5px); }
        100% { transform: scale(1.2) rotate(10deg) translateY(-20px); }
    }
    
    @keyframes skillPulse {
        0%, 100% { transform: translateY(0) scale(1); }
        50% { transform: translateY(-5px) scale(1.05); }
    }
`;
document.head.appendChild(animStyle);

// Social media icons animations
const socialIcons = document.querySelectorAll('.social-icon');
socialIcons.forEach((icon, index) => {
    icon.parentElement.style.animation = `fadeInUp 0.6s ease ${index * 0.1}s backwards`;
    
    // Random floating animation
    setInterval(() => {
        if (!icon.parentElement.matches(':hover')) {
            icon.style.animation = 'float 2s ease-in-out';
            setTimeout(() => {
                icon.style.animation = '';
            }, 2000);
        }
    }, 4000 + (index * 1000));
});

// Education items timeline effect
const educationItems = document.querySelectorAll('.education-item');
educationItems.forEach((item, index) => {
    item.style.setProperty('--index', index);
    
    // Add graduation cap emoji animation on hover
    item.addEventListener('mouseenter', function() {
        const emoji = this.querySelector('::before') || this;
        this.style.borderLeftWidth = '10px';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.borderLeftWidth = '6px';
    });
});

// Reference cards flip effect on mobile tap
const referenceItems = document.querySelectorAll('.reference-item');
referenceItems.forEach(item => {
    item.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            this.style.transform = this.style.transform === 'rotateY(10deg)' 
                ? 'rotateY(0deg)' 
                : 'rotateY(10deg)';
        }
    });
});

// Dynamic footer year update
const footer = document.querySelector('footer p');
if (footer) {
    const currentYear = new Date().getFullYear();
    footer.textContent = footer.textContent.replace(/\d{4}/, currentYear);
}

// Confetti effect on page load (celebration)
function createConfetti() {
    const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b'];
    const confettiCount = 30;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            top: -10px;
            left: ${Math.random() * 100}%;
            opacity: 0;
            z-index: 9999;
            border-radius: 50%;
            animation: confettiFall ${2 + Math.random() * 2}s ease-out ${Math.random() * 0.5}s;
        `;
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            document.body.removeChild(confetti);
        }, 3000);
    }
}

// Add confetti animation
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(confettiStyle);

// Trigger confetti on load
window.addEventListener('load', () => {
    setTimeout(() => {
        createConfetti();
    }, 500);
});

// Easter egg: Konami code for fun animation
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join('') === konamiSequence.join('')) {
        createConfetti();
        document.body.style.animation = 'rainbow 2s ease-in-out';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 2000);
    }
});

// Rainbow animation for easter egg
const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);

// Loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.6s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Smooth fade in for body
document.body.style.opacity = '0';

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Log success message
console.log('%c✨ Portfolio initialized successfully!', 'color: #10b981; font-size: 14px; font-weight: bold;');
console.log('%c🎯 All animations loaded', 'color: #6366f1; font-size: 12px;');
console.log('%c💡 Try the Konami code for a surprise!', 'color: #f59e0b; font-size: 12px; font-style: italic;');