/* =========================================
   script.js — Sudhir Jadhav Portfolio
========================================= */

/* =========================================
   1. CANVAS PARTICLE BACKGROUND
========================================= */
(function initCanvas() {
  const canvas  = document.getElementById('bg-canvas');
  const ctx     = canvas.getContext('2d');
  const ACCENT  = [0, 212, 180];
  const COUNT   = 60;
  const MAX_D   = 140;
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function Particle() {
    this.x  = Math.random() * W;
    this.y  = Math.random() * H;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.r  = Math.random() * 1.5 + 0.5;
    this.a  = Math.random() * 0.4 + 0.1;
  }

  function init() {
    particles = [];
    for (let i = 0; i < COUNT; i++) particles.push(new Particle());
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // Move
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;

      // Draw dot
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${ACCENT[0]},${ACCENT[1]},${ACCENT[2]},${p.a})`;
      ctx.fill();

      // Draw connecting lines
      for (let j = i + 1; j < particles.length; j++) {
        const q  = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const d  = Math.sqrt(dx * dx + dy * dy);

        if (d < MAX_D) {
          const opacity = (1 - d / MAX_D) * 0.08;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${ACCENT[0]},${ACCENT[1]},${ACCENT[2]},${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }

  resize();
  init();
  draw();
  window.addEventListener('resize', () => { resize(); init(); });
})();


/* =========================================
   2. CUSTOM CURSOR
========================================= */
(function initCursor() {
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button, .skill-card, .project-card').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
  });
})();


/* =========================================
   3. NAVBAR — scroll + active link
========================================= */
(function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    // Sticky glass effect
    if (window.scrollY > 60) navbar.classList.add('scrolled');
    else                      navbar.classList.remove('scrolled');

    // Active link highlight
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navLinks.forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === '#' + current) a.classList.add('active');
    });

    // Back-to-top button
    const btn = document.getElementById('back-top');
    if (window.scrollY > 400) btn.classList.add('visible');
    else                       btn.classList.remove('visible');
  });
})();


/* =========================================
   4. MOBILE MENU TOGGLE
========================================= */
(function initMobileMenu() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
})();


/* =========================================
   5. TYPING / TYPEWRITER EFFECT (hero title)
========================================= */
(function initTyping() {
  const titles  = ['.NET Developer', 'Enterprise Architect', 'API Specialist', 'Azure Developer'];
  const titleEl = document.querySelector('.hero-title');
  if (!titleEl) return;

  let tIdx = 0, cIdx = 0, deleting = false;

  function type() {
    const current = titles[tIdx];

    if (!deleting) {
      titleEl.textContent = current.slice(0, cIdx + 1) + ' |';
      cIdx++;
      if (cIdx === current.length) {
        deleting = true;
        setTimeout(type, 2000);
        return;
      }
    } else {
      titleEl.textContent = current.slice(0, cIdx - 1) + ' |';
      cIdx--;
      if (cIdx === 0) {
        deleting = false;
        tIdx = (tIdx + 1) % titles.length;
      }
    }
    setTimeout(type, deleting ? 60 : 100);
  }

  // Start after a short delay so page feels settled
  setTimeout(type, 1200);
})();


/* =========================================
   6. SCROLL REVEAL (Intersection Observer)
========================================= */
(function initReveal() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');

          // Trigger skill-bar fills inside newly-visible containers
          entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
            bar.style.width = bar.dataset.width + '%';
          });
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal, .timeline-item').forEach(el => observer.observe(el));
})();


/* =========================================
   7. SKILL-BAR ANIMATION (section-level)
========================================= */
(function initSkillBars() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
            setTimeout(() => { bar.style.width = bar.dataset.width + '%'; }, 200);
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll('#skills').forEach(el => observer.observe(el));
})();


/* =========================================
   8. COUNTER ANIMATION (About stats)
========================================= */
(function initCounters() {
  function animateCounter(el, target) {
    let current = 0;
    const step  = target / 40;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + (el.dataset.suffix || '');
    }, 40);
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.fact-num').forEach(el => {
            const target = parseInt(el.textContent);
            const suffix = el.textContent.replace(/[0-9]/g, '');
            el.dataset.suffix = suffix;
            animateCounter(el, target);
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  document.querySelectorAll('.about-facts').forEach(el => observer.observe(el));
})();


/* =========================================
   9. HERO PARALLAX (mouse move)
========================================= */
(function initParallax() {
  document.addEventListener('mousemove', e => {
    const x      = (e.clientX / window.innerWidth  - 0.5) * 20;
    const y      = (e.clientY / window.innerHeight - 0.5) * 20;
    const avatar = document.querySelector('.avatar-placeholder');
    if (avatar) {
      avatar.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    }
  });
})();


/* =========================================
   10. CONTACT FORM SUBMISSION
========================================= */
(function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const btn = this.querySelector('.btn-send');
    btn.innerHTML  = '<i class="bi bi-hourglass-split"></i> Sending...';
    btn.disabled   = true;

    // Simulate async send — replace with real fetch() call to your backend
    setTimeout(() => {
      btn.style.display = 'none';
      document.getElementById('form-success').style.display = 'block';
      this.reset();
    }, 1800);
  });
})();
