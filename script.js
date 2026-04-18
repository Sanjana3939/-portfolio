/* ============================================================
   script.js – Sanjana Gowda C R Portfolio
   ============================================================ */

/* ----------------------------------------------------------
   1. NAVBAR – sticky shrink + hamburger menu
   ---------------------------------------------------------- */
const navbar   = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ----------------------------------------------------------
   2. TYPED TEXT ANIMATION
   ---------------------------------------------------------- */
const roles = [
  'ISE Student',
  'IoT Developer',
  'Web Developer',
  'Embedded Systems Enthusiast',
  'Problem Solver'
];
let roleIndex = 0, charIndex = 0, isDeleting = false;
const typedEl = document.getElementById('typedText');

function typeEffect() {
  const current = roles[roleIndex];
  if (isDeleting) {
    typedEl.textContent = current.slice(0, charIndex--);
    if (charIndex < 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeEffect, 400);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, charIndex++);
    if (charIndex > current.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1800);
      return;
    }
  }
  setTimeout(typeEffect, isDeleting ? 60 : 100);
}
typeEffect();

/* ----------------------------------------------------------
   3. SCROLL REVEAL
   ---------------------------------------------------------- */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children within the same parent
      const delay = Array.from(entry.target.parentElement.children)
        .indexOf(entry.target) * 100;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

/* ----------------------------------------------------------
   4. ACTIVE NAV LINK on scroll
   ---------------------------------------------------------- */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.style.color = '';
        a.style.setProperty('--w', '0');
      });
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.style.color = 'var(--accent)';
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

/* ----------------------------------------------------------
   5. CONTACT FORM
   ---------------------------------------------------------- */
const form      = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const successMsg = document.getElementById('formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = document.getElementById('formName').value.trim();
  const email   = document.getElementById('formEmail').value.trim();
  const message = document.getElementById('formMessage').value.trim();

  if (!name || !email || !message) {
    shakebtn();
    return;
  }
  if (!isValidEmail(email)) {
    shakebtn();
    document.getElementById('formEmail').style.borderColor = '#f87171';
    return;
  }

  // Simulate send
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span>Sending…</span> <i class="fa fa-spinner fa-spin"></i>';

  setTimeout(() => {
    form.reset();
    submitBtn.innerHTML = '<span>Send Message</span> <i class="fa fa-paper-plane"></i>';
    submitBtn.disabled = false;
    successMsg.classList.add('show');
    setTimeout(() => successMsg.classList.remove('show'), 4000);
  }, 1500);
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function shakebtn() {
  submitBtn.style.animation = 'none';
  submitBtn.offsetHeight; // reflow
  submitBtn.style.animation = 'shake 0.4s ease';
}

// Add shake keyframe dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes shake {
    0%,100% { transform: translateX(0); }
    20%      { transform: translateX(-8px); }
    40%      { transform: translateX(8px); }
    60%      { transform: translateX(-5px); }
    80%      { transform: translateX(5px); }
  }
`;
document.head.appendChild(style);

// Reset email border color on input
document.getElementById('formEmail').addEventListener('input', function () {
  this.style.borderColor = '';
});

/* ----------------------------------------------------------
   6. RESUME BUTTON (placeholder)
   ---------------------------------------------------------- */
document.getElementById('resumeBtn').addEventListener('click', (e) => {
  e.preventDefault();
  alert('Resume download will be available once the PDF is uploaded!');
});

/* ----------------------------------------------------------
   7. SMOOTH SCROLL for all anchor links
   ---------------------------------------------------------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ----------------------------------------------------------
   8. CURSOR GLOW EFFECT on project cards
   ---------------------------------------------------------- */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width)  * 100;
    const y = ((e.clientY - rect.top)  / rect.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(0,200,255,0.06), var(--surface) 55%)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = 'var(--surface)';
  });
});
