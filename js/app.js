/* =========================================================
   KASERA WEB — LOGIKA INTERAKTIF HALAMAN
   ========================================================= */

(function () {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const data = window.KaseraWebData || { pricing: {}, modals: {} };

  /* 1. Toast Notifikasi */
  let toastTimer;
  function showToast(message) {
    const el = $('#toast');
    if (!el) return;
    el.innerHTML =
      '<svg class="ki sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#ki-kilau"></use></svg> ' +
      message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3400);
  }

  /* 2. Menu Mobile (Hamburger) */
  const menu = $('#mmenu');
  const ham = $('#ham');
  if (ham && menu) {
    ham.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      ham.setAttribute('aria-expanded', String(open));
      ham.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    });
  }

  /* 3. Smooth Scroll Navigasi */
  $$('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id.length < 2) return;
      const target = $(id);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      history.replaceState(null, '', id);

      if (menu && ham) {
        menu.classList.remove('open');
        ham.setAttribute('aria-expanded', 'false');
      }
    });
  });

  /* 4. Tab 7 Fitur Unggulan */
  $$('.tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.tab').forEach((item) => {
        const active = item === btn;
        item.classList.toggle('on', active);
        item.setAttribute('aria-selected', String(active));
      });
      $$('.panel').forEach((panel) => {
        panel.hidden = panel.dataset.panel !== btn.dataset.tab;
      });
    });
  });

  /* 5. Switcher Harga (Mingguan / Bulanan / Tahunan / Pro + Community) */
  const amtEl = $('#amt');
  const perEl = $('#per');
  const saveEl = $('#save');
  const planTitleEl = $('#planTitle');

  function applyPrice(cycleKey) {
    const plan = data.pricing[cycleKey];
    if (!plan || !amtEl || !perEl || !saveEl) return;
    amtEl.textContent = plan.amount;
    perEl.textContent = plan.period;
    saveEl.textContent = plan.note;
    saveEl.hidden = !plan.note;
    if (planTitleEl) {
      planTitleEl.textContent = cycleKey === 'c' ? 'Kasera Pro + Community' : 'Kasera Pro';
    }
  }

  $$('.sw button').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.sw button').forEach((item) => {
        const active = item === btn;
        item.classList.toggle('on', active);
        item.setAttribute('aria-pressed', String(active));
      });
      applyPrice(btn.dataset.p);
    });
  });

  /* 6. Modal Artikel Edukasi & Dokumen Legal */
  let lastFocus = null;
  const modal = $('#mo');
  const modalTitle = $('#mt');
  const modalBody = $('#mb');
  const modalClose = $('#mx');

  function openModal(id, fallbackTitle) {
    const entry = data.modals[id];
    if (!modal || !entry) return;
    lastFocus = document.activeElement;
    modalTitle.textContent = fallbackTitle || entry.title;
    modalBody.innerHTML = entry.html;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  $$('[data-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openModal(trigger.dataset.modal, trigger.dataset.title);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeModal();
    }
  });

  /* 7. Accordion FAQ */
  $$('.fqb').forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      const answer = $('#' + btn.getAttribute('aria-controls'));
      if (answer) answer.classList.toggle('open', open);
    });
  });

  /* 8. Tombol Google Play (Segera Hadir) */
  $$('[data-play]').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast('Versi Android segera rilis di Google Play Store! Coba versi Web App sekarang.');
    });
  });

  /* 9. Highlight Menu Aktif saat Scroll */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            $$('.nl').forEach((link) => {
              link.classList.toggle('on', link.getAttribute('href') === '#' + entry.target.id);
            });
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    $$('main section[id]').forEach((section) => io.observe(section));
  }
})();
