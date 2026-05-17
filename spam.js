const mineflayer = require('mineflayer');

function mulaiMisi() {
    // Membuat nama yang terlihat seperti pemain asli secara acak
    const listNama = ['Daffa_Gaming', 'Andi_Pro', 'Bocil_Kematian', 'Player_Aktif', 'Sobat_Mabar'];
    const namaRandom = listNama[Math.floor(Math.random() * listNama.length)] + Math.floor(Math.random() * 1000);

    const bot = mineflayer.createBot({
        host: process.argv[2],
        port: parseInt(process.argv[3]),
        username: namaRandom
    });

    bot.once('login', () => {
        console.log(`[BERHASIL] Masuk sebagai: ${namaRandom}`);
        setTimeout(() => bot.quit(), 3000); // Masuk sebentar lalu kabur
    });

    bot.on('end', () => {
        console.log("Mencoba serangan berikutnya dengan identitas baru...");
        setTimeout(mulaiMisi, 5000);
    });

    bot.on('error', (err) => {
        console.log("Gagal masuk (Mungkin IP masih diblokir). Coba ON/OFF Mode Pesawat!");
    });
}

mulaiMisi();

