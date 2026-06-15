const form = document.getElementById('profilForm');
    const nama = document.getElementById('nama');
    const program = document.getElementById('program');
    const email = document.getElementById('email');
    const result = document.getElementById('result');
    const errorMessage = document.getElementById('errorMessage');

    const paparNama = document.getElementById('paparNama');
    const paparProgram = document.getElementById('paparProgram');
    const paparEmail = document.getElementById('paparEmail');

    function isValidEmail(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const namaValue = nama.value.trim();
      const programValue = program.value;
      const emailValue = email.value.trim();

      result.classList.remove('show');
      errorMessage.classList.remove('show');
      errorMessage.textContent = '';

      if (!namaValue || !programValue || !emailValue) {
        errorMessage.textContent = 'Sila lengkapkan semua maklumat pelajar.';
        errorMessage.classList.add('show');
        return;
      }

      if (!isValidEmail(emailValue)) {
        errorMessage.textContent = 'Sila masukkan alamat e-mel yang sah.';
        errorMessage.classList.add('show');
        return;
      }

      paparNama.textContent = namaValue;
      paparProgram.textContent = programValue;
      paparEmail.textContent = emailValue;
      result.classList.add('show');
    });
