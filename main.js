/**
 * SANTHOSH KUMAR S - PORTFOLIO INTERACTIVITY SCRIPT
 * Full-Stack & AI/ML Software Developer
 */

document.addEventListener('DOMContentLoaded', () => {
  initAmbientCanvas();
  initRoleCycler();
  initNavScroll();
  initMobileMenu();
  initSkillsFilter();
  initEventLensSimulator();
  initSgpaCalculator();
  initResumeModal();
  initCopyButtons();
  initContactForm();
});

/* ==========================================================================
   1. AMBIENT INTERACTIVE CANVAS (Purple Star & Constellation Network)
   ========================================================================== */
function initAmbientCanvas() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  const particleCount = window.innerWidth < 768 ? 35 : 75;
  const maxDistance = 140;

  const mouse = {
    x: null,
    y: null,
    radius: 120
  };

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = (Math.random() - 0.5) * 0.45;
      this.radius = Math.random() * 2 + 0.8;
      // Vibrant purple shades
      const colors = ['#c084fc', '#a855f7', '#8b5cf6', '#e9d5ff'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.baseAlpha = Math.random() * 0.5 + 0.25;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse gentle repulsion
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          this.x -= Math.cos(angle) * force * 1.5;
          this.y -= Math.sin(angle) * force * 1.5;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.baseAlpha;
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#a855f7';
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw connecting purple lines
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const alpha = (1 - dist / maxDistance) * 0.22;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = '#a855f7';
          ctx.globalAlpha = alpha;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   2. HERO ROLE CYCLER (Typewriter / Rotator)
   ========================================================================== */
function initRoleCycler() {
  const roleEl = document.getElementById('role-cycler');
  if (!roleEl) return;

  const roles = [
    'AI/ML Face Recognition',
    'Full-Stack Developer (Next.js + FastAPI)',
    'PyTorch & 512-D FaceNet Embeddings',
    'Concurrent Pipelines (ThreadPoolExecutor)',
    'VLSI & Embedded Systems Background'
  ];

  let currentRoleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let delay = 100;

  function type() {
    const currentRole = roles[currentRoleIdx];

    if (isDeleting) {
      charIdx--;
      delay = 45;
    } else {
      charIdx++;
      delay = 85;
    }

    roleEl.textContent = currentRole.substring(0, charIdx);

    if (!isDeleting && charIdx === currentRole.length) {
      delay = 2000; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      currentRoleIdx = (currentRoleIdx + 1) % roles.length;
      delay = 400; // Pause before typing next
    }

    setTimeout(type, delay);
  }

  type();
}

/* ==========================================================================
   3. NAVIGATION SCROLL & ACTIVE SPY
   ========================================================================== */
function initNavScroll() {
  const header = document.getElementById('header');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');

  function onScroll() {
    const scrollY = window.pageYOffset;

    // Header background change
    if (scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll spy
    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ==========================================================================
   4. MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-nav-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const mobileResumeBtn = document.getElementById('mobile-resume-btn');
  const resumeModal = document.getElementById('resume-modal');

  if (!toggleBtn || !drawer) return;

  function toggleMenu() {
    const isOpen = drawer.classList.contains('open');
    if (isOpen) {
      drawer.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    } else {
      drawer.classList.add('open');
      toggleBtn.setAttribute('aria-expanded', 'true');
    }
  }

  toggleBtn.addEventListener('click', toggleMenu);

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });

  if (mobileResumeBtn && resumeModal) {
    mobileResumeBtn.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      resumeModal.classList.add('open');
      resumeModal.setAttribute('aria-hidden', 'false');
    });
  }
}

/* ==========================================================================
   5. SKILLS MATRIX FILTERING
   ========================================================================== */
function initSkillsFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.skill-category-card');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.getAttribute('data-filter');

      cards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('is-hidden');
          // Trigger smooth bar animation
          const fills = card.querySelectorAll('.skill-bar-fill');
          fills.forEach(fill => {
            const width = fill.style.width;
            fill.style.width = '0%';
            setTimeout(() => { fill.style.width = width; }, 50);
          });
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });
}

/* ==========================================================================
   6. EVENTLENS AI COSINE SIMILARITY TESTER SIMULATION
   ========================================================================== */
function initEventLensSimulator() {
  const triggerBtn = document.getElementById('sim-trigger-btn');
  const statusEl = document.getElementById('sim-status');
  const scoreEl = document.getElementById('sim-score');
  const matchEl = document.getElementById('sim-match');

  if (!triggerBtn || !statusEl || !scoreEl || !matchEl) return;

  const mockSamples = [
    { score: 0.9942, label: 'Santhosh Kumar S (99.4% Match)', color: '#34d399' },
    { score: 0.9880, label: 'Attendee #104 (98.8% Match)', color: '#34d399' },
    { score: 0.9765, label: 'M. Chen (97.7% Match)', color: '#34d399' },
    { score: 0.9820, label: 'Sarah J. Lee (98.2% Match)', color: '#34d399' }
  ];

  let sampleIdx = 0;
  let isRunning = false;

  triggerBtn.addEventListener('click', () => {
    if (isRunning) return;
    isRunning = true;
    triggerBtn.disabled = true;

    const sample = mockSamples[sampleIdx % mockSamples.length];
    sampleIdx++;

    statusEl.textContent = 'Status: Extracting face ROI with OpenCV...';
    scoreEl.textContent = 'Computing...';
    matchEl.textContent = 'Searching...';
    matchEl.style.color = '#c084fc';

    setTimeout(() => {
      statusEl.textContent = 'Status: Generating 512-D InceptionResnetV1 embedding...';
    }, 700);

    setTimeout(() => {
      statusEl.textContent = 'Status: Evaluating Cosine Distance against gallery...';
    }, 1400);

    setTimeout(() => {
      statusEl.textContent = 'Status: Match identified via ThreadPool pipeline!';
      scoreEl.textContent = sample.score.toFixed(4);
      matchEl.textContent = sample.label;
      matchEl.style.color = sample.color;

      triggerBtn.disabled = false;
      isRunning = false;
    }, 2100);
  });
}

/* ==========================================================================
   7. MINI SGPA CALCULATOR SIMULATOR
   ========================================================================== */
function initSgpaCalculator() {
  const select1 = document.getElementById('calc-grade-1');
  const select2 = document.getElementById('calc-grade-2');
  const calcBtn = document.getElementById('calc-btn');
  const scoreDisplay = document.getElementById('calc-score');

  if (!select1 || !select2 || !calcBtn || !scoreDisplay) return;

  function calculate() {
    const grade1 = parseFloat(select1.value) || 0; // 4 credits
    const grade2 = parseFloat(select2.value) || 0; // 3 credits

    const totalCredits = 4 + 3; // 7 credits
    const totalPoints = (grade1 * 4) + (grade2 * 3);
    const sgpa = (totalPoints / totalCredits).toFixed(2);

    scoreDisplay.textContent = sgpa;
    scoreDisplay.style.transform = 'scale(1.15)';
    setTimeout(() => {
      scoreDisplay.style.transform = 'scale(1)';
    }, 200);
  }

  calcBtn.addEventListener('click', calculate);
  select1.addEventListener('change', calculate);
  select2.addEventListener('change', calculate);
}

/* ==========================================================================
   8. RESUME MODAL & PRINT HANDLER
   ========================================================================== */
function initResumeModal() {
  const modal = document.getElementById('resume-modal');
  const openBtn = document.getElementById('resume-open-btn');
  const heroTrigger = document.getElementById('hero-resume-trigger');
  const closeBtn = document.getElementById('modal-close-btn');
  const printBtn = document.getElementById('resume-print-btn');

  if (!modal) return;

  function openModal() {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (openBtn) openBtn.addEventListener('click', openModal);
  if (heroTrigger) heroTrigger.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

/* ==========================================================================
   9. COPY TO CLIPBOARD BUTTONS WITH TOAST FEEDBACK
   ========================================================================== */
function initCopyButtons() {
  const copyBtns = document.querySelectorAll('.copy-btn');
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');

  let toastTimeout;

  function showToast(message) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add('show');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 2500);
  }

  copyBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Copied "${textToCopy}" to clipboard!`);
        }).catch(() => {
          fallbackCopy(textToCopy);
        });
      } else {
        fallbackCopy(textToCopy);
      }
    });
  });

  function fallbackCopy(text) {
    const input = document.createElement('input');
    input.value = text;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    document.body.removeChild(input);
    showToast(`Copied "${text}" to clipboard!`);
  }
}

/* ==========================================================================
   10. CONTACT FORM INTERACTIVE VALIDATION & SUBMISSION
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');
  const submitBtn = document.getElementById('form-submit-btn');
  const successBanner = document.getElementById('form-success-banner');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const messageError = document.getElementById('message-error');

  if (!form) return;

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Validate Name
    if (!nameInput.value.trim()) {
      nameError.classList.add('visible');
      nameInput.style.borderColor = '#f87171';
      isValid = false;
    } else {
      nameError.classList.remove('visible');
      nameInput.style.borderColor = '';
    }

    // Validate Email
    if (!emailInput.value.trim() || !validateEmail(emailInput.value.trim())) {
      emailError.classList.add('visible');
      emailInput.style.borderColor = '#f87171';
      isValid = false;
    } else {
      emailError.classList.remove('visible');
      emailInput.style.borderColor = '';
    }

    // Validate Message
    if (!messageInput.value.trim()) {
      messageError.classList.add('visible');
      messageInput.style.borderColor = '#f87171';
      isValid = false;
    } else {
      messageError.classList.remove('visible');
      messageInput.style.borderColor = '';
    }

    if (!isValid) return;

    // Simulate submission state
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Sending...</span>`;

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;

      form.reset();
      if (successBanner) {
        successBanner.classList.add('show');
        successBanner.setAttribute('aria-hidden', 'false');

        setTimeout(() => {
          successBanner.classList.remove('show');
          successBanner.setAttribute('aria-hidden', 'true');
        }, 5000);
      }
    }, 900);
  });

  // Clear errors on input
  [nameInput, emailInput, messageInput].forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => {
      input.style.borderColor = '';
      const err = input.parentElement.querySelector('.field-error');
      if (err) err.classList.remove('visible');
    });
  });
}
