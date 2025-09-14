document.addEventListener('DOMContentLoaded', function () {
  const asciiCheck = document.getElementById('asciiCheck');
  const loginForm = document.getElementById('loginForm');
  const rememberInput = document.getElementById('remember');
  const video = document.getElementById('backgroundVideo');
  const loginContainer = document.getElementById('loginContainer');

  // Evento: clic en checkbox
  asciiCheck.addEventListener('click', function () {
    const span = asciiCheck.querySelector('span');
    if (span.textContent.includes('[ ]')) {
      span.textContent = '[X] Recordar contraseña';
      rememberInput.value = 'true';
    } else {
      span.textContent = '[ ] Recordar contraseña';
      rememberInput.value = 'false';
    }
  });

  // Evento: enviar formulario
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();

    video.style.visibility = 'visible';
    video.play();

    setTimeout(() => {
  loginContainer.classList.add('fade-out');
}, 1100); // espera 2 segundos antes de desvanecer

    video.onended = () => {
      window.location.href = 'main.html';
    };

    setTimeout(() => {
      window.location.href = 'main.html';
    }, 6000); 
  });
});
