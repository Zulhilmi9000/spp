Jalankan arahan berikut di terminal:

```bash
cd ~/Downloads/Sistem_Profil_Pelajar
npm init -y
npm install cypress --save-dev
npx cypress open
```

Kemudian buka fail:

```text
cypress/e2e/profil.cy.js
```

Masukkan kod berikut:

```js
describe('Ujian Sistem Profil Pelajar', () => {

  it('Memastikan borang maklumat pelajar berfungsi dengan betul', () => {

    cy.visit('http://127.0.0.1:5500/index.html');

    const nama = 'Muhamad Zulhilmi Bin Zulkifli';
    const program = 'Perisian';
    const email = 'mohamadzulhilmi9000@gmail.com';

    cy.get('#nama').type(nama);
    cy.get('#program').select(program);
    cy.get('#email').type(email);

    cy.contains('button', 'Papar Maklumat').click();

    cy.contains(nama).should('be.visible');
    cy.contains(program).should('be.visible');
    cy.contains(email).should('be.visible');

  });

});

## E. Pengurusan Versi Kod Menggunakan Git dan GitHub

Tujuan bahagian ini adalah untuk menyimpan projek dalam GitHub repository bernama:

```text
Sistem-Profil-Pelajar
```

### 1. Buka terminal dalam folder projek
Pastikan terminal berada dalam folder:

```text
Sistem_Profil_Pelajar
```

### 2. Mulakan Git
Jalankan arahan:

```bash
git init
```

### 3. Semak status fail
Jalankan arahan:

```bash
git status
```

### 4. Masukkan semua fail ke staging area
Jalankan arahan:

```bash
git add .
```

### 5. Buat commit pertama
Jalankan arahan:

```bash
git commit -m "Initial commit Sistem Profil Pelajar"
```

### 6. Tukar branch kepada main
Jalankan arahan:

```bash
git branch -M main
```

### 7. Cipta repository GitHub
Pergi ke GitHub dan cipta repository baharu dengan nama:

```text
Sistem-Profil-Pelajar
```

Jangan tick README kerana projek ini sudah mempunyai fail README sendiri.

### 8. Sambungkan projek ke GitHub
Gantikan `USERNAME` dengan username GitHub sendiri:

```bash
git remote add origin https://github.com/USERNAME/Sistem-Profil-Pelajar.git
```

### 9. Push projek ke GitHub
Jalankan arahan:

```bash
git push -u origin main
```

### 10. Bukti untuk laporan
Ambil tangkapan skrin GitHub repository yang menunjukkan fail projek berjaya dimuat naik.

---

## Nota Ringkas Untuk Masuk Dalam Laporan

Projek Sistem Profil Pelajar telah dibangunkan menggunakan HTML, CSS dan JavaScript. Aplikasi ini mengandungi borang maklumat pelajar yang membolehkan pengguna memasukkan nama pelajar, memilih program dan memasukkan alamat e-mel. JavaScript digunakan untuk memaparkan maklumat yang dimasukkan oleh pengguna. Pengujian end-to-end telah dilaksanakan menggunakan Cypress melalui fail `profil.cy.js` dan keputusan ujian menunjukkan aplikasi berfungsi dengan betul. Prestasi halaman web pula diuji menggunakan Google Lighthouse melalui Chrome DevTools. Projek ini juga diurus menggunakan Git dan dimuat naik ke GitHub repository bernama `Sistem-Profil-Pelajar`.
