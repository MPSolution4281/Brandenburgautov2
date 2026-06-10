// Nav dropdown — hover on desktop, click toggle on touch
document.querySelectorAll('.nav-has-drop').forEach(li => {
  const btn = li.querySelector('.nav-drop-btn');
  const setOpen = (open) => {
    li.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  };
  // Click/touch toggle
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const opening = !li.classList.contains('open');
    document.querySelectorAll('.nav-has-drop').forEach(other => {
      other.classList.remove('open');
      other.querySelector('.nav-drop-btn').setAttribute('aria-expanded', 'false');
    });
    setOpen(opening);
  });
  // Close on outside click
  document.addEventListener('click', () => setOpen(false));
  li.querySelector('.nav-dropdown').addEventListener('click', e => e.stopPropagation());
});

// Mobile service dropdown
document.querySelectorAll('.mob-drop-grp').forEach(grp => {
  grp.querySelector('.mob-drop-grp-lbl').addEventListener('click', () => {
    grp.classList.toggle('open');
  });
});

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
revealEls.forEach(el => io.observe(el));

// Sticky nav
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav?.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// Active nav link
const current = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  if (a.getAttribute('href') === current) a.classList.add('active');
});

// Mobile nav toggle
const ham = document.querySelector('.hamburger');
const mob = document.querySelector('.mob-nav');
if (ham && mob) {
  ham.addEventListener('click', () => {
    const open = mob.classList.toggle('open');
    const [s1, s2, s3] = ham.querySelectorAll('span');
    if (open) {
      s1.style.transform = 'rotate(45deg) translate(5px,5px)';
      s2.style.opacity = '0';
      s3.style.transform = 'rotate(-45deg) translate(5px,-5px)';
    } else {
      [s1, s2, s3].forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });
}

// FAQ accordion
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const ans = btn.nextElementSibling;
    const wasOpen = btn.classList.contains('open');
    document.querySelectorAll('.faq-q').forEach(b => {
      b.classList.remove('open');
      b.nextElementSibling?.classList.remove('open');
    });
    if (!wasOpen) { btn.classList.add('open'); ans.classList.add('open'); }
  });
});

// Contact form
const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    btn.textContent = 'Sender…';
    btn.disabled = true;
    setTimeout(() => {
      form.reset();
      btn.textContent = 'Send besked';
      btn.disabled = false;
      const msg = document.querySelector('.form-success');
      if (msg) { msg.classList.add('show'); setTimeout(() => msg.classList.remove('show'), 5000); }
    }, 1200);
  });
}
