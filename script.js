console.log("Linux Essentials loaded");
/* ── script.js ── Linux Essentials animations ── */

/* ── 1. Scroll-reveal via IntersectionObserver ── */
function initScrollReveal() {
    // Tag elements for reveal
    document.querySelectorAll('.card').forEach(el => el.classList.add('reveal'));
    document.querySelectorAll('.module').forEach(el => el.classList.add('reveal-left'));
    document.querySelectorAll('.section h2, .section > p, .cta h2, .cta p').forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal, .reveal-left').forEach(el => observer.observe(el));
}

/* ── 2. Hero particle canvas ── */
function initParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'particles';
    hero.prepend(canvas);

    const ctx = canvas.getContext('2d');
    let W, H, particles = [];

    function resize() {
        W = canvas.width  = hero.offsetWidth;
        H = canvas.height = hero.offsetHeight;
    }

    class Particle {
        constructor() { this.reset(true); }
        reset(init = false) {
            this.x  = Math.random() * W;
            this.y  = init ? Math.random() * H : H + 10;
            this.r  = Math.random() * 1.8 + 0.4;
            this.vy = -(Math.random() * 0.4 + 0.15);
            this.vx = (Math.random() - 0.5) * 0.3;
            this.alpha = Math.random() * 0.5 + 0.2;
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.y < -10) this.reset();
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(34, 197, 94, ${this.alpha})`;
            ctx.fill();
        }
    }

    function init() {
        resize();
        particles = Array.from({ length: 60 }, () => new Particle());
    }

    function loop() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize);
    init();
    loop();
}

/* ── 3. Navbar shadow on scroll ── */
function initNavScroll() {
    const nav = document.querySelector('.navbar');
    if (!nav) return;
    window.addEventListener('scroll', () => {
        nav.style.boxShadow = window.scrollY > 30
            ? '0 4px 24px rgba(0,0,0,0.35)'
            : '';
    }, { passive: true });
}

/* ── 4. Smooth active link highlight ── */
function initActiveLinks() {
    const sections = document.querySelectorAll('section[id]');
    const links    = document.querySelectorAll('.nav-links a[href^="#"]');
    if (!sections.length) return;

    const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                links.forEach(a => {
                    a.style.color = a.getAttribute('href') === `#${e.target.id}`
                        ? '#22c55e' : '';
                });
            }
        });
    }, { threshold: 0.5 });

    sections.forEach(s => io.observe(s));
}

/* ── 5. Button ripple click effect ── */
function initRipple() {
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const rect   = btn.getBoundingClientRect();
            const ripple = document.createElement('span');
            const size   = Math.max(rect.width, rect.height);
            ripple.style.cssText = `
                position:absolute;
                width:${size}px; height:${size}px;
                left:${e.clientX - rect.left - size/2}px;
                top:${e.clientY  - rect.top  - size/2}px;
                background: rgba(255,255,255,0.25);
                border-radius:50%;
                transform:scale(0);
                animation: rippleAnim 0.55s ease-out forwards;
                pointer-events:none;
            `;
            // Inject keyframe once
            if (!document.getElementById('ripple-style')) {
                const s = document.createElement('style');
                s.id = 'ripple-style';
                s.textContent = `@keyframes rippleAnim {
                    to { transform:scale(2.5); opacity:0; }
                }`;
                document.head.appendChild(s);
            }
            btn.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

/* ── Boot ── */
document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initParticles();
    initNavScroll();
    initActiveLinks();
    initRipple();
});
