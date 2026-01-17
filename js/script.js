// ======================
// Home Page – Nama hanya sekali
// ======================
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('#hero h1');

    if (heroTitle) {
        // cek localStorage dulu
        let userName = localStorage.getItem('userName');

        if (!userName) {
            // Muncul sekali untuk user baru
            userName = prompt("Masukkan nama kamu:") || "Guest";
            localStorage.setItem('userName', userName);
        }

        // tampilkan nama di halaman
        heroTitle.textContent = `Hai ${userName}, Welcome to Portofolio`;
    }
});







// ======================
// Message Us Page – Hasil tetap walau refresh
// ======================
const form = document.querySelector('form');
if (form) {
    // Buat container hasil jika belum ada
    let resultDiv = document.querySelector('#form-result');
    if (!resultDiv) {
        resultDiv = document.createElement('div');
        resultDiv.id = 'form-result';
        resultDiv.className = 'mt-6 p-4 bg-gray-100 rounded-lg';
        form.after(resultDiv);
    }

    // Tampilkan data yang tersimpan saat load halaman
    const savedData = JSON.parse(localStorage.getItem('messageData'));
    if (savedData) {
        resultDiv.innerHTML = `
            <h3 class="font-bold text-lg mb-2">Hasil Pesan</h3>
            <p><strong>Nama:</strong> ${savedData.name}</p>
            <p><strong>Tanggal Lahir:</strong> ${savedData.birth}</p>
            <p><strong>Jenis Kelamin:</strong> ${savedData.gender}</p>
            <p><strong>Email:</strong> ${savedData.email}</p>
            <p><strong>Pesan:</strong> ${savedData.message}</p>
        `;
    }

    // Event submit form
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = form.querySelector('input[type="text"]').value;
        const birth = form.querySelector('input[type="date"]').value;
        const gender = form.querySelector('input[name="jenis-kelamin"]:checked')?.value || "Tidak diisi";
        const email = form.querySelector('input[type="email"]').value;
        const message = form.querySelector('textarea').value;

        const data = { name, birth, gender, email, message };
        localStorage.setItem('messageData', JSON.stringify(data));

        // tampilkan hasil di halaman
        resultDiv.innerHTML = `
            <h3 class="font-bold text-lg mb-2">Hasil Pesan</h3>
            <p><strong>Nama:</strong> ${name}</p>
            <p><strong>Tanggal Lahir:</strong> ${birth}</p>
            <p><strong>Jenis Kelamin:</strong> ${gender}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Pesan:</strong> ${message}</p>
        `;
    });
}
