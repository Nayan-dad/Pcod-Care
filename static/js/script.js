/* ============================================================
   PCOD CARE — script.js
   Preserves ALL original toggle logic + adds premium animations
   ============================================================ */

// ── ORIGINAL ELEMENTS (IDs preserved exactly) ─────────────
const loginBtn       = document.getElementById("loginBtn");
const createBtn      = document.getElementById("createBtn");
const mainButton     = document.getElementById("mainButton");
const confirmPassword = document.getElementById("confirmPassword");
const actionInput    = document.getElementById("actionInput");
const email          = document.getElementById("email");
const mobile         = document.getElementById("mobile");

// ── HELPER: get parent input-group ────────────────────────
function getGroup(id) {
  return document.getElementById(id)?.closest?.('.input-group') ||
         document.getElementById(id + 'Group') ||
         null;
}

const emailGroup   = document.getElementById('emailGroup');
const mobileGroup  = document.getElementById('mobileGroup');
const confirmGroup = document.getElementById('confirmGroup');
const toggleTrack  = document.querySelector('.toggle-track');

// ── SHOW / HIDE FIELD WITH ANIMATION ─────────────────────
function showField(el, groupEl) {
  if (!el || !groupEl) return;
  el.style.display = '';
  groupEl.style.display = '';
  groupEl.classList.remove('slide-in');
  void groupEl.offsetWidth; // force reflow
  groupEl.classList.add('slide-in');
}

function hideField(el, groupEl) {
  if (!el || !groupEl) return;
  groupEl.style.display = 'none';
  el.style.display      = 'none';
}

// ── LOGIN MODE (original logic preserved) ─────────────────
loginBtn.addEventListener("click", () => {

  // Original class toggling
  loginBtn.classList.add("active-btn");
  createBtn.classList.remove("active-btn");

  // Slider visual
  toggleTrack.classList.remove('shifted');

  // Original field visibility (style.display matches original)
  confirmPassword.style.display = "none";
  email.style.display           = "none";
  mobile.style.display          = "none";

  if (emailGroup)   emailGroup.style.display   = "none";
  if (mobileGroup)  mobileGroup.style.display  = "none";
  if (confirmGroup) confirmGroup.style.display = "none";

  // Original button text + action
  mainButton.querySelector('.btn-text').innerText = "Login";
  mainButton.innerText = ""; // clear then rebuild
  mainButton.innerHTML = '<span class="btn-text">Login</span><div class="btn-shimmer"></div><div class="btn-ripple"></div>';

  actionInput.value = "login";

  // Premium: hide forgot link fade-in on login
  const forgot = document.querySelector('.forgot');
  if (forgot) forgot.style.opacity = '1';

  // Animate button
  animateButton();
});

// ── CREATE ACCOUNT MODE (original logic preserved) ────────
createBtn.addEventListener("click", () => {

  // Original class toggling
  createBtn.classList.add("active-btn");
  loginBtn.classList.remove("active-btn");

  // Slider visual
  toggleTrack.classList.add('shifted');

  // Original field visibility
  confirmPassword.style.display = "block";
  email.style.display           = "block";
  mobile.style.display          = "block";

  // Animate new fields in
  if (emailGroup) {
    emailGroup.style.display = '';
    emailGroup.classList.remove('slide-in');
    void emailGroup.offsetWidth;
    emailGroup.classList.add('slide-in');
  }
  if (mobileGroup) {
    setTimeout(() => {
      mobileGroup.style.display = '';
      mobileGroup.classList.remove('slide-in');
      void mobileGroup.offsetWidth;
      mobileGroup.classList.add('slide-in');
    }, 60);
  }
  if (confirmGroup) {
    setTimeout(() => {
      confirmGroup.style.display = '';
      confirmGroup.classList.remove('slide-in');
      void confirmGroup.offsetWidth;
      confirmGroup.classList.add('slide-in');
    }, 120);
  }

  // Original button text + action
  mainButton.innerHTML = '<span class="btn-text">Create Account</span><div class="btn-shimmer"></div><div class="btn-ripple"></div>';
  actionInput.value = "create";

  animateButton();
});

// ── BUTTON PULSE ON TOGGLE ────────────────────────────────
function animateButton() {
  mainButton.style.transform = 'scale(0.97)';
  setTimeout(() => { mainButton.style.transform = ''; }, 200);
}

// ── PASSWORD VISIBILITY TOGGLE ────────────────────────────
function togglePasswordVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    btn.innerHTML = `
      <svg class="eye-closed" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
        <line x1="1" y1="1" x2="23" y2="23"/>
      </svg>`;
  } else {
    input.type = 'password';
    btn.innerHTML = `
      <svg class="eye-open" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>`;
  }
}

// ── INPUT FOCUS RIPPLE ────────────────────────────────────
document.querySelectorAll('.login-card input').forEach(input => {
  input.addEventListener('focus', () => {
    const group = input.closest('.input-group');
    if (group) group.style.zIndex = '2';
  });
  input.addEventListener('blur', () => {
    const group = input.closest('.input-group');
    if (group) group.style.zIndex = '';
  });
});

// ── PARTICLES ─────────────────────────────────────────────
(function spawnParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const colors = ['#ff6fa5', '#b388ff', '#ffc1a6', '#ff9cc2', '#d4a4ff'];

  function createParticle() {
    const p = document.createElement('div');
    p.className = 'particle';

    const size   = Math.random() * 4 + 2;
    const color  = colors[Math.floor(Math.random() * colors.length)];
    const left   = Math.random() * 100;
    const delay  = Math.random() * 8;
    const dur    = Math.random() * 10 + 8;

    p.style.cssText = `
      width:${size}px; height:${size}px;
      background:${color};
      left:${left}%;
      bottom:-10px;
      animation-delay:${delay}s;
      animation-duration:${dur}s;
      box-shadow: 0 0 ${size * 2}px ${color};
    `;
    container.appendChild(p);
    setTimeout(() => p.remove(), (dur + delay) * 1000);
  }

  // Initial batch
  for (let i = 0; i < 16; i++) createParticle();

  // Continuous
  setInterval(() => {
    if (document.querySelectorAll('.particle').length < 30) {
      createParticle();
    }
  }, 700);
})();

// ── CARD ENTRANCE STAGGER ─────────────────────────────────
(function staggerInputs() {
  const inputs = document.querySelectorAll('.input-group');
  inputs.forEach((g, i) => {
    g.style.animationDelay = `${0.1 + i * 0.08}s`;
  });
})();

// ── MAGNETIC BUTTON EFFECT ────────────────────────────────
(function magneticButton() {
  const btn = document.getElementById('mainButton');
  if (!btn) return;

  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translateY(-2px) translate(${x * 0.1}px, ${y * 0.15}px)`;
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
})();
