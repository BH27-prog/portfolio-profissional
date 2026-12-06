const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
document.body.insertBefore(canvas, document.body.firstChild);

canvas.style.position = 'fixed';
canvas.style.top = '0';
canvas.style.left = '0';
canvas.style.width = '100%';
canvas.style.height = '100%';
canvas.style.zIndex = '-1';
canvas.style.pointerEvents = 'none';

let particles = [];
const particleCount = 40;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = (Math.random() * 0.5 - 0.25);
        this.speedY = (Math.random() * 0.5 - 0.25);
        this.alpha = Math.random() * 0.5 + 0.1;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }

    draw() {
        ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// --- 2. ROLAGEM SUAVE PARA OS LINKS DO MENU E INDICADOR ---
document.querySelectorAll('nav a, .btn-contratar, .scroll-indicator').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        
        if (targetId.startsWith('#') && targetId.length > 1) {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

window.addEventListener('DOMContentLoaded', () => {
    const leftContent = document.querySelector('.content-left');
    const rightContent = document.querySelector('.content-right');
    
    leftContent.style.opacity = '0';
    leftContent.style.transform = 'translateX(-30px)';
    leftContent.style.transition = 'opacity 1s ease, transform 1s ease';

    rightContent.style.opacity = '0';
    rightContent.style.transform = 'scale(0.9)';
    rightContent.style.transition = 'opacity 1.2s ease, transform 1.2s ease';

    setTimeout(() => {
        leftContent.style.opacity = '1';
        leftContent.style.transform = 'translateX(0)';
        rightContent.style.opacity = '1';
        rightContent.style.transform = 'scale(1)';
    }, 100);
});

const observerOptions = {
    threshold: 0.15
};

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(element => {
    revealObserver.observe(element);
});

window.addEventListener('DOMContentLoaded', () => {
    const campoCelular = document.getElementById('celular-protegido');
    if (campoCelular) {
        const codigoPais = "55";
        const ddd = "11";
        const prefixo = "97079";
        const sufixo = "8339";

        campoCelular.textContent = `+${codigoPais} (${ddd}) ${prefixo}-${sufixo}`;
    }

    const usuario = "brunohenriquelanzoni254";
    const dominio = "gmail.com";
    const emailCompleto = `${usuario}@${dominio}`;

    const campoEmail = document.getElementById('email-protegido');
    if (campoEmail) {
        campoEmail.innerHTML = `${usuario}<wbr>@${dominio}`;
    }

    const btnEmail = document.getElementById('btn-email-protegido');
    if (btnEmail) {
        btnEmail.href = `https://google.com${emailCompleto}`;
    }    
});