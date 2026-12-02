(() => {
  const products = {
    'afterimage-cami': {
      name: 'AFTERIMAGE CAMI', category: 'TOPS', categoryHref: 'tops.html#products', price: 76,
      summary: 'Soft stretch lace · Black', description: 'A close-fitting lace layer made for the hours after dark.', details: 'Soft stretch lace · Black', options: ['XS', 'S', 'M', 'L'],
      images: [
        { src: 'images/main/optimized-afterimage-cami.png', alt: 'Model wearing the Afterimage Cami', label: 'WORN VIEW' },
        { src: 'images/main/afterimage-cami-product-cutout-v2.png', alt: 'Afterimage Cami shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'nocturne-mesh-top': {
      name: 'NOCTURNE MESH TOP', category: 'TOPS', categoryHref: 'tops.html#products', price: 88,
      summary: 'Layered sheer mesh · Onyx', description: 'A sheer mesh layer with an ink-dark, second-skin finish.', details: 'Layered sheer mesh · Onyx', options: ['XS', 'S', 'M', 'L'],
      images: [
        { src: 'images/main/optimized-main1.jpg', alt: 'Model wearing the Nocturne Mesh Top', label: 'WORN VIEW', position: 'right center' },
        { src: 'images/main/nocturne-mesh-top-product-cutout.png', alt: 'Nocturne Mesh Top shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'velvet-veil-set': {
      name: 'VELVET VEIL SET', category: 'TOPS', categoryHref: 'tops.html#products', price: 112,
      summary: 'Off-shoulder knit + tiered skirt · Ink', description: 'A soft off-shoulder knit paired with a tiered, shadowed skirt.', details: 'Off-shoulder knit + tiered skirt · Ink', options: ['XS', 'S', 'M', 'L'],
      images: [
        { src: 'images/main/optimized-main3.jpg', alt: 'Model wearing the Velvet Veil Set', label: 'WORN VIEW', position: 'right center' },
        { src: 'images/main/velvet-veil-set-product-cutout.png', alt: 'Velvet Veil Set shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'smoky-knit-top': {
      name: 'SMOKY KNIT TOP', category: 'TOPS', categoryHref: 'tops.html#products', price: 92,
      summary: 'Rib-knit top · Blue-gray', description: 'A rib-knit layer in muted blue-gray, softened for the after-hours.', details: 'Rib-knit · Blue-gray', options: ['XS', 'S', 'M', 'L'],
      images: [
        { src: 'images/main/optimized-tops-new-arrival-smoky-knit-model.jpg', alt: 'Model wearing the Smoky Knit Top', label: 'WORN VIEW' },
        { src: 'images/main/tops-smoky-knit-product-cutout.png', alt: 'Smoky Knit Top shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'mended-seam-top': {
      name: 'MENDED SEAM TOP', category: 'TOPS', categoryHref: 'tops.html#products', price: 96,
      summary: 'Fitted stretch top · Dusty mauve', description: 'A fitted stretch top marked by a deliberate oxblood seam.', details: 'Fitted stretch top · Dusty mauve', options: ['XS', 'S', 'M', 'L'],
      images: [
        { src: 'images/main/optimized-tops-mended-seam-model-fullbleed.jpg', alt: 'Model wearing the Mended Seam Top', label: 'WORN VIEW' },
        { src: 'images/main/tops-mended-seam-product-cutout.png', alt: 'Mended Seam Top shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'nocturne-lace-wrap-top': {
      name: 'NOCTURNE LACE WRAP TOP', category: 'TOPS', categoryHref: 'tops.html#products', price: 118,
      summary: 'Layered mesh & lace · Oxblood', description: 'Layered mesh and lace gathered into a dark, close silhouette.', details: 'Layered mesh & lace · Oxblood', options: ['XS', 'S', 'M', 'L'],
      images: [
        { src: 'images/main/optimized-tops-nocturne-lace-wrap-model.jpg', alt: 'Model wearing the Nocturne Lace Wrap Top', label: 'WORN VIEW' },
        { src: 'images/main/tops-nocturne-lace-wrap-product-cutout.png', alt: 'Nocturne Lace Wrap Top shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'veilkeeper-cape-coat': {
      name: 'VEILKEEPER CAPE COAT', category: 'OUTERWEAR', categoryHref: 'outerwear.html#products', price: 198,
      summary: 'Hooded cape coat · Oxblood · Talisman clasp', description: 'A hooded outer layer with a talisman clasp and a softly flared silhouette.', details: 'Hooded cape coat · Oxblood · Talisman clasp', options: ['XS', 'S', 'M', 'L'],
      images: [
        { src: 'images/main/outerwear-new-arrival-hooded-cape-coat-talisman-2x-volume-v1.png', alt: 'Model wearing the Veilkeeper Cape Coat', label: 'WORN VIEW' },
        { src: 'images/main/outerwear-veilkeeper-cape-coat-product-cutout.png', alt: 'Veilkeeper Cape Coat shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'afterimage-moto': {
      name: 'AFTERIMAGE MOTO', category: 'OUTERWEAR', categoryHref: 'outerwear.html#products', price: 228,
      summary: 'Fitted leather jacket · Graphite', description: 'A fitted graphite jacket with a sharp, after-dark line.', details: 'Fitted leather jacket · Graphite', options: ['XS', 'S', 'M', 'L'],
      images: [
        { src: 'images/main/optimized-outerwear-afterimage-moto-model-framed-v2-volume-v1.jpg', alt: 'Model wearing the Afterimage Moto jacket', label: 'WORN VIEW' },
        { src: 'images/main/outerwear-afterimage-moto-product-cutout.png', alt: 'Afterimage Moto jacket shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'ashen-witness-trench': {
      name: 'ASHEN WITNESS TRENCH', category: 'OUTERWEAR', categoryHref: 'outerwear.html#products', price: 298,
      summary: 'Distressed twill · Oxblood lace · Chain hardware', description: 'Distressed twill, oxblood lace and chain hardware shape a long, shadowed trench.', details: 'Distressed twill · Oxblood lace · Chain hardware', options: ['XS', 'S', 'M', 'L'],
      images: [
        { src: 'images/main/optimized-outerwear-ashen-witness-trench-model-v2-volume-v4.jpg', alt: 'Model wearing the Ashen Witness Trench', label: 'WORN VIEW' },
        { src: 'images/main/outerwear-ashen-witness-trench-product-cutout.png', alt: 'Ashen Witness Trench shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'mourning-lace-bolero': {
      name: 'MOURNING LACE BOLERO', category: 'OUTERWEAR', categoryHref: 'outerwear.html#products', price: 128,
      summary: 'Sheer mesh bolero · Smoke · Scalloped lace', description: 'Sheer smoke mesh and scalloped lace make a light layer with a nocturnal edge.', details: 'Sheer mesh · Smoke · Scalloped lace', options: ['XS', 'S', 'M', 'L'],
      images: [
        { src: 'images/main/optimized-outerwear-veil-mesh-bolero-model-volume-v4.jpg', alt: 'Model wearing the Mourning Lace Bolero', label: 'WORN VIEW' },
        { src: 'images/main/outerwear-mourning-lace-bolero-product-cutout.png', alt: 'Mourning Lace Bolero shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'undertow-duster': {
      name: 'UNDERTOW DUSTER', category: 'OUTERWEAR', categoryHref: 'outerwear.html#products', price: 268,
      summary: 'Longline wool coat · Blue-gray', description: 'A longline wool coat in blue-gray, shaped for quiet movement.', details: 'Longline wool coat · Blue-gray', options: ['XS', 'S', 'M', 'L'],
      images: [
        { src: 'images/main/optimized-outerwear-undertow-duster-model-bg-v2-volume-v4.jpg', alt: 'Model wearing the Undertow Duster', label: 'WORN VIEW' },
        { src: 'images/main/outerwear-undertow-duster-product-cutout.png', alt: 'Undertow Duster shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'hollow-hour-suede': {
      name: 'HOLLOW HOUR SUEDE', category: 'OUTERWEAR', categoryHref: 'outerwear.html#products', price: 218,
      summary: 'Fitted suede jacket · Gray-green', description: 'Fitted suede in a muted gray-green tone, with a soft, shadowed finish.', details: 'Fitted suede jacket · Gray-green', options: ['XS', 'S', 'M', 'L'],
      images: [
        { src: 'images/main/optimized-outerwear-cold-witness-suede-model-expanded-bg-v3-volume-v4.jpg', alt: 'Model wearing the Hollow Hour Suede jacket', label: 'WORN VIEW' },
        { src: 'images/main/outerwear-hollow-hour-suede-product-cutout.png', alt: 'Hollow Hour Suede jacket shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'static-velvet-mini': {
      name: 'STATIC VELVET MINI', category: 'BOTTOMS', categoryHref: 'bottoms.html#products', price: 92,
      summary: 'Crushed velvet mini skirt · Black', description: 'A dark velvet mini with a close, softly textured finish.', details: 'Crushed velvet · Black', options: ['XS', 'S', 'M', 'L'],
      images: [
        { src: 'images/main/bottoms-category-model-mini-skirt-alt-scene.png', alt: 'Model wearing the Static Velvet Mini skirt', label: 'WORN VIEW' },
        { src: 'images/main/bottoms-static-velvet-mini-cutout.png', alt: 'Static Velvet Mini shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'false-step-skort': {
      name: 'FALSE STEP SKORT', category: 'BOTTOMS', categoryHref: 'bottoms.html#products', price: 98,
      summary: 'Asymmetric skort · Black', description: 'An asymmetric black skort with a concealed short beneath its wrap front.', details: 'Asymmetric skort · Black', options: ['XS', 'S', 'M', 'L'],
      images: [
        { src: 'images/main/optimized-bottoms-false-step-skort-model.jpg', alt: 'Model wearing the False Step Skort', label: 'WORN VIEW' },
        { src: 'images/main/bottoms-false-step-skort-cutout.png', alt: 'False Step Skort shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'vigil-lace-skirt': {
      name: 'VIGIL LACE SKIRT', category: 'BOTTOMS', categoryHref: 'bottoms.html#products', price: 148,
      summary: 'Asymmetric lace tiers + chain hardware · Oxblood', description: 'Asymmetric lace tiers and chain hardware gather into a dark layered silhouette.', details: 'Asymmetric lace tiers · Chain hardware · Oxblood', options: ['XS', 'S', 'M', 'L'],
      images: [
        { src: 'images/main/optimized-bottoms-vigil-lace-skirt-model.jpg', alt: 'Model wearing the Vigil Lace Skirt', label: 'WORN VIEW' },
        { src: 'images/main/bottoms-vigil-lace-skirt-cutout.png', alt: 'Vigil Lace Skirt shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'witness-seam-trouser': {
      name: 'WITNESS SEAM TROUSER', category: 'BOTTOMS', categoryHref: 'bottoms.html#products', price: 138,
      summary: 'Curved-seam tailored trousers · Charcoal', description: 'Tailored charcoal trousers traced by a curved side seam.', details: 'Curved-seam tailoring · Charcoal', options: ['XS', 'S', 'M', 'L'],
      images: [
        { src: 'images/main/optimized-bottoms-witness-seam-trouser-model.jpg', alt: 'Model wearing the Witness Seam Trouser', label: 'WORN VIEW' },
        { src: 'images/main/bottoms-witness-seam-trouser-cutout.png', alt: 'Witness Seam Trouser shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'duskline-denim': {
      name: 'DUSKLINE DENIM', category: 'BOTTOMS', categoryHref: 'bottoms.html#products', price: 128,
      summary: 'Washed straight-leg denim · Charcoal', description: 'Washed charcoal denim with a straight leg and doubled side stitching.', details: 'Washed straight-leg denim · Charcoal', options: ['XS', 'S', 'M', 'L'],
      images: [
        { src: 'images/main/optimized-bottoms-duskline-denim-model.jpg', alt: 'Model wearing Duskline Denim', label: 'WORN VIEW' },
        { src: 'images/main/bottoms-duskline-denim-cutout.png', alt: 'Duskline Denim shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'nocte-shade-denim': {
      name: 'NOCTE SHADE DENIM', category: 'BOTTOMS', categoryHref: 'bottoms.html#products', price: 158,
      summary: 'Printed washed denim · Flared fit · Metal charm', description: 'Flared washed denim marked with a smoky print and metal charm.', details: 'Printed washed denim · Flared fit · Metal charm', options: ['XS', 'S', 'M', 'L'],
      images: [
        { src: 'images/main/optimized-bottoms-nocte-shade-denim-model.jpg', alt: 'Model wearing Nocte Shade Denim', label: 'WORN VIEW' },
        { src: 'images/main/bottoms-nocte-shade-denim-cutout.png', alt: 'Nocte Shade Denim shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'broken-sigil-pendant': {
      name: 'BROKEN SIGIL PENDANT', category: 'ACCESSORIES', categoryHref: 'accessories.html#products', price: 68,
      summary: 'Antique silver · Garnet glass', description: 'An antique-silver sigil holding a dark garnet eye, made to rest close to the skin.', details: 'Antique silver · Garnet glass', options: [],
      images: [
        { src: 'images/main/BROKENSIGILPENDANT.png', alt: 'Broken Sigil Pendant worn at the neck', label: 'WORN VIEW' },
        { src: 'images/main/accessories-broken-sigil-pendant-product-long-chain-v2.png', alt: 'Broken Sigil Pendant shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'forbidden-talisman-keyring': {
      name: 'FORBIDDEN TALISMAN KEYRING', category: 'ACCESSORIES', categoryHref: 'accessories.html#products', price: 28,
      summary: 'Vintage fabric · Navy tassel · Red crystal', description: 'Vintage fabric, a navy tassel and red crystal form a small talisman to carry close.', details: 'Vintage fabric · Navy tassel · Red crystal', options: [],
      images: [
        { src: 'images/main/optimized-accessories-forbidden-talisman-keyring-worn.jpg', alt: 'Forbidden Talisman Keyring attached to a phone case', label: 'IN USE' },
        { src: 'images/main/accessories-forbidden-talisman-keyring-product.png', alt: 'Forbidden Talisman Keyring shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'vigil-maw-ring': {
      name: 'VIGIL MAW RING', category: 'ACCESSORIES', categoryHref: 'accessories.html#products', price: 98,
      summary: 'Oxidized silver · Sculpted mouth', description: 'An oxidized-silver ring shaped into a sculpted, open mouth.', details: 'Oxidized silver · Sculpted mouth', optionLabel: 'SELECT RING SIZE', options: ['6', '7', '8', '9'],
      images: [
        { src: 'images/main/optimized-accessories-skull-mouth-ring-worn-darker-v2.jpg', alt: 'Vigil Maw Ring worn on one finger', label: 'WORN VIEW' },
        { src: 'images/main/accessories-vigil-maw-ring-product.png', alt: 'Vigil Maw Ring shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'witness-pearl-choker': {
      name: 'WITNESS PEARL CHOKER', category: 'ACCESSORIES', categoryHref: 'accessories.html#products', price: 138,
      summary: 'Black velvet · Baroque pearls · Smoky crystal', description: 'Black velvet, baroque pearls and smoky crystal gathered into a close choker.', details: 'Black velvet · Baroque pearls · Smoky crystal', options: [],
      images: [
        { src: 'images/main/optimized-accessories-baroque-pearl-choker-worn.jpg', alt: 'Witness Pearl Choker worn at the neck', label: 'WORN VIEW' },
        { src: 'images/main/accessories-witness-pearl-choker-product.png', alt: 'Witness Pearl Choker shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'claw-relic-ear-cuff': {
      name: 'CLAW RELIC EAR CUFF', category: 'ACCESSORIES', categoryHref: 'accessories.html#products', price: 88,
      summary: 'Oxidized silver · Black onyx', description: 'An oxidized-silver ear cuff with black onyx and a clawlike line.', details: 'Oxidized silver · Black onyx', options: [],
      images: [
        { src: 'images/main/optimized-accessories-metal-claw-ear-cuff-worn.jpg', alt: 'Claw Relic Ear Cuff worn on an ear', label: 'WORN VIEW' },
        { src: 'images/main/accessories-claw-relic-ear-cuff-product.png', alt: 'Claw Relic Ear Cuff shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    },
    'red-eye-reliquary-pendant': {
      name: 'RED EYE RELIQUARY PENDANT', category: 'ACCESSORIES', categoryHref: 'accessories.html#products', price: 148,
      summary: 'Garnet eye · Oxidized silver · Heavy chain', description: 'A heavy antique-silver chain suspends a cubic reliquary with garnet eyes.', details: 'Garnet eye · Oxidized silver · Heavy chain', options: [],
      images: [
        { src: 'images/main/optimized-accessories-red-eye-cube-pendant-worn.jpg', alt: 'Red Eye Reliquary Pendant worn at the neck', label: 'WORN VIEW' },
        { src: 'images/main/accessories-red-eye-reliquary-pendant-product-long-chain-v2.png', alt: 'Red Eye Reliquary Pendant shown on its own', label: 'THE PIECE', type: 'object' }
      ]
    }
  };

  const formatPrice = (value) => `$${Number(value).toFixed(0)}`;
  const sku = new URLSearchParams(window.location.search).get('sku');
  const product = products[sku];
  const detail = document.querySelector('#product-detail');
  const notFound = document.querySelector('#product-not-found');
  if (!product) {
    if (detail) detail.hidden = true;
    if (notFound) notFound.hidden = false;
    return;
  }

  const setText = (selector, value) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = value;
  };
  setText('#product-name', product.name);
  setText('#product-price', formatPrice(product.price));
  setText('#product-summary', product.summary);
  setText('#product-description', product.description);
  setText('#product-details-copy', product.details);
  setText('#breadcrumb-product', product.name);
  setText('#product-collection', `THE DREAM WITNESS COLLECTION · ${product.category}`);
  document.title = `${product.name} — Dream Witness`;
  const categoryLink = document.querySelector('#category-link');
  const backLink = document.querySelector('#back-to-collection');
  if (categoryLink) { categoryLink.href = product.categoryHref; categoryLink.textContent = product.category; }
  if (backLink) backLink.href = product.categoryHref;

  const galleryFrame = document.querySelector('#gallery-frame');
  const galleryImage = document.querySelector('#gallery-main-image');
  const galleryCaption = document.querySelector('#gallery-caption');
  const thumbnails = document.querySelector('#product-thumbnails');
  const selectGalleryImage = (image, index) => {
    galleryFrame?.classList.toggle('is-object-view', image.type === 'object');
    galleryFrame?.classList.toggle('is-natural-ratio', product.category === 'ACCESSORIES');
    if (galleryImage) {
      galleryImage.alt = image.alt;
      galleryImage.style.objectPosition = image.position || 'center';
      const syncGalleryRatio = () => {
        if (product.category === 'ACCESSORIES' && galleryImage.naturalWidth && galleryImage.naturalHeight && galleryFrame) {
          galleryFrame.style.aspectRatio = `${galleryImage.naturalWidth} / ${galleryImage.naturalHeight}`;
        } else if (galleryFrame) {
          galleryFrame.style.removeProperty('aspect-ratio');
        }
      };
      galleryImage.onload = syncGalleryRatio;
      galleryImage.src = image.src;
      syncGalleryRatio();
    }
    if (galleryCaption) galleryCaption.textContent = `${image.label} · 0${index + 1}`;
    thumbnails?.querySelectorAll('.product-thumbnail').forEach((button, buttonIndex) => {
      button.classList.toggle('is-active', buttonIndex === index);
      button.setAttribute('aria-pressed', String(buttonIndex === index));
    });
  };
  product.images.forEach((image, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'product-thumbnail';
    button.dataset.viewType = image.type || 'worn';
    button.setAttribute('aria-label', `${image.label.toLowerCase()} image`);
    button.setAttribute('aria-pressed', String(index === 0));
    const thumbnailImage = document.createElement('img');
    thumbnailImage.src = image.src;
    thumbnailImage.alt = '';
    thumbnailImage.loading = 'lazy';
    thumbnailImage.decoding = 'async';
    if (product.category === 'ACCESSORIES') thumbnailImage.classList.add('is-contained');
    thumbnailImage.style.objectPosition = image.position || 'center';
    const label = document.createElement('span');
    label.textContent = image.label;
    button.append(thumbnailImage, label);
    button.addEventListener('click', () => selectGalleryImage(image, index));
    thumbnails?.append(button);
  });
  if (product.images[0]) selectGalleryImage(product.images[0], 0);

  let selectedOption = product.options.length ? '' : 'One Size';
  const optionList = document.querySelector('#size-options');
  const sizeHeading = document.querySelector('#size-heading');
  const sizeLabel = document.querySelector('#selected-size-label');
  const sizeError = document.querySelector('#size-error');
  if (product.options.length) {
    if (sizeHeading && product.optionLabel) sizeHeading.textContent = product.optionLabel;
    product.options.forEach((option) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'size-option';
      button.textContent = option;
      button.setAttribute('aria-pressed', 'false');
      button.addEventListener('click', () => {
        selectedOption = option;
        if (sizeLabel) sizeLabel.textContent = option;
        if (sizeError) sizeError.textContent = '';
        optionList?.querySelectorAll('.size-option').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      });
      optionList?.append(button);
    });
  } else {
    if (sizeHeading) sizeHeading.textContent = 'FIT';
    if (sizeLabel) sizeLabel.textContent = 'ONE SIZE';
    const note = document.createElement('p');
    note.className = 'one-size-note';
    note.textContent = 'One size';
    optionList?.append(note);
  }

  let quantity = 1;
  const quantityOutput = document.querySelector('#quantity-value');
  document.querySelector('#quantity-minus')?.addEventListener('click', () => {
    quantity = Math.max(1, quantity - 1);
    if (quantityOutput) quantityOutput.textContent = String(quantity);
  });
  document.querySelector('#quantity-plus')?.addEventListener('click', () => {
    quantity = Math.min(10, quantity + 1);
    if (quantityOutput) quantityOutput.textContent = String(quantity);
  });

  const bagKey = 'dream-witness:bag';
  const loadBag = () => {
    try {
      const value = JSON.parse(window.localStorage.getItem(bagKey) || '[]');
      return Array.isArray(value) ? value : [];
    } catch { return []; }
  };
  let bag = loadBag();
  const persistBag = () => {
    try { window.localStorage.setItem(bagKey, JSON.stringify(bag)); } catch { /* The bag remains usable for this visit. */ }
  };
  window.addEventListener('dream-witness:bag-updated', () => { bag = loadBag(); });
  window.addEventListener('storage', (event) => {
    if (event.key === bagKey || event.key === null) bag = loadBag();
  });
  const feedback = document.querySelector('#bag-feedback');
  document.querySelector('#purchase-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!selectedOption) {
      if (sizeError) sizeError.textContent = 'Choose an option before adding this piece to your bag.';
      optionList?.querySelector('.size-option')?.focus();
      return;
    }

    const existing = bag.find((item) => item.sku === sku && item.option === selectedOption);
    if (existing) existing.quantity = Math.min(10, existing.quantity + quantity);
    else bag.push({ sku, name: product.name, price: product.price, option: selectedOption, quantity, image: product.images[0].src, imagePosition: product.images[0].position || 'center', imageFit: product.category === 'ACCESSORIES' ? 'contain' : 'cover' });
    persistBag();
    window.dispatchEvent(new Event('dream-witness:bag-updated'));
    if (feedback) feedback.textContent = `Added to your bag · ${selectedOption} · Qty ${quantity}.`;
  });

})();
