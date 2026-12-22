document.addEventListener('DOMContentLoaded', () => {
  let isSignOn = true;

  const sign = document.getElementById('signText');
  const toggleBtn = document.getElementById('toggleSignBtn');
  const packSelect = document.getElementById('packSelect');
  const packLinks = document.querySelectorAll('.pack-link');
  const quoteForm = document.getElementById('quoteForm');
  const submitBtn = document.getElementById('submitBtn');
  const confirmationMsg = document.getElementById('confirmationMsg');
  const errorMsg = document.getElementById('errorMsg');

  // Interrupteur Allumer / Éteindre
  toggleBtn.addEventListener('click', () => {
    isSignOn = !isSignOn;
    if (isSignOn) {
      sign.classList.remove('neon-off');
      sign.classList.add('neon-on');
      toggleBtn.textContent = "💡 Éteindre l'enseigne";
    } else {
      sign.classList.remove('neon-on');
      sign.classList.add('neon-off');
      toggleBtn.textContent = "⚡ Allumer l'enseigne";
    }
  });

  // Pré-sélection du pack depuis les cartes tarifs
  packLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const packName = link.getAttribute('data-pack');
      if (packName) {
        packSelect.value = packName;
      }
    });
  });

  // Envoi du formulaire en arrière-plan via Web3Forms (API)
  quoteForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    confirmationMsg.classList.add('hidden');
    errorMsg.classList.add('hidden');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Envoi en cours...';
    submitBtn.disabled = true;

    const formData = new FormData(quoteForm);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      const result = await response.json();

      if (result.success) {
        confirmationMsg.classList.remove('hidden');
        quoteForm.reset();
      } else {
        errorMsg.classList.remove('hidden');
      }
    } catch (error) {
      errorMsg.classList.remove('hidden');
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });
});
