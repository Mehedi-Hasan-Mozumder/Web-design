// Dynamic Footer Year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// Toast Helper
const toast = document.getElementById('toast');
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// Copy Email
const copyEmailBtn = document.getElementById('copyEmailBtn');
const emailText = document.getElementById('emailText').textContent.trim();

copyEmailBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(emailText);
    showToast('Email copied to clipboard!');
  } catch {
    showToast('Copy failed. Please copy manually.');
  }
});

// Project Filter Tabs
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hide');
      } else {
        card.classList.add('hide');
      }
    });
  });
});

// Animate Skill Bars on Scroll
const progressFills = document.querySelectorAll('.progress-fill');
const skillsSection = document.getElementById('skills');
let skillsAnimated = false;

function animateSkills() {
  if (skillsAnimated) return;
  const rect = skillsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    progressFills.forEach(bar => {
      bar.style.width = bar.dataset.width;
    });
    skillsAnimated = true;
  }
}
window.addEventListener('scroll', animateSkills);
window.addEventListener('load', animateSkills);

// Scroll To Top Button
const scrollTopBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
});
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Contact Form Demo Submit
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', e => {
  e.preventDefault();
  showToast('Message sent successfully!');
  contactForm.reset();
});

// CV Modal
const cvModal = document.getElementById('cvModal');
const openCvBtn = document.getElementById('openCvBtn');
const heroCvBtn = document.getElementById('heroCvBtn');
const closeCvBtn = document.getElementById('closeCvBtn');
const closeCvBtn2 = document.getElementById('closeCvBtn2');
const printCvBtn = document.getElementById('printCvBtn');

function openModal() {
  cvModal.classList.add('open');
}
function closeModal() {
  cvModal.classList.remove('open');
}

openCvBtn.addEventListener('click', openModal);
heroCvBtn.addEventListener('click', openModal);
closeCvBtn.addEventListener('click', closeModal);
closeCvBtn2.addEventListener('click', closeModal);
cvModal.addEventListener('click', e => {
  if (e.target === cvModal) closeModal();
});
printCvBtn.addEventListener('click', () => window.print());
