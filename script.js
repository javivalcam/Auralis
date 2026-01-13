// ============================================
// BEAUTYAI LANDING PAGE - JAVASCRIPT
// Interactive Elements & Animations
// ============================================

// ============================================
// NAVIGATION FUNCTIONALITY
// ============================================

// Mobile menu toggle
function initMobileMenu() {
  const navbarToggle = document.getElementById('navbar-toggle');
  const navbarMenu = document.getElementById('navbar-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navbarToggle) {
    navbarToggle.addEventListener('click', () => {
      navbarToggle.classList.toggle('active');
      navbarMenu.classList.toggle('active');
      document.body.style.overflow = navbarMenu.classList.contains('active') ? 'hidden' : '';
    });
  }

  // Close menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navbarToggle.classList.remove('active');
      navbarMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

// Header scroll effect
function initHeaderScroll() {
  const header = document.getElementById('header');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// Active section highlighting in navigation
function initActiveNavigation() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.getAttribute('id');

        // Remove active class from all links
        navLinks.forEach(link => {
          link.classList.remove('active');
        });

        // Add active class to current section link
        const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        if (activeLink) {
          activeLink.classList.add('active');
        }
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    observer.observe(section);
  });
}

// ============================================
// SMOOTH SCROLL NAVIGATION
// ============================================
function smoothScrollTo(targetId) {
  const target = document.querySelector(targetId);
  const header = document.getElementById('header');
  const headerHeight = header ? header.offsetHeight : 0;

  if (target) {
    const targetPosition = target.offsetTop - headerHeight - 20;
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }
}

// Initialize smooth scroll for all nav links
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      smoothScrollTo(targetId);
    });
  });
}

// ============================================
// CTA BUTTON HANDLERS
// ============================================
function initCTAButtons() {
  // Demo CTAs
  const demoCTAs = document.querySelectorAll('#cta-demo-hero, #cta-demo-final');
  demoCTAs.forEach(btn => {
    btn.addEventListener('click', () => {
      // Placeholder for demo request
      alert('¡Gracias por tu interés! Un especialista se pondrá en contacto contigo pronto.\n\nPor favor, envía un correo a: contacto@beautyai.com');
    });
  });

  // How it works CTA
  const howItWorksCTA = document.querySelector('#cta-how-it-works');
  if (howItWorksCTA) {
    howItWorksCTA.addEventListener('click', () => {
      smoothScrollTo('#como-funciona');
    });
  }

  // Contact specialist CTA
  const contactCTA = document.querySelector('#cta-contact-final');
  if (contactCTA) {
    contactCTA.addEventListener('click', () => {
      alert('¡Hablemos!\n\nContáctanos:\n📧 contacto@beautyai.com\n📱 +57 300 123 4567');
    });
  }
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';

        // Unobserve after animation
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all elements with animate-on-scroll class
  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
  });
}

// ============================================
// WORKFLOW STEP HIGHLIGHTING
// ============================================
function initWorkflowHighlighting() {
  const workflowSteps = document.querySelectorAll('.workflow-step');

  const observerOptions = {
    root: null,
    rootMargin: '-40% 0px -40% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const stepNumber = entry.target.querySelector('.step-number');
      if (entry.isIntersecting) {
        stepNumber.style.transform = 'scale(1.1)';
        stepNumber.style.boxShadow = '0 10px 30px rgba(124, 179, 66, 0.4)';
      } else {
        stepNumber.style.transform = 'scale(1)';
        stepNumber.style.boxShadow = '';
      }
    });
  }, observerOptions);

  workflowSteps.forEach(step => {
    const stepNumber = step.querySelector('.step-number');
    stepNumber.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
    observer.observe(step);
  });
}

// ============================================
// CARD HOVER EFFECTS
// ============================================
function initCardEffects() {
  const cards = document.querySelectorAll('.card, .benefit-card, .use-case-card, .differentiator-card');

  cards.forEach(card => {
    card.addEventListener('mouseenter', function () {
      this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
  });
}

// ============================================
// PARALLAX EFFECT FOR HERO
// ============================================
function initParallaxEffect() {
  const heroSection = document.querySelector('.hero-section');

  if (heroSection) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const parallaxSpeed = 0.5;

      if (scrolled < window.innerHeight) {
        heroSection.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
      }
    });
  }
}

// ============================================
// BUTTON RIPPLE EFFECT
// ============================================
function createRipple(event) {
  const button = event.currentTarget;
  const circle = document.createElement('span');
  const diameter = Math.max(button.clientWidth, button.clientHeight);
  const radius = diameter / 2;

  const rect = button.getBoundingClientRect();
  circle.style.width = circle.style.height = `${diameter}px`;
  circle.style.left = `${event.clientX - rect.left - radius}px`;
  circle.style.top = `${event.clientY - rect.top - radius}px`;
  circle.classList.add('ripple');

  const ripple = button.getElementsByClassName('ripple')[0];
  if (ripple) {
    ripple.remove();
  }

  button.appendChild(circle);
}

function initButtonRipples() {
  const buttons = document.querySelectorAll('.btn');

  // Add ripple styles
  const style = document.createElement('style');
  style.textContent = `
    .btn {
      position: relative;
      overflow: hidden;
    }
    
    .ripple {
      position: absolute;
      border-radius: 50%;
      background-color: rgba(255, 255, 255, 0.6);
      transform: scale(0);
      animation: ripple-animation 0.6s ease-out;
      pointer-events: none;
    }
    
    @keyframes ripple-animation {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);

  buttons.forEach(button => {
    button.addEventListener('click', createRipple);
  });
}

// ============================================
// COUNTER ANIMATION FOR METRICS
// ============================================
function animateCounter(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

function initCounterAnimations() {
  const benefitMetrics = document.querySelectorAll('.benefit-metric');

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const text = entry.target.textContent;
        // This is a simple implementation - metrics are already in text
        // Just add a subtle animation
        entry.target.style.animation = 'scaleIn 0.6s ease-out forwards';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  benefitMetrics.forEach(metric => {
    observer.observe(metric);
  });
}

// ============================================
// LAZY LOAD IMAGES
// ============================================
function initLazyLoading() {
  const images = document.querySelectorAll('img[src]');

  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease-in';

        img.onload = () => {
          img.style.opacity = '1';
        };

        // If image already loaded
        if (img.complete) {
          img.style.opacity = '1';
        }

        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach(img => {
    imageObserver.observe(img);
  });
}

// ============================================
// INITIALIZE ALL FEATURES
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 BeautyAI Landing Page Initialized');

  // Initialize navigation features
  initMobileMenu();
  initHeaderScroll();
  initActiveNavigation();
  initSmoothScroll();

  // Initialize all interactive features
  initCTAButtons();
  initScrollAnimations();
  initWorkflowHighlighting();
  initCardEffects();
  initParallaxEffect();
  initButtonRipples();
  initCounterAnimations();
  initLazyLoading();

  console.log('✅ All interactive features loaded');
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================
// Debounce function for scroll events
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

// Optimize scroll events
window.addEventListener('scroll', debounce(() => {
  // Any scroll-based updates can go here
}, 10));
