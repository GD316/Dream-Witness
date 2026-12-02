(() => {
  const bagKey = 'dream-witness:bag';
  const loadBag = () => {
    try {
      const value = JSON.parse(window.localStorage.getItem(bagKey) || '[]');
      return Array.isArray(value) ? value : [];
    } catch { return []; }
  };
  const saveBag = (bag) => {
    try { window.localStorage.setItem(bagKey, JSON.stringify(bag)); } catch { /* Keep the current view usable. */ }
  };
  const formatPrice = (value) => `$${Number(value || 0).toFixed(0)}`;

  let dialog = document.querySelector('#bag-dialog');
  if (!dialog) {
    dialog = document.createElement('dialog');
    dialog.className = 'bag-dialog';
    dialog.id = 'bag-dialog';
    dialog.setAttribute('aria-labelledby', 'bag-title');
    dialog.innerHTML = `
      <div class="bag-dialog-panel">
        <div class="bag-dialog-header">
          <div><p class="eyebrow">DREAM WITNESS</p><h2 id="bag-title">YOUR BAG</h2></div>
          <button type="button" class="bag-close" id="close-bag" aria-label="Close shopping bag">×</button>
        </div>
        <div class="bag-items" id="bag-items"></div>
        <p class="bag-empty" id="bag-empty">Your bag is waiting for its first piece.</p>
        <div class="bag-total-row"><span>SUBTOTAL</span><strong id="bag-subtotal">$0</strong></div>
        <p class="bag-checkout-note">Subtotal shown in USD.</p>
        <button class="bag-checkout-button" id="bag-checkout" type="button">CONTINUE TO CHECKOUT</button>
        <p class="checkout-status" id="checkout-status" role="status" aria-live="polite"></p>
      </div>`;
    document.body.append(dialog);
  }

  const bagItems = dialog.querySelector('#bag-items');
  const bagEmpty = dialog.querySelector('#bag-empty');
  const bagSubtotal = dialog.querySelector('#bag-subtotal');
  const checkoutButton = dialog.querySelector('#bag-checkout');
  const render = () => {
    const bag = loadBag();
    const count = bag.reduce((total, item) => total + (Number(item.quantity) || 0), 0);
    document.querySelectorAll('.bag-count').forEach((badge) => { badge.textContent = String(count); });
    document.querySelectorAll('.bag-icon').forEach((icon) => {
      icon.setAttribute('aria-label', `Open shopping bag, ${count} ${count === 1 ? 'item' : 'items'}`);
    });
    if (bagItems) bagItems.replaceChildren();
    if (bagEmpty) bagEmpty.hidden = bag.length > 0;
    if (checkoutButton) checkoutButton.disabled = bag.length === 0;
    if (bagSubtotal) bagSubtotal.textContent = formatPrice(bag.reduce((total, item) => total + (Number(item.price) || 0) * (Number(item.quantity) || 0), 0));

    bag.forEach((item) => {
      const row = document.createElement('article');
      row.className = 'bag-line';
      const image = document.createElement('img');
      image.src = item.image || '';
      image.alt = '';
      image.loading = 'lazy';
      image.decoding = 'async';
      const noCropSkus = new Set(['broken-sigil-pendant', 'forbidden-talisman-keyring', 'vigil-maw-ring', 'witness-pearl-choker', 'claw-relic-ear-cuff', 'red-eye-reliquary-pendant']);
      if (item.imageFit === 'contain' || noCropSkus.has(item.sku)) image.classList.add('is-contained');
      const knownPositions = { 'nocturne-mesh-top': 'right center', 'velvet-veil-set': 'right center' };
      image.style.objectPosition = item.imagePosition || knownPositions[item.sku] || 'center';
      const copy = document.createElement('div');
      const name = document.createElement('p');
      name.className = 'bag-line-name';
      name.textContent = item.name || 'Dream Witness piece';
      const meta = document.createElement('p');
      meta.className = 'bag-line-meta';
      meta.textContent = `${item.option || 'One Size'} · Qty ${item.quantity || 1}`;
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'bag-remove';
      remove.textContent = 'REMOVE';
      remove.addEventListener('click', () => {
        const updated = loadBag().filter((line) => !(line.sku === item.sku && line.option === item.option));
        saveBag(updated);
        render();
        window.dispatchEvent(new Event('dream-witness:bag-updated'));
      });
      copy.append(name, meta, remove);
      const price = document.createElement('span');
      price.className = 'bag-line-price';
      price.textContent = formatPrice((Number(item.price) || 0) * (Number(item.quantity) || 1));
      row.append(image, copy, price);
      bagItems?.append(row);
    });
  };

  render();
  document.querySelectorAll('.bag-icon').forEach((button) => {
    button.addEventListener('click', () => {
      render();
      if (!dialog.open) dialog.showModal();
    });
  });
  dialog.querySelector('#close-bag')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  checkoutButton?.addEventListener('click', () => {
    if (loadBag().length) window.location.href = 'checkout.html';
  });
  window.addEventListener('storage', (event) => {
    if (event.key === bagKey || event.key === null) render();
  });
  window.addEventListener('dream-witness:bag-updated', render);
})();
