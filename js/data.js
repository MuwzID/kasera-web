window.KaseraWebData = {
  pricing: {
    w: {
      amount: 'Rp 9.000',
      period: '/minggu',
      note: '~Rp 1.286/hari • Cocok untuk coba fleksibel'
    },
    m: {
      amount: 'Rp 25.000',
      period: '/bulan',
      note: 'Hemat 30,6% vs mingguan • Paling populer'
    },
    y: {
      amount: 'Rp 250.000',
      period: '/tahun',
      note: 'Setara Rp 20.833/bln • Hemat 2 bulan (Rp 50 rb)'
    },
    c: {
      amount: 'Rp 40.000',
      period: '/bulan',
      note: 'Bundel Pro + Grup Diskusi & Klinik Pembukuan UMKM'
    }
  },

  modals: {
    art0: {
      title: 'Cara Simpel Pisahkan Uang Usaha & Uang Dapur Tanpa Ribet',
      html: `
        <ol class="steps">
          <li>Catat setiap pengambilan pribadi lewat kategori “Ambil Uang Pribadi” supaya tidak tercampur biaya usaha.</li>
          <li>Tetapkan jatah gaji pemilik per minggu atau per bulan agar arus kas tetap stabil.</li>
          <li>Pakai dua dompet: Uang Laci (tunai) dan Rekening &amp; QRIS, lalu cocokkan di akhir hari.</li>
          <li>Cek laba bersih setiap akhir pekan. Kalau kecil, jangan langsung curiga usaha rugi—periksa dulu catatan prive-nya.</li>
        </ol>
      `
    },
    art1: {
      title: 'Kenapa Freezer, Kulkas & Peralatan Harus Dihitung Penyusutannya?',
      html: `
        <ol class="steps">
          <li>Peralatan usaha makin lama makin aus dan suatu saat pasti harus diservis atau diganti.</li>
          <li>Sisihkan sekitar 2%–5% nilai alat per bulan sebagai dana cadangan ganti alat.</li>
          <li>Laba bersih jadi lebih jujur karena biaya pemakaian peralatan sudah ikut terhitung.</li>
          <li>Di Kasera, kamu cukup isi harga beli dan persen susut sekali saja—sisanya dihitung otomatis tiap bulan.</li>
        </ol>
      `
    },
    art2: {
      title: '3 Catatan Keuangan Penting Biar Administrasi Usaha Makin Rapi',
      html: `
        <ol class="steps">
          <li><strong>Laporan Laba Rugi:</strong> Menunjukkan keuntungan bersih usahamu secara jujur dan konsisten dari bulan ke bulan.</li>
          <li><strong>Laporan Arus Kas:</strong> Membuktikan uang masuk, belanja bahan, dan saldo kas tercatat rapi setiap hari.</li>
          <li><strong>Daftar Utang-Piutang:</strong> Memperlihatkan tagihan pelanggan dan kewajiban ke pemasok secara jelas dan terkendali.</li>
          <li>Pisahkan uang pribadi dari kas usaha supaya administrasi usahamu makin siap saat suatu hari dibutuhkan.</li>
        </ol>
      `
    },
    priv: {
      title: 'Kebijakan Privasi (Privacy Policy)',
      html: `
        <h4>1. Data yang Kami Kumpulkan</h4>
        <p>Nama pemilik, nama usaha, dan email saat mendaftar; catatan keuangan yang kamu masukkan sendiri; serta foto nota hanya ketika kamu memakai fitur Scan Nota.</p>
        <h4>2. Penyimpanan Data</h4>
        <p>Pada versi prototipe saat ini, catatan disimpan secara lokal di perangkatmu (offline-first). Backup berformat .json dibuat dan disimpan atas kendalimu sendiri.</p>
        <h4>3. Penggunaan Data</h4>
        <p>Data dipakai untuk menjalankan fitur seperti laporan, pengingat, dan Sera AI, serta untuk meningkatkan layanan. Kami tidak menjual data pengguna dan tidak menampilkan iklan.</p>
        <h4>4. Izin Perangkat</h4>
        <p>Kamera (Scan Nota), penyimpanan atau unduhan (ekspor laporan dan backup), dan notifikasi (pengingat tagihan). Izin bisa kamu cabut kapan saja lewat pengaturan perangkat.</p>
        <h4>5. Pemrosesan OCR &amp; Sera AI</h4>
        <p>Pemindaian nota (OCR) diproses langsung di perangkatmu. Untuk pertanyaan ke Sera AI, sistem hanya mengirim ringkasan angka agregat tanpa identitas pribadi sensitif. Jangan mengirim nomor kartu, PIN, atau kata sandi.</p>
        <h4>6. Berbagi dengan Pihak Ketiga</h4>
        <p>Data hanya diproses melalui penyedia infrastruktur yang diperlukan (hosting dan layanan API AI) atau jika diwajibkan oleh hukum yang berlaku.</p>
        <h4>7. Hak Pengguna</h4>
        <p>Kamu berhak mengakses, mengubah, dan menghapus datamu kapan saja lewat menu Pengaturan. Untuk permintaan penghapusan akun, hubungi kaseraumkm@gmail.com.</p>
        <h4>8. Keamanan &amp; Anak</h4>
        <p>Kami menyediakan Mode Privasi PIN dan Audit Log untuk membantu menjaga tampilan datamu. Layanan ini tidak ditujukan untuk anak di bawah 13 tahun.</p>
        <h4>9. Perubahan &amp; Kontak</h4>
        <p>Kebijakan dapat diperbarui dan versi terbaru selalu tersedia di halaman ini. Pertanyaan? Hubungi kaseraumkm@gmail.com. Terakhir diperbarui: Desember 2026.</p>
      `
    },
    term: {
      title: 'Syarat & Ketentuan',
      html: `
        <h4>1. Penerimaan Syarat</h4>
        <p>Dengan memakai Kasera, kamu menyetujui syarat dan ketentuan ini. Jika tidak setuju, mohon hentikan penggunaan layanan.</p>
        <h4>2. Sifat Layanan</h4>
        <p>Kasera adalah alat bantu pencatatan keuangan usaha mikro. Laporan dan Indikator Kesiapan Administrasi bersifat panduan internal kerapian pembukuan, bukan nasihat akuntansi, pajak, atau keuangan resmi, dan bukan jaminan persetujuan pembiayaan/kredit dari lembaga mana pun.</p>
        <h4>3. Akun &amp; Keamanan</h4>
        <p>Kamu bertanggung jawab atas keakuratan data yang dimasukkan serta menjaga kerahasiaan akun dan PIN Mode Privasi.</p>
        <h4>4. Paket &amp; Pembayaran</h4>
        <p>Paket Gratis tersedia selamanya (kuota 5 chat Sera AI/hari). Kasera Pro tersedia dalam pilihan Mingguan (Rp 9.000/minggu), Bulanan (Rp 25.000/bulan), Tahunan (Rp 250.000/tahun), dan Bundel Pro + Community (Rp 40.000/bulan) dengan kuota wajar 100 chat Sera AI/bulan serta Trial 7 Hari Gratis.</p>
        <h4>5. Penggunaan yang Dilarang</h4>
        <p>Dilarang memakai Kasera untuk aktivitas melanggar hukum, memalsukan pembukuan, atau mengganggu sistem dan pengguna lain.</p>
        <h4>6. Hak Kekayaan Intelektual</h4>
        <p>Nama, logo, tampilan, dan kode Kasera adalah milik Tim Kasera. Datamu tetap menjadi milikmu.</p>
        <h4>7. Batasan Tanggung Jawab</h4>
        <p>Layanan diberikan apa adanya. Kami berupaya menjaga layanan tetap andal, namun tidak bertanggung jawab atas kerugian tidak langsung akibat penggunaan layanan.</p>
        <h4>8. Hukum &amp; Kontak</h4>
        <p>Syarat ini tunduk pada hukum Republik Indonesia. Pertanyaan? Hubungi kaseraumkm@gmail.com. Terakhir diperbarui: Desember 2026.</p>
      `
    }
  }
};