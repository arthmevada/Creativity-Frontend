// Scroll reveal
  const revEls = document.querySelectorAll('.reveal');
  const revObs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('in'), i * 85);
        revObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.07 });
  revEls.forEach(el => revObs.observe(el));

  // Skill bar animation
  const barObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.sp-bar-fill').forEach(bar => {
          bar.style.width = bar.dataset.w + '%';
        });
        barObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.skill-pill').forEach(p => barObs.observe(p));

  // Active nav
  const navSecs = document.querySelectorAll('section[id]');
  const navAs = document.querySelectorAll('.nav-links a[href^="#"]');
  window.addEventListener('scroll', () => {
    let cur = '';
    navSecs.forEach(s => { if (window.scrollY >= s.offsetTop - 160) cur = s.id; });
    navAs.forEach(a => { a.style.color = a.getAttribute('href') === '#' + cur ? 'var(--text)' : ''; });
  });

  // CGPA counter
  const cgpaEl = document.getElementById('cgpa-counter');
  const cgpaObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const start = performance.now();
        const run = now => {
          const t = Math.min((now - start) / 1400, 1);
          const ease = 1 - Math.pow(1 - t, 4);
          cgpaEl.textContent = (ease * 8.3).toFixed(1);
          if (t < 1) requestAnimationFrame(run);
        };
        requestAnimationFrame(run);
        cgpaObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  if (cgpaEl) cgpaObs.observe(cgpaEl);