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

const formContato = document.getElementById('form-contato');
const formStatus = document.getElementById('form-status');
const btnEnviar = document.getElementById('btn-enviar-form');

if (formContato) {
    formContato.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const textoOriginal = btnEnviar.innerHTML;
        btnEnviar.innerHTML = 'Enviando...';
        btnEnviar.disabled = true;
        formStatus.className = 'form-status';
        formStatus.style.display = 'none';

        const formData = new FormData(formContato);

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });
            const data = await response.json();

            if (data.success) {
                formStatus.textContent = '✓ Mensagem enviada com sucesso! Responderei em breve.';
                formStatus.classList.add('sucesso');
                formContato.reset();
            } else {
                formStatus.textContent = '✕ Não foi possível enviar. Tente novamente ou use o e-mail abaixo.';
                formStatus.classList.add('erro');
            }
        } catch (error) {
            formStatus.textContent = '✕ Erro de conexão. Verifique sua internet e tente novamente.';
            formStatus.classList.add('erro');
        } finally {
            btnEnviar.innerHTML = textoOriginal;
            btnEnviar.disabled = false;
        }
    });
}

const btnWhatsapp = document.getElementById('btn-enviar-whatsapp');

if (btnWhatsapp) {
    btnWhatsapp.addEventListener('click', () => {
        const emailVisitante = document.getElementById('email').value.trim();
        const assunto = document.getElementById('subject').value.trim();
        const mensagem = document.getElementById('message').value.trim();

        if (!assunto || !mensagem) {
            formStatus.textContent = '⚠ Preencha pelo menos o Tema e a Mensagem antes de abrir o WhatsApp.';
            formStatus.className = 'form-status erro';
            return;
        }

        const numeroOculto = "55" + "11" + "97079" + "8339";
        
        let textoFormatado = `Olá Bruno! Vim pelo seu portfólio.\n\n*Assunto:* ${assunto}\n*Mensagem:* ${mensagem}`;
        if (emailVisitante) {
            textoFormatado += `\n*Meu e-mail:* ${emailVisitante}`;
        }

        const urlWhatsapp = `https://wa.me/${numeroOculto}?text=${encodeURIComponent(textoFormatado)}`;
        window.open(urlWhatsapp, '_blank');
    });
}