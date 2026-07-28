// Navbar: add .scrolled class when page is scrolled
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// Mobile menu toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const iconOpen = document.getElementById('icon-open');
const iconClose = document.getElementById('icon-close');

menuBtn.addEventListener('click', () => {
  const isOpen = !mobileMenu.classList.contains('hidden');
  mobileMenu.classList.toggle('hidden');
  iconOpen.classList.toggle('hidden', !isOpen);
  iconClose.classList.toggle('hidden', isOpen);
});

function closeMobileMenu() {
  mobileMenu.classList.add('hidden');
  iconOpen.classList.remove('hidden');
  iconClose.classList.add('hidden');
}

// Custom checkbox interest labels
document.querySelectorAll('.interest-label').forEach(label => {
  const checkbox = label.querySelector('input[type="checkbox"]');
  checkbox.addEventListener('change', () => {
    label.classList.toggle('is-checked', checkbox.checked);
  });
});

// Active nav link highlighting on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        const isActive = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('active', isActive);
      });
    }
  });
}, { rootMargin: '-30% 0px -60% 0px' });

sections.forEach(section => sectionObserver.observe(section));

// Sticky CTA: hide when contact section is in view
const stickyCta = document.getElementById('sticky-cta');
const contactSection = document.getElementById('contact');

if (stickyCta && contactSection) {
  const ctaObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      stickyCta.classList.toggle('cta-hidden', entry.isIntersecting);
    });
  }, { threshold: 0.1 });
  ctaObserver.observe(contactSection);
}

// Hero image carousel
const heroCarousel = document.getElementById('hero-carousel');
if (heroCarousel) {
  const slides = heroCarousel.querySelectorAll('.hero-slide');
  const dots = heroCarousel.querySelectorAll('.hero-dot');
  let current = 0;
  let autoplay;

  function showSlide(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = index;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function nextSlide() {
    showSlide((current + 1) % slides.length);
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function startAutoplay() {
    if (prefersReducedMotion) return;
    autoplay = setInterval(nextSlide, 5000);
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      if (index === current) return;
      showSlide(index);
      clearInterval(autoplay);
      startAutoplay();
    });
  });

  startAutoplay();
}

// Enquiry form submission via Formspree
const form = document.getElementById('enquiry-form');
const submitBtn = document.getElementById('submit-btn');
const errorMsg = document.getElementById('form-error');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  errorMsg.classList.add('hidden');
  submitBtn.textContent = 'Sending…';
  submitBtn.disabled = true;

  const formData = new FormData(form);
  const action = form.getAttribute('action');

  // If Formspree hasn't been configured yet, fall back to mailto
  if (action.includes('YOUR_FORM_ID')) {
    const name = formData.get('name') || '';
    const business = formData.get('business') || '';
    const email = formData.get('email') || '';
    const phone = formData.get('phone') || '';
    const message = formData.get('message') || '';
    const interests = formData.getAll('interest').join(', ') || 'Not specified';

    const body = [
      `Name: ${name}`,
      `Business: ${business}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Interested in: ${interests}`,
      `Message: ${message}`,
    ].join('\n');

    window.location.href = `mailto:[YOUR EMAIL]?subject=Website Enquiry from ${encodeURIComponent(name)}&body=${encodeURIComponent(body)}`;

    submitBtn.textContent = 'Send Enquiry';
    submitBtn.disabled = false;
    return;
  }

  try {
    const response = await fetch(action, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' },
    });

    if (response.ok) {
      window.location.href = 'thank-you.html';
    } else {
      errorMsg.classList.remove('hidden');
      submitBtn.textContent = 'Send Enquiry';
      submitBtn.disabled = false;
    }
  } catch {
    errorMsg.classList.remove('hidden');
    submitBtn.textContent = 'Send Enquiry';
    submitBtn.disabled = false;
  }
});
