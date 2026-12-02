(() => {
  const bagKey = 'dream-witness:bag';
  const shippingFee = 8;
  const layout = document.querySelector('#checkout-layout');
  const emptyState = document.querySelector('#checkout-empty');
  const completeState = document.querySelector('#checkout-complete');
  const itemsNode = document.querySelector('#checkout-items');
  const form = document.querySelector('#checkout-form');
  const submitButton = document.querySelector('#place-demo-order');
  const money = (value) => '$' + Number(value || 0).toFixed(0);
  const loadBag = () => {
    try {
      const value = JSON.parse(window.localStorage.getItem(bagKey) || '[]');
      return Array.isArray(value) ? value : [];
    } catch { return []; }
  };
  const saveBag = (bag) => {
    try { window.localStorage.setItem(bagKey, JSON.stringify(bag)); } catch { /* Continue without storing customer information. */ }
  };
  const render = () => {
    const bag = loadBag();
    const hasItems = bag.length > 0;
    if (layout) layout.hidden = !hasItems;
    if (emptyState) emptyState.hidden = hasItems;
    if (submitButton) submitButton.disabled = !hasItems;
    if (itemsNode) itemsNode.replaceChildren();

    let subtotal = 0;
    bag.forEach((item) => {
      const quantity = Number(item.quantity) || 1;
      const price = Number(item.price) || 0;
      subtotal += price * quantity;
      const row = document.createElement('article');
      row.className = 'checkout-item';
      const image = document.createElement('img');
      image.src = item.image || '';
      image.alt = '';
      image.loading = 'lazy';
      image.decoding = 'async';
      const noCropSkus = new Set(['broken-sigil-pendant', 'forbidden-talisman-keyring', 'vigil-maw-ring', 'witness-pearl-choker', 'claw-relic-ear-cuff', 'red-eye-reliquary-pendant']);
      if (item.imageFit === 'contain' || noCropSkus.has(item.sku)) image.classList.add('is-contained');
      const oldFocus = { 'nocturne-mesh-top': 'right center', 'velvet-veil-set': 'right center' };
      image.style.objectPosition = item.imagePosition || oldFocus[item.sku] || 'center';
      const info = document.createElement('div');
      const name = document.createElement('p');
      name.className = 'checkout-item-name';
      name.textContent = item.name || 'Dream Witness piece';
      const meta = document.createElement('p');
      meta.className = 'checkout-item-meta';
      meta.textContent = (item.option || 'One Size') + ' · Qty ' + quantity;
      info.append(name, meta);
      const linePrice = document.createElement('span');
      linePrice.className = 'checkout-item-price';
      linePrice.textContent = money(price * quantity);
      row.append(image, info, linePrice);
      itemsNode?.append(row);
    });

    const delivery = hasItems ? shippingFee : 0;
    document.querySelector('#checkout-subtotal').textContent = money(subtotal);
    document.querySelector('#checkout-shipping').textContent = money(delivery);
    document.querySelector('#checkout-total').textContent = money(subtotal + delivery);
  };

  document.querySelector('#edit-bag')?.addEventListener('click', () => {
    document.querySelector('#open-bag')?.click();
  });
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const bag = loadBag();
    if (!bag.length) { render(); return; }
    const subtotal = bag.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 1), 0);
    const total = subtotal + shippingFee;
    document.querySelector('#checkout-reference').textContent = 'DW-' + String(Date.now()).slice(-6);
    document.querySelector('#complete-heading').textContent = 'Your order is confirmed.';
    const completeText = document.querySelector('#checkout-complete > p:not(.checkout-eyebrow):not(.checkout-order-number)');
    if (completeText) completeText.textContent = 'Preview total ' + money(total) + ' USD. No payment was taken, no personal details were saved, and no shipment was created.';
    saveBag([]);
    window.dispatchEvent(new Event('dream-witness:bag-updated'));
    if (layout) layout.hidden = true;
    if (emptyState) emptyState.hidden = true;
    if (completeState) completeState.hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.querySelector('#bag-dialog')?.addEventListener('close', render);
  window.addEventListener('dream-witness:bag-updated', render);
  window.addEventListener('storage', (event) => {
    if (event.key === bagKey || event.key === null) render();
  });
  render();
})();
