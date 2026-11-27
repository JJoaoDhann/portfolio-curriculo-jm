// Validação Bootstrap para o formulário de contato (padrão FaTech Manager)
(() => {
  'use strict';

  const form = document.getElementById('formContato');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (form.checkValidity()) {
      const modalEl = document.getElementById('modalContato');
      if (modalEl && typeof bootstrap !== 'undefined') {
        const modal = new bootstrap.Modal(modalEl);
        modal.show();
      }
      form.reset();
      form.classList.remove('was-validated');
    } else {
      form.classList.add('was-validated');
    }
  });
})();
