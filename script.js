/* ===========================
   Navbar scroll behavior
   =========================== */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  highlightActiveSection();
}, { passive: true });

/* ===========================
   Mobile nav toggle
   =========================== */
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const isOpen = navLinks.classList.contains('open');
  navToggle.setAttribute('aria-expanded', isOpen);

  const spans = navToggle.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity = '';
    });
  });
});

/* ===========================
   Active nav link highlight
   =========================== */
const sections = document.querySelectorAll('section[id]');

function highlightActiveSection() {
  const scrollY = window.scrollY + 90;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });
}

/* ===========================
   Intersection Observer — fade-in animations
   =========================== */
const observerOptions = { threshold: 0.12, rootMargin: '0px 0px -40px 0px' };

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el = entry.target;
    const delay = parseInt(el.dataset.delay || '0', 10);

    setTimeout(() => {
      el.classList.add('visible');
      // Animate skill bars when skill cards become visible
      const fill = el.querySelector('.skill-fill');
      if (fill) {
        const width = fill.dataset.width;
        fill.style.width = width + '%';
      }
    }, delay);

    observer.unobserve(el);
  });
}, observerOptions);

document.querySelectorAll('.skill-card, .project-card').forEach(el => {
  observer.observe(el);
});

/* ===========================
   Contact form with validation
   =========================== */
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    const fields = contactForm.querySelectorAll('[required]');

    fields.forEach(field => {
      field.classList.remove('error');
      const value = field.value.trim();

      if (!value) {
        field.classList.add('error');
        isValid = false;
        return;
      }

      if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        field.classList.add('error');
        isValid = false;
      }
    });

    if (!isValid) return;

    const btn = contactForm.querySelector('.btn-primary');
    btn.disabled = true;
    btn.querySelector('.btn-text').textContent = 'Sending…';

    // Simulate async send
    setTimeout(() => {
      contactForm.querySelectorAll('input, textarea').forEach(f => f.value = '');
      btn.disabled = false;
      btn.querySelector('.btn-text').textContent = 'Send Message';
      formSuccess.classList.add('visible');

      setTimeout(() => formSuccess.classList.remove('visible'), 5000);
    }, 1200);
  });

  // Clear error state on input
  contactForm.querySelectorAll('[required]').forEach(field => {
    field.addEventListener('input', () => field.classList.remove('error'));
  });
}

/* ===========================
   Smooth hero parallax effect
   =========================== */
const heroBlobs = document.querySelectorAll('.blob');

window.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;

  heroBlobs.forEach((blob, i) => {
    const factor = (i + 1) * 0.4;
    blob.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
  });
}, { passive: true });

/* ===========================
   Initial page load
   =========================== */
document.addEventListener('DOMContentLoaded', () => {
  highlightActiveSection();
});
