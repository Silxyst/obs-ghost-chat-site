// OBS Ghost Chat - Script de interatividade
document.getElementById("year").textContent = new Date().getFullYear();

// FAQ - Fechar outros itens quando um é aberto
document.querySelectorAll(".faq-list details").forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    document.querySelectorAll(".faq-list details").forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

// Countdown Timer para oferta de lançamento
const initCountdown = () => {
  const countdownEl = document.getElementById('countdown');
  if (!countdownEl) return;
  
  // Definir tempo: 15 minutos a partir de agora
  const endTime = Date.now() + 15 * 60 * 1000;
  
  const updateCountdown = () => {
    const now = Date.now();
    const diff = endTime - now;
    
    if (diff <= 0) {
      countdownEl.textContent = 'EXPIROU';
      countdownEl.classList.add('expired');
      const timerContainer = countdownEl.closest('.timer');
      if (timerContainer) {
        timerContainer.querySelector('.announcement-text').textContent = 'OUFERTA ENCERRADA!';
      }
      return;
    }
    
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    
    countdownEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };
  
  updateCountdown();
  setInterval(updateCountdown, 1000);
};

// Inicializar quando DOM estiver pronto
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initCountdown();
  });
} else {
  initCountdown();
}

// Animações de entrada suaves
document.addEventListener('DOMContentLoaded', () => {
  const elements = document.querySelectorAll('.hero, .section, .buy-section');
  elements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });
  
  const fadeIn = () => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'none';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    
    elements.forEach(el => observer.observe(el));
  };
  
  fadeIn();
});

// Smooth scroll para âncoras
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.menu-toggle');
const mobileNavLinks = document.querySelector('.nav-links');

if (mobileMenuToggle && mobileNavLinks) {
  mobileMenuToggle.addEventListener('click', function(e) {
    e.stopPropagation();
    const isActive = mobileNavLinks.classList.contains('active');
    mobileNavLinks.classList.toggle('active');
    mobileMenuToggle.setAttribute('aria-expanded', !isActive);
    
    // Rotate the + icon to X when open
    const span = this.querySelector('span');
    if (span) {
      span.textContent = isActive ? '+' : '×';
    }
  });
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (mobileNavLinks && mobileNavLinks.classList.contains('active')) {
    if (!mobileNavLinks.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
      mobileNavLinks.classList.remove('active');
      if (mobileMenuToggle) {
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        const span = mobileMenuToggle.querySelector('span');
        if (span) {
          span.textContent = '+';
        }
      }
    }
  }
});

// Close mobile menu when resizing to desktop
window.addEventListener('resize', () => {
  if (window.innerWidth > 1024) {
    if (mobileNavLinks) mobileNavLinks.classList.remove('active');
    if (mobileMenuToggle) {
      mobileMenuToggle.setAttribute('aria-expanded', 'false');
      const span = mobileMenuToggle.querySelector('span');
      if (span) span.textContent = '+';
    }
  }
});