(() => {
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  document.querySelectorAll('.preview-product-image').forEach((target) => {
    let zoom = 1;
    let panX = 0;
    let panY = 0;
    let originX = 0;
    let originY = 0;
    let pointerState = null;
    let suppressNextClick = false;

    target.querySelectorAll('img').forEach((image) => {
      image.draggable = false;
    });

    const clearZoom = () => {
      zoom = 1;
      panX = 0;
      panY = 0;
      originX = 0;
      originY = 0;
      target.classList.remove('is-wheel-zoomed', 'is-zoom-panning');
      target.style.removeProperty('--wheel-zoom');
      target.style.removeProperty('--wheel-origin');
      target.style.removeProperty('--wheel-pan-x');
      target.style.removeProperty('--wheel-pan-y');
    };

    const clampPan = () => {
      const bounds = target.getBoundingClientRect();
      panX = clamp(panX, -(zoom - 1) * (bounds.width - originX), (zoom - 1) * originX);
      panY = clamp(panY, -(zoom - 1) * (bounds.height - originY), (zoom - 1) * originY);
    };

    const syncZoom = () => {
      if (zoom <= 1.003) {
        clearZoom();
        return;
      }
      clampPan();
      target.classList.add('is-wheel-zoomed');
      target.style.setProperty('--wheel-zoom', zoom.toFixed(3));
      target.style.setProperty('--wheel-origin', `${originX.toFixed(1)}px ${originY.toFixed(1)}px`);
      target.style.setProperty('--wheel-pan-x', `${panX.toFixed(1)}px`);
      target.style.setProperty('--wheel-pan-y', `${panY.toFixed(1)}px`);
    };

    target.addEventListener('wheel', (event) => {
      if (event.ctrlKey || event.metaKey || event.deltaY === 0) return;

      const deltaScale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? target.clientHeight : 1;
      const wheelDelta = event.deltaY * deltaScale;
      const nextZoom = clamp(zoom * Math.exp(-wheelDelta * 0.0015), 1, 2.35);
      if (Math.abs(nextZoom - zoom) < 0.003) {
        if (zoom > 1) event.preventDefault();
        return;
      }

      event.preventDefault();
      const bounds = target.getBoundingClientRect();
      const anchorX = clamp(event.clientX - bounds.left, 0, bounds.width);
      const anchorY = clamp(event.clientY - bounds.top, 0, bounds.height);
      const sourceX = (anchorX - (1 - zoom) * originX - panX) / zoom;
      const sourceY = (anchorY - (1 - zoom) * originY - panY) / zoom;

      zoom = nextZoom;
      originX = anchorX;
      originY = anchorY;
      panX = zoom * (anchorX - sourceX);
      panY = zoom * (anchorY - sourceY);
      syncZoom();
    }, { passive: false });

    target.addEventListener('pointerdown', (event) => {
      if (zoom <= 1.003 || event.button !== 0 || !event.isPrimary) return;
      pointerState = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        startPanX: panX,
        startPanY: panY,
        isDragging: false
      };
      try { target.setPointerCapture(event.pointerId); } catch { /* Pointer may already be inactive. */ }
    });

    target.addEventListener('pointermove', (event) => {
      if (!pointerState || pointerState.pointerId !== event.pointerId) return;
      const deltaX = event.clientX - pointerState.startX;
      const deltaY = event.clientY - pointerState.startY;

      if (!pointerState.isDragging && Math.hypot(deltaX, deltaY) < 4) return;
      if (!pointerState.isDragging) {
        pointerState.isDragging = true;
        target.classList.add('is-zoom-panning');
      }

      event.preventDefault();
      panX = pointerState.startPanX + deltaX;
      panY = pointerState.startPanY + deltaY;
      syncZoom();
    });

    target.addEventListener('pointerup', (event) => {
      if (!pointerState || pointerState.pointerId !== event.pointerId) return;
      const wasDragging = pointerState.isDragging;
      pointerState = null;
      target.classList.remove('is-zoom-panning');

      if (wasDragging) {
        suppressNextClick = true;
        window.setTimeout(() => { suppressNextClick = false; }, 0);
      }

      const bounds = target.getBoundingClientRect();
      const isOutside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
      if (isOutside) clearZoom();
    });

    target.addEventListener('pointercancel', () => {
      pointerState = null;
      target.classList.remove('is-zoom-panning');
    });

    target.addEventListener('click', (event) => {
      if (!suppressNextClick) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      suppressNextClick = false;
    }, true);

    target.addEventListener('pointerleave', () => {
      if (!pointerState) clearZoom();
    });
  });
})();
