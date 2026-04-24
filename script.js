document.addEventListener("DOMContentLoaded", () => {
    // GSAP Timeline for initial load
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    // 1. Scene setup
    gsap.set(".main-card", { y: 50, opacity: 0 });
    gsap.set(".fixed-logo", { y: -20, opacity: 0 });
    gsap.set(".formula-nav", { y: -20, xPercent: -50, opacity: 0 });
    gsap.set(".char-wrap", { y: 100, opacity: 0 });
    gsap.set(".hero-subheading, .hero-description, .buy-btn", { y: 20, opacity: 0 });
    gsap.set(".glass-graphic-container", { scale: 0.8, opacity: 0, rotationY: -10, rotationX: 5, transformPerspective: 1000 });
    gsap.set(".morph-img", { scale: 1.5 });

    // 2. Play animations
    // Card Entrance
    tl.to(".main-card", {
        y: 0,
        opacity: 1,
        duration: 1.2
    })

        // Navbar Entrance
        .to(".fixed-logo", { y: 0, opacity: 1, duration: 0.6 }, "-=0.8")
        .to(".formula-nav", { y: 0, opacity: 1, duration: 0.5 }, "-=0.6")

        // Image Reveal
        .to(".glass-graphic-container", { scale: 1, opacity: 1, rotationY: 0, rotationX: 0, duration: 1.2, ease: "power3.out" }, "-=0.8")
        .to(".morph-img", {
            scale: 1,
            duration: 1.5,
            ease: "power2.out"
        }, "-=1.2")

        // Text Content Entrance
        .to(".char-wrap", {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.05,
            ease: "back.out(1.7)"
        }, "-=1.0")
        .to([".hero-subheading", ".hero-description"], {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.2
        }, "-=0.5")
        .to(".buy-btn", {
            y: 0,
            opacity: 1,
            duration: 0.5
        }, "-=0.2");

    // Hover effect for Buy Button
    const buyBtn = document.querySelector(".buy-btn");
    buyBtn.addEventListener("mouseenter", () => {
        gsap.to(buyBtn, { scale: 1.05, duration: 0.3, ease: "power2.out" });
    });
    buyBtn.addEventListener("mouseleave", () => {
        gsap.to(buyBtn, { scale: 1, duration: 0.3, ease: "power2.out" });
    });

    // Image Morph Loop (Fade & Blur for performance)
    const morphImgs = document.querySelectorAll('.morph-img');
    let currentIndex = 0;

    if (morphImgs.length > 0) {
        setInterval(() => {
            const currentImg = morphImgs[currentIndex];
            currentIndex = (currentIndex + 1) % morphImgs.length;
            const nextImg = morphImgs[currentIndex];

            // Fade out current
            gsap.to(currentImg, {
                opacity: 0,
                scale: 1.1,
                filter: "blur(15px)",
                duration: 1.5,
                ease: "power2.inOut",
                onComplete: () => {
                    currentImg.classList.remove('active');
                }
            });

            // Fade in next
            nextImg.classList.add('active');
            gsap.fromTo(nextImg,
                { opacity: 0, scale: 0.9, filter: "blur(30px)" },
                { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.5, ease: "power2.inOut" }
            );

        }, 3000); // Change image every 4 seconds
    }

});


const menuBtn = document.getElementById('menu-toggle-btn');
const navContainer = document.getElementById('navContainer');
const menuBtnText = document.getElementById('menu-btn-text');
const iconHamburger = document.getElementById('icon-hamburger');
const iconClose = document.getElementById('icon-close');

menuBtn.addEventListener('click', () => {
    navContainer.classList.toggle('expanded');
    if (navContainer.classList.contains('expanded')) {
        menuBtnText.textContent = 'Close';
        iconHamburger.style.display = 'none';
        iconClose.style.display = 'flex';
    } else {
        menuBtnText.textContent = 'Menu';
        iconHamburger.style.display = 'flex';
        iconClose.style.display = 'none';
    }
});

const mainCard = document.querySelector('.main-card');
const scrollPct = document.getElementById('scrollPct');
if (mainCard && scrollPct) {
    mainCard.addEventListener('scroll', () => {
        const scrollTop = mainCard.scrollTop;
        const docHeight = mainCard.scrollHeight - mainCard.clientHeight;
        if (docHeight > 0) {
            const pct = Math.round((scrollTop / docHeight) * 100);
            scrollPct.textContent = `${pct}%`;
        }
    });
}

const themeToggle = document.getElementById('theme-toggle');
const moonIcon = document.getElementById('moon-icon');
const sunIcon = document.getElementById('sun-icon');

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');

    if (isDarkMode) {
        moonIcon.style.display = 'none';
        sunIcon.style.display = 'block';
    } else {
        moonIcon.style.display = 'block';
        sunIcon.style.display = 'none';
    }

    // Update images for dark/light mode
    document.querySelectorAll('.theme-img').forEach(img => {
        img.src = isDarkMode ? img.getAttribute('data-dark') : img.getAttribute('data-light');
    });
});

// --- ELEGANT PARTICLE SYSTEM ---
class ParticleSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.init();
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        this.particles = [];
        const particleCount = window.innerWidth < 768 ? 40 : 80;
        for (let i = 0; i < particleCount; i++) {
            this.particles.push(new Particle(this.canvas));
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        const isDark = document.body.classList.contains('dark-mode');
        // Rose Gold, Soft Blush, and Plum tones
        const colors = isDark 
            ? ['rgba(212, 179, 184, 0.4)', 'rgba(244, 230, 232, 0.2)', 'rgba(138, 100, 106, 0.4)'] 
            : ['rgba(212, 179, 184, 0.8)', 'rgba(138, 100, 106, 0.4)', 'rgba(74, 43, 50, 0.2)'];

        this.particles.forEach(p => {
            p.update();
            p.draw(this.ctx, colors);
        });
        requestAnimationFrame(() => this.animate());
    }
}

class Particle {
    constructor(canvas) {
        this.canvas = canvas;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.5 + 0.5;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.speedY = Math.random() * -0.5 - 0.1; // Drift upwards slowly
        this.colorIndex = Math.floor(Math.random() * 3);
        this.opacity = Math.random() * 0.5 + 0.1;
        this.opacitySpeed = (Math.random() * 0.005) * (Math.random() > 0.5 ? 1 : -1);
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // Pulse opacity
        this.opacity += this.opacitySpeed;
        if (this.opacity >= 1 || this.opacity <= 0.05) {
            this.opacitySpeed *= -1;
        }

        // Wrap around screen
        if (this.x < -10) this.x = this.canvas.width + 10;
        if (this.x > this.canvas.width + 10) this.x = -10;
        if (this.y < -10) this.y = this.canvas.height + 10;
        if (this.y > this.canvas.height + 10) this.y = -10;
    }

    draw(ctx, colors) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        
        const colorStr = colors[this.colorIndex];
        const rgb = colorStr.match(/\d+/g).slice(0, 3).join(',');
        
        ctx.fillStyle = `rgba(${rgb}, ${this.opacity})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = `rgba(${rgb}, ${this.opacity * 0.5})`;
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

// Initialize Particle System when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
    new ParticleSystem('particle-canvas');
});
