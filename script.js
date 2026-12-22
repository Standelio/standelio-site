document.addEventListener('DOMContentLoaded', () => {
  let isSignOn = true;

  const sign = document.getElementById('signText');
  const toggleBtn = document.getElementById('toggleSignBtn');
  const packSelect = document.getElementById('packSelect');
  const packLinks = document.querySelectorAll('.pack-link');
  const quoteForm = document.getElementById('quoteForm');
  const confirmationMsg = document.getElementById('confirmationMsg');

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

  // Gestion de l'envoi du formulaire via mailto
  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const text = document.getElementById('enseigneText').value;
    const pack = packSelect.value;
    const width = document.getElementById('widthInput').value || 'Non précisée';
    const email = document.getElementById('emailInput').value;

    const subject = encodeURIComponent(`Demande de devis STANDELIO — ${text}`);
    const body = encodeURIComponent(
      `Bonjour,\n\nJe souhaite un devis pour une enseigne lumineuse 3D :\n\n` +
      `- Texte / Logo : ${text}\n` +
      `- Pack : ${pack}\n` +
      `- Largeur approximative : ${width}\n` +
      `- Mon e-mail : ${email}\n\nMerci d'avance !`
    );

    confirmationMsg.classList.remove('hidden');
    window.location.href = `mailto:standelio29@gmail.com?subject=${subject}&body=${body}`;
  });
});
