/* ===== helpers ===== */
document.getElementById('year').textContent = new Date().getFullYear();

/* ===== typed subtitle ===== */
document.addEventListener('DOMContentLoaded', () => {
  new Typed('#typed', {
    strings: ['a Java Developer', 'a UI Designer', 'a Problem Solver', 'a Lifelong Learner'],
    typeSpeed: 80,
    backSpeed: 50,
    loop: true
  });
});

/* ===== mobile nav toggle ===== */
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
navToggle && navToggle.addEventListener('click', () => navMenu.classList.toggle('show'));

/* ===== smooth scroll for internal links ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e){
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      e.preventDefault();
      const offset = 72; // header offset
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
      if(navMenu.classList.contains('show')) navMenu.classList.remove('show');
    }
  });
});

/* ===== theme cycle: dark -> light -> bw ===== */
const themeBtn = document.getElementById('theme-button');
const body = document.body;
const themeOrder = ['dark','light','bw'];
let current = themeOrder.indexOf(body.dataset.theme || 'dark');

themeBtn.addEventListener('click', () => {
  current = (current + 1) % themeOrder.length;
  const next = themeOrder[current];
  body.dataset.theme = next;
  const icon = themeBtn.querySelector('i');
  if(next === 'dark'){ icon.className = 'uil uil-moon'; }
  else if(next === 'light'){ icon.className = 'uil uil-sun'; }
  else { icon.className = 'uil uil-circle'; } // bw indicator
});

/* ===== profile image upload preview ===== */
const profileUpload = document.getElementById('profile-upload');
const profileImg = document.getElementById('profile-img');
if(profileUpload){
  profileUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => profileImg.src = ev.target.result;
    reader.readAsDataURL(file);
  });
}

/* ===== certificate preview modal ===== */
const pdfModal = document.getElementById('pdf-modal');
const pdfFrame = document.getElementById('pdf-frame');
const modalClose = document.getElementById('modal-close');

document.querySelectorAll('.btn-view').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const pdf = e.currentTarget.dataset.pdf;
    if(!pdf) return alert('PDF path not set. Put your PDF inside assets/pdf and set data-pdf attribute.');
    pdfFrame.src = pdf;
    pdfModal.setAttribute('aria-hidden','false');
  });
});

modalClose && modalClose.addEventListener('click', () => {
  pdfFrame.src = '';
  pdfModal.setAttribute('aria-hidden','true');
});
pdfModal && pdfModal.addEventListener('click', (e) => {
  if(e.target === pdfModal){ pdfFrame.src=''; pdfModal.setAttribute('aria-hidden','true'); }
});

/* clicking certificate card also opens preview */
document.querySelectorAll('.certificate-card').forEach(card => {
  card.addEventListener('click', () => {
    const pdf = card.dataset.pdf;
    if(pdf){ pdfFrame.src = pdf; pdfModal.setAttribute('aria-hidden','false'); }
  });
});

/* ===== resume preview ===== */
const cvPreviewBtn = document.getElementById('cv-preview-btn');
const resumePreview = document.getElementById('resume-preview');
cvPreviewBtn && cvPreviewBtn.addEventListener('click', () => {
  const path = 'assets/pdf/ayush-resume.pdf';
  resumePreview.innerHTML = `<iframe src="${path}" style="width:100%;height:360px;border:none;border-radius:8px"></iframe>`;
});

/* ===== contact form demo behavior ===== */
const contactForm = document.getElementById('contact-form');
const contactSuccess = document.getElementById('contact-success');
const contactSend = document.getElementById('contact-send');

if(contactForm){
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    contactSuccess.textContent = 'Thanks — this is a demo form. Replace action with a real endpoint (Formspree, EmailJS, etc.) to send messages.';
    contactSuccess.setAttribute('aria-hidden','false');
    contactForm.reset();
  });
}

/* ===== handy keyboard: close modal on ESC ===== */
document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape'){
    if(pdfModal) { pdfFrame.src=''; pdfModal.setAttribute('aria-hidden','true'); }
  }
});
