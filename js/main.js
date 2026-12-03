/**
 * Небольшие улучшения интерфейса (progressive enhancement)
 * Основной функционал и валидация работают без JavaScript.
 */
document.addEventListener('DOMContentLoaded', () => {
  // Обработка формы обратной связи на contact.html
  const contactForm = document.getElementById('contact-form');
  const statusOutput = document.getElementById('form-status');

  if (contactForm && statusOutput) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      const nameInput = document.getElementById('user-name');
      const userName = nameInput ? nameInput.value.trim() : 'Читатель';

      statusOutput.textContent = `Спасибо, ${userName}! Ваше обращение прошло валидацию и принято редакцией путеводителя.`;
      contactForm.reset();
    });

    contactForm.addEventListener('reset', () => {
      statusOutput.textContent = '';
    });
  }

  // Плавное отображение кнопки «Наверх» при прокрутке
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    const toggleButton = () => {
      backToTop.style.opacity = window.scrollY > 280 ? '1' : '0.35';
    };
    toggleButton();
    window.addEventListener('scroll', toggleButton, { passive: true });
  }
});
