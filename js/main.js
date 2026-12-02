(() => {
  const slides = [...document.querySelectorAll('.hero-slide')];
  const dots = [...document.querySelectorAll('.hero-dot')];
  const hero = document.querySelector('.hero');
  const autoplayToggle = document.querySelector('.hero-autoplay-toggle');
  let activeIndex = 0;
  let timer = null;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let autoplayPaused = reducedMotion;

  function syncAutoplayControl() {
    if (!autoplayToggle) return;
    autoplayToggle.setAttribute('aria-pressed', String(autoplayPaused));
    autoplayToggle.setAttribute('aria-label', autoplayPaused ? 'Play banner rotation' : 'Pause banner rotation');
  }

  function syncBannerVideo() {
    const video = slides[1]?.querySelector('.hero-banner-video');
    if (!video) return;
    if (activeIndex === 1 && !document.hidden && !reducedMotion && !autoplayPaused) {
      const playback = video.play();
      if (playback && typeof playback.catch === 'function') playback.catch(() => {});
    } else {
      video.pause();
    }
  }
  function showSlide(index, announce = false) {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === activeIndex;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    dots.forEach((dot, i) => {
      const active = i === activeIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-current', String(active));
    });
    if (announce) {
      const live = document.querySelector('.slide-status');
      if (live) live.textContent = `Banner ${activeIndex + 1} of ${slides.length}`;
    }
    hero?.classList.toggle('shows-mirror-tear', activeIndex === 2);
    syncBannerVideo();
  }

  function stopAutoplay() {
    if (timer) window.clearInterval(timer);
    timer = null;
  }
  function startAutoplay() {
    stopAutoplay();
    if (autoplayPaused || document.hidden) return;
    timer = window.setInterval(() => showSlide(activeIndex + 1), 7800);
  }

  dots.forEach((dot) => dot.addEventListener('click', () => {
    showSlide(Number(dot.dataset.goTo), true);
    startAutoplay();
  }));
  autoplayToggle?.addEventListener('click', () => {
    autoplayPaused = !autoplayPaused;
    syncAutoplayControl();
    if (autoplayPaused) stopAutoplay();
    else startAutoplay();
    syncBannerVideo();
  });
  syncAutoplayControl();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAutoplay();
      slides[1]?.querySelector('.hero-banner-video')?.pause();
    } else {
      startAutoplay();
      syncBannerVideo();
    }
  });
  startAutoplay();

  document.querySelectorAll('.wishlist-mark').forEach((button) => {
    const productId = button.dataset.productId;
    const productName = button.dataset.productName || 'item';
    const storageKey = `dream-witness:wishlist:${productId}`;
    const setSaved = (saved) => {
      button.setAttribute('aria-pressed', String(saved));
      button.setAttribute('aria-label', `${saved ? 'Remove' : 'Add'} ${productName} ${saved ? 'from' : 'to'} wishlist`);
    };

    try {
      setSaved(window.localStorage.getItem(storageKey) === 'true');
    } catch {
      setSaved(false);
    }

    button.addEventListener('click', () => {
      const saved = button.getAttribute('aria-pressed') !== 'true';
      setSaved(saved);
      try {
        window.localStorage.setItem(storageKey, String(saved));
      } catch {
        // The button still works for this page view when local storage is blocked.
      }
    });
  });

  const toggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.primary-navigation');
  function closeMenu() {
    if (!toggle || !navigation) return;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('is-open');
  }
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navigation?.classList.toggle('is-open', open);
  });
  navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', (event) => {
    if (!navigation?.classList.contains('is-open')) return;
    if (!navigation.contains(event.target) && !toggle?.contains(event.target)) closeMenu();
  });
})();
