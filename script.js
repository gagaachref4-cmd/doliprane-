// ====== Removed 3D pill logic ======
let pill = null;

function init3D() {
    // تم إزالة عرض ثلاثي الأبعاد بناءً على طلب المستخدم
}

function onMouseMove(event) {
    // يمكنك إضافة تفاعلات مخصصة هنا لاحقاً إذا رغبت
}

function onWindowResize() {
    // لا توجد canvas ثلاثية الأبعاد
}

function animate() {
    requestAnimationFrame(animate);
    // تشغيل أنيميشن عام (هنا لا شيء مرتبط بالحبة)
}


// ====== Navigation Smooth Scroll ======
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all links
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        // Scroll to section
        const target = link.getAttribute('href');
        const section = document.querySelector(target);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ====== Pill Image Hover Effects ======
const pillImageContainer = document.querySelector('.pill-image-container');
if (pillImageContainer) {
    pillImageContainer.addEventListener('mouseenter', () => {
        const svg = document.querySelector('.pill-svg');
        if (svg) {
            svg.style.animation = 'pillFloat 4s ease-in-out infinite, pillRotate 6s linear infinite, pillBounce 0.6s ease !important';
        }
    });

    pillImageContainer.addEventListener('mouseleave', () => {
        const svg = document.querySelector('.pill-svg');
        if (svg) {
            svg.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) rotateZ(360deg)';
            svg.style.animation = 'pillFloat 4s ease-in-out infinite, pillRotate 6s linear infinite';
        }
    });
}

// ====== Parallax effect on pill image with scroll ======
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const pillImageWrapper = document.querySelector('.pill-image-wrapper');
    
    if (pillImageWrapper && scrolled < window.innerHeight) {
        pillImageWrapper.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// ====== Update Active Nav Link on Scroll ======
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ====== Intersection Observer for Animations ======
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = getAnimation(entry.target);
            entry.target.style.opacity = '1';
        }
    });
}, observerOptions);

function getAnimation(element) {
    if (element.classList.contains('info-card')) {
        return 'slideUp 0.6s ease-out forwards';
    }
    if (element.classList.contains('danger-card')) {
        return 'slideUp 0.6s ease-out forwards';
    }
    if (element.classList.contains('tip-card')) {
        return 'slideUp 0.6s ease-out forwards';
    }
    return 'fadeIn 1s ease-out forwards';
}

// Observe all animated elements
document.querySelectorAll('.info-card, .danger-card, .tip-card, .developer-card, .section-header').forEach(el => {
    el.style.opacity = '0';
    el.style.animation = 'none';
    observer.observe(el);
});

// ====== Smooth Scroll to Navigation Items ======
document.addEventListener('DOMContentLoaded', () => {
    // تم إزالة ثلاثية الأبعاد. يمكن إضافة التحريك لاحقاً.
    
    // Add parallax effect to hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Typing text animation
    const typingElements = Array.from(document.querySelectorAll('.typing-text'));

    function typeWriter(element, text, speed, callback) {
        element.textContent = '';
        element.classList.add('typing');
        let index = 0;
        const timer = setInterval(() => {
            element.textContent += text[index++] || '';
            if (index > text.length) {
                clearInterval(timer);
                element.classList.remove('typing');
                if (callback) callback();
            }
        }, speed);
    }

    function playTyping(index = 0) {
        if (index >= typingElements.length) return;
        const element = typingElements[index];
        const text = element.dataset.text || '';
        typeWriter(element, text, 60, () => {
            setTimeout(() => playTyping(index + 1), 250);
        });
    }

    playTyping();
});

// ====== Hover Effects on Cards ======
document.querySelectorAll('.info-card, .danger-card, .tip-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-15px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// ====== Table Row Hover Animation ======
document.querySelectorAll('.dosage-table tbody tr').forEach(row => {
    row.addEventListener('mouseenter', () => {
        row.style.transform = 'scale(1.02)';
        row.style.transition = 'all 0.3s ease';
    });
    
    row.addEventListener('mouseleave', () => {
        row.style.transform = 'scale(1)';
    });
});

// ====== Warning List Item Animation ======
document.querySelectorAll('.warning-item').forEach((item, index) => {
    item.style.animationDelay = `${index * 0.1}s`;
});

// ====== Contraindication List Animation ======
document.querySelectorAll('.contraindication-list li').forEach((item, index) => {
    item.style.animationDelay = `${index * 0.1}s`;
});

// ====== Floating Animation for Icons ======
function addFloatingAnimation() {
    const icons = document.querySelectorAll('.card-icon');
    icons.forEach((icon, index) => {
        icon.style.animation = `bounce 2s infinite`;
        icon.style.animationDelay = `${index * 0.2}s`;
    });
}

addFloatingAnimation();

// ====== Counter Animation ======
function animateCounters() {
    const counterElements = document.querySelectorAll('[data-counter]');
    
    counterElements.forEach(element => {
        const target = parseInt(element.getAttribute('data-counter'));
        let current = 0;
        const increment = target / 30;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// ====== Scroll Animation Trigger ======
const scrollElements = document.querySelectorAll('.info-section, .dangers-section, .tips-section');

const elementInView = (el, dividend = 1) => {
    const elementTop = el.getBoundingClientRect().top;
    return elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend;
};

const displayScrollElement = (element) => {
    element.classList.add('scrolled');
};

const hideScrollElement = (element) => {
    element.classList.remove('scrolled');
};

const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
        if (elementInView(el, 1.25)) {
            displayScrollElement(el);
            animateCounters();
        } else {
            hideScrollElement(el);
        }
    });
};

window.addEventListener('scroll', () => {
    handleScrollAnimation();
});

// ====== Mobile Menu Responsive ======
window.addEventListener('resize', () => {
    if (window.innerWidth < 768) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.style.fontSize = '0.85rem';
        });
    }
});

// ====== Add keyboard navigation ======
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
        window.scrollBy(0, 100);
    } else if (e.key === 'ArrowUp') {
        window.scrollBy(0, -100);
    }
});

// ====== Animate stats on section visibility ======
const stats = document.querySelectorAll('[data-stat]');
stats.forEach(stat => {
    observer.observe(stat);
});

// ====== Performance optimization ======
let scrollTimeout;
window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        // Perform any heavy operations here
    }, 250);
}, { passive: true });

// ====== Debounce function for resize ======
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

// ====== Responsive 3D Canvas ======
const debouncedResize = debounce(onWindowResize, 250);
window.addEventListener('resize', debouncedResize);

// ====== Add ripple effect to buttons and cards ======
function createRipple(event) {
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    const ripple = document.createElement('span');
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

document.querySelectorAll('.info-card, .danger-card, .tip-card').forEach(card => {
    card.addEventListener('click', createRipple);
});

// ====== Enhanced scroll performance ======
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            handleScrollAnimation();
            ticking = false;
        });
        ticking = true;
    }
}, { passive: true });

// ====== Prevent memory leaks ======
window.addEventListener('beforeunload', () => {
    if (typeof renderer !== 'undefined' && renderer) {
        renderer.dispose();
    }
    observer.disconnect();
});

// ====== Dark Mode Toggle ======
const darkModeToggle = document.getElementById('darkModeToggle');

function setDarkMode(isDark) {
    if (isDark) {
        document.body.classList.add('dark-mode');
        darkModeToggle.textContent = '☀️';
        darkModeToggle.setAttribute('aria-label', 'تبديل الوضع الفاتح');
    } else {
        document.body.classList.remove('dark-mode');
        darkModeToggle.textContent = '🌙';
        darkModeToggle.setAttribute('aria-label', 'تبديل الوضع المظلم');
    }
    localStorage.setItem('darkMode', isDark ? 'enabled' : 'disabled');
}

if (darkModeToggle) {
    const savedMode = localStorage.getItem('darkMode');
    const startsDark = savedMode === 'enabled';
    setDarkMode(startsDark);

    darkModeToggle.addEventListener('click', () => {
        const isDark = document.body.classList.toggle('dark-mode');
        setDarkMode(isDark);
    });
}

console.log('✅ Doliprane Safety Guide - All animations initialized!');
