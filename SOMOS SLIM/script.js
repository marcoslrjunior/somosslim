// ── Idioma (Multi-language) ──
const htmlTag = document.documentElement;

function setLanguage(lang) {
  // Salva a preferência
  localStorage.setItem('slim-lang', lang);
  
  // Mapeamento para o atributo lang do HTML (CSS depende de pt-BR)
  const htmlLang = lang === 'pt' ? 'pt-BR' : lang;
  htmlTag.setAttribute('lang', htmlLang);

  // 1. Abordagem por Atributos (para textos simples)
  const elements = document.querySelectorAll('[data-lang-pt]');
  elements.forEach(el => {
    const translation = el.getAttribute(`data-lang-${lang}`);
    if (translation && translation.trim() !== "") {
      el.innerHTML = translation;
    }
  });

  // 2. Atualiza estado visual de TODOS os botões de idioma (Desktop e Mobile)
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });
}

// Inicialização de Idiomas
document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('slim-lang') || 'pt';
  setLanguage(savedLang);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
    });
  });
});

// ── Parallax ──
const parallaxBg = document.querySelector('.parallax-bg');
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  if (parallaxBg) {
    parallaxBg.style.transform = `translateY(${scrolled * 0.4}px)`;
  }
});

// ── Scroll Reveal ──
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

reveals.forEach(el => observer.observe(el));

// ── Pill Nav Show/Hide on Scroll ──
const pillNav = document.querySelector('.pill-nav-container');
let isScrolling;

window.addEventListener('scroll', () => {
  if (pillNav) {
    // Esconde o menu ao começar a rolar
    pillNav.classList.add('hidden');

    // Limpa o timeout anterior
    window.clearTimeout(isScrolling);

    // Define um timeout para mostrar o menu após a rolagem parar (ex: 200ms)
    isScrolling = setTimeout(() => {
      pillNav.classList.remove('hidden');
    }, 400); // 400ms após o último evento de scroll
  }
});

// ── Mobile Menu ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  mobileClose.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
}

// ── Phone mask ──
const phoneInput = document.getElementById('phone');
if (phoneInput) {
  phoneInput.addEventListener('input', function(e) {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 11) val = val.substring(0, 11);
    if (val.length > 6) {
      val = `(${val.substring(0,2)}) ${val.substring(2,7)}-${val.substring(7)}`;
    } else if (val.length > 2) {
      val = `(${val.substring(0,2)}) ${val.substring(2)}`;
    } else if (val.length > 0) {
      val = `(${val}`;
    }
    e.target.value = val;
  });
}

// ── Form Submission to WhatsApp ──
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    const whatsappNumber = '5511911090971';
    const text = `*Novo Contato - Somos Slim*\n\n*Nome:* ${name}\n*E-mail:* ${email}\n*Mensagem:* ${message}`;
    const encodedText = encodeURIComponent(text);
    
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedText}`, '_blank');
  });
}

// ── Partners Carousel ──
const track = document.getElementById('partnersTrack');
const cards = document.querySelectorAll('.partner-card');
const nextBtn = document.getElementById('partnerNext');
const prevBtn = document.getElementById('partnerPrev');
let currentIndex = 0;

function updateCarousel() {
  if (!track || cards.length === 0) return;
  
  const gap = 20;
  const cardWidth = cards[0].offsetWidth;
  const containerWidth = track.parentElement.offsetWidth;
  
  // O offset deve ser: metade do container - metade do card - (index * (largura + gap))
  const offset = (containerWidth / 2) - (cardWidth / 2) - (currentIndex * (cardWidth + gap));
  
  track.style.transform = `translateX(${offset}px)`;

  cards.forEach((card, index) => {
    card.classList.toggle('active', index === currentIndex);
  });
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % cards.length;
  updateCarousel();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + cards.length) % cards.length;
  updateCarousel();
}

if (nextBtn && prevBtn) {
  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetTimer();
  });
  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetTimer();
  });
}

// Auto Slide a cada 3 segundos
let slideTimer = setInterval(nextSlide, 3000);

function resetTimer() {
  clearInterval(slideTimer);
  slideTimer = setInterval(nextSlide, 3000);
}

// Ajustar no redimensionamento da tela
window.addEventListener('resize', updateCarousel);

// Inicializar carrossel
document.addEventListener('DOMContentLoaded', updateCarousel);
updateCarousel();
