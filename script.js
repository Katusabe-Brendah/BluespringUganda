// script.js - lightweight form handling and small UI behaviors

// Form validation and fake submit (client-side)
(function() {
  // update copy year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const form = document.getElementById('contactForm');
  const formAlert = document.getElementById('formAlert');

  if (!form) return;

  form.addEventListener('submit', function(ev){
    ev.preventDefault();
    ev.stopPropagation();

    // bootstrap validation
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    // simulate form send:
    // In production you would POST to your server or call an API here.
    // For now show a success message and clear the form.
    if (formAlert) {
      formAlert.classList.remove('d-none');
    }
    form.reset();
    form.classList.remove('was-validated');

    // hide success after 6 seconds
    setTimeout(function(){
      if (formAlert) formAlert.classList.add('d-none');
    }, 6000);
  }, false);
})();
