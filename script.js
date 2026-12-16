tailwind.config = {
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF9',
          100: '#FAF5F0',
          200: '#F3EAE1',
        },
        rose: {
          100: '#F5E4E4',
          200: '#EBD0D0',
          300: '#DCB3B3',
          400: '#C89292',
          500: '#B07474',
          600: '#925959',
          700: '#734242',
        },
        ink: {
          900: '#2E2626',
          700: '#544848',
          500: '#7D6E6E',
        }
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        serif: ['"Lora"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
    },
  },
};

document.addEventListener('DOMContentLoaded', () => {
  const envelope = document.getElementById('envelope');
  const openPromptBtn = document.getElementById('openPromptBtn');
  const envelopeHeader = document.getElementById('envelopeHeader');
  const letterModal = document.getElementById('letterModal');
  const closeLetterBtn = document.getElementById('closeLetterBtn');
  const hojaCarta = document.getElementById('hojaCarta');
  const flipButtons = document.querySelectorAll('#btnVoltearFrente, #btnVoltearReverso');

  let isAnimating = false;
  let isOpen = false;

  /**
   * Abre la solapa del sobre, desliza la carta hacia arriba
   * y muestra la vista completa de lectura.
   */
  function openLetter() {
    if (isAnimating || isOpen) return;
    isAnimating = true;
    isOpen = true;

    // 1. Activar animación 3D de la solapa y asomar la tarjeta
    envelope.classList.add('is-open');
    openPromptBtn.style.opacity = '0';
    envelopeHeader.style.opacity = '0.35';

    // 2. Desplegar el pliego de la carta completa tras abrir la solapa
    setTimeout(() => {
      letterModal.classList.add('is-visible');
      letterModal.setAttribute('aria-hidden', 'false');
      letterModal.scrollTop = 0;

      setTimeout(() => {
        isAnimating = false;
        closeLetterBtn.focus();
      }, 500);
    }, 620);
  }

  /**
   * Guarda la carta de vuelta y cierra la solapa del sobre suavemente.
   */
  function closeLetter() {
    if (isAnimating || !isOpen) return;
    isAnimating = true;

    // 1. Ocultar el pliego completo
    letterModal.classList.remove('is-visible');
    letterModal.setAttribute('aria-hidden', 'true');

    // 2. Volver a meter la tarjeta y cerrar la solapa con el sello de cera
    setTimeout(() => {
      envelope.classList.remove('is-open');
      openPromptBtn.style.opacity = '1';
      envelopeHeader.style.opacity = '1';

      setTimeout(() => {
        isOpen = false;
        isAnimating = false;
        envelope.focus();
      }, 650);
    }, 380);
hojaCarta?.classList.remove('is-flipped');

  }

  function voltearHoja() {
    hojaCarta.classList.toggle('is-flipped');
  }

  // Eventos de clic y teclado (accesibilidad)
  envelope.addEventListener('click', openLetter);
  openPromptBtn.addEventListener('click', openLetter);

  envelope.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLetter();
    }
  });

  closeLetterBtn.addEventListener('click', closeLetter);
  flipButtons.forEach((button) => {
    button.addEventListener('click', voltearHoja);
  });

  // Permitir cerrar también al hacer clic fuera del papel o presionar Escape
  letterModal.addEventListener('click', (e) => {
    if (e.target === letterModal) {
      closeLetter();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      closeLetter();
    }
    const hojaCarta = document.getElementById('hojaCarta');
const btnVoltearFrente = document.getElementById('btnVoltearFrente');
const btnVoltearReverso = document.getElementById('btnVoltearReverso');

function voltearHoja() {
  if (!hojaCarta) return;
  hojaCarta.classList.toggle('is-flipped');
}

btnVoltearFrente?.addEventListener('click', voltearHoja);
btnVoltearReverso?.addEventListener('click', voltearHoja);
  });
});