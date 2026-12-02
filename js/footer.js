(() => {
  const recipient = 'ckrgksehdwn@naver.com';

  document.querySelectorAll('[data-newsletter-form]').forEach((form) => {
    const emailInput = form.querySelector('input[type="email"]');
    const status = form.parentElement?.querySelector('.newsletter-status');

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = emailInput?.value.trim();
      if (!emailInput || !email || !emailInput.checkValidity()) {
        emailInput?.reportValidity();
        return;
      }

      const subject = encodeURIComponent('Dream Witness Newsletter Sign-up');
      const body = encodeURIComponent(`Please add ${email} to the Dream Witness newsletter.`);
      if (status) status.textContent = 'Your email app will open with a sign-up request. Send it there to complete your signup.';
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    });
  });
})();
