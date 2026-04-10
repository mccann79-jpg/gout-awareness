// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNav();
});

function updateActiveNav() {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

// ===== MOBILE NAV TOGGLE =====
const navToggle = document.getElementById('navToggle');
const navLinksEl = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinksEl.classList.toggle('open');
});

document.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
  link.addEventListener('click', () => navLinksEl.classList.remove('open'));
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== FORM SUBMISSION =====
const form = document.getElementById('registrationForm');
const submitBtn = document.getElementById('submitBtn');
const submitText = document.getElementById('submitText');
const submitSpinner = document.getElementById('submitSpinner');
const formMessage = document.getElementById('formMessage');
const successCard = document.getElementById('successCard');

// -----------------------------------------------------------------------
// SETUP: Replace this URL with your Google Apps Script Web App URL.
// See SETUP.md for full instructions.
// -----------------------------------------------------------------------
const SHEET_URL = 'https://script.google.com/macros/s/AKfycbybigrEgJt1Afd3FsqgpzJuingbbhhC0ZmUIxkCbUK17Vp3W8oluKwh7HdV6WxCQ_rG/exec';

function setLoading(loading) {
  submitBtn.disabled = loading;
  submitText.classList.toggle('hidden', loading);
  submitSpinner.classList.toggle('hidden', !loading);
}

function showMessage(msg, type) {
  formMessage.textContent = msg;
  formMessage.className = `form-message ${type}`;
}

function validateForm() {
  const required = form.querySelectorAll('[required]');
  let valid = true;
  required.forEach(field => {
    field.classList.remove('invalid');
    if (field.type === 'checkbox' && !field.checked) {
      field.closest('.form-group')?.classList.add('invalid');
      valid = false;
    } else if (!field.value.trim()) {
      field.classList.add('invalid');
      valid = false;
    }
  });
  return valid;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  formMessage.className = 'form-message';

  if (!validateForm()) {
    showMessage('Please fill in all required fields and agree to the waiver.', 'error');
    return;
  }

  setLoading(true);

  const data = {
    timestamp: new Date().toISOString(),
    firstName: form.firstName.value.trim(),
    lastName: form.lastName.value.trim(),
    email: form.email.value.trim(),
    phone: form.phone.value.trim(),
    dob: form.dob.value,
    category: form.category.value,
    shirtSize: form.shirtSize.value,
    emergencyName: form.emergencyName.value.trim(),
    emergencyPhone: form.emergencyPhone.value.trim(),
    mailingList: form.mailingList.checked ? 'Yes' : 'No',
  };

  // If no Sheet URL configured yet, simulate success for development
  if (SHEET_URL === 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE') {
    console.log('Form data (not yet connected to sheet):', data);
    await new Promise(r => setTimeout(r, 800));
    setLoading(false);
    form.classList.add('hidden');
    successCard.classList.remove('hidden');
    return;
  }

  try {
    await fetch(SHEET_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    setLoading(false);
    form.classList.add('hidden');
    successCard.classList.remove('hidden');
  } catch (err) {
    setLoading(false);
    showMessage('Something went wrong. Please try again or email us directly.', 'error');
    console.error(err);
  }
});

// Clear invalid state on input
form.querySelectorAll('input, select, textarea').forEach(field => {
  field.addEventListener('input', () => field.classList.remove('invalid'));
});

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .fact-card, .contact-card, .timeline-item').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// Add fade-in styles dynamically
const style = document.createElement('style');
style.textContent = `
  .fade-in { opacity: 0; transform: translateY(20px); transition: opacity 0.5s ease, transform 0.5s ease; }
  .fade-in.visible { opacity: 1; transform: translateY(0); }
`;
document.head.appendChild(style);
