// DABO Uzbekistan product site: small helpers. Every page works without this file.
(() => {
  const top = document.querySelector('.top');
  const onScroll = () => top && top.classList.toggle('scrolled', window.scrollY > 6);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // the line chips follow the section in view
  const bar = document.querySelector('.chips');
  const chips = bar ? [...bar.querySelectorAll('a')] : [];
  if (chips.length && 'IntersectionObserver' in window) {
    const byId = new Map(chips.map((c) => [c.hash.slice(1), c]));
    let current = null;
    const io = new IntersectionObserver((entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        const chip = byId.get(en.target.id);
        if (!chip || chip === current) continue;
        if (current) current.removeAttribute('aria-current');
        chip.setAttribute('aria-current', 'true');
        current = chip;
        const left = chip.offsetLeft - (bar.clientWidth - chip.offsetWidth) / 2;
        bar.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
      }
    }, { rootMargin: '-35% 0px -60% 0px' });
    document.querySelectorAll('.line[id]').forEach((s) => io.observe(s));
  }

  // copy the product's name for the Telegram message
  for (const b of document.querySelectorAll('[data-copy]')) {
    if (!navigator.clipboard || !window.isSecureContext) continue;
    b.hidden = false;
    const label = b.textContent;
    b.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(b.dataset.copy);
        b.textContent = b.dataset.done;
        b.disabled = true;
        setTimeout(() => { b.textContent = label; b.disabled = false; }, 1800);
      } catch (err) { /* the name stays on the page to copy by hand */ }
    });
  }

  // phones: the price and order button stay at the bottom whenever the buy box is out of view
  const buy = document.getElementById('buy');
  const buybar = document.querySelector('.buybar');
  if (buy && buybar && 'IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => buybar.classList.toggle('on', !en.isIntersecting), { threshold: 0.6 }).observe(buy);
  }
})();
