THE PRESIDENT — STARTER PROJECT
Indonesia Political & Government Simulator

Isi proyek:
1. 01_DOKUMEN/MASTER_PROMPT.txt — prompt induk untuk AI/platform no-code.
2. 01_DOKUMEN/GAME_DESIGN_DOCUMENT.txt — rancangan konsep dan fitur game.
3. 02_DATA_SIMULASI/indikator_awal.csv — indikator awal negara untuk simulasi.
4. 02_DATA_SIMULASI/lembaga_negara.csv — daftar lembaga dan fungsi ringkas.
5. 02_DATA_SIMULASI/peristiwa_awal.csv — contoh peristiwa simulasi.
6. 03_PANDUAN/URUTAN_PEMBANGUNAN.txt — tahapan dan status implementasi.
7. index.html, styles.css, script.js — prototipe dashboard pemerintahan.
8. expansion.js — simulasi perjalanan hidup, pendidikan, karier, program, dan kekayaan.

Cara menjalankan:
Buka index.html di browser. Pemegang jabatan Presiden memilih respons atas peristiwa
nasional sebelum melanjutkan bulan; karakter di luar jabatan tersebut dapat melanjutkan
kehidupan tanpa dipaksa mengambil keputusan pemerintahan. Progres otomatis disimpan di
penyimpanan lokal browser; gunakan menu Simpan atau Pengaturan untuk mengelolanya.

Aplikasi Android:
Project pembungkus Android ada di android-app/. APK debug dibangun dengan Gradle task
assembleDebug dan disimpan di android-app/app/build/outputs/apk/debug/THE-PRESIDENT-debug.apk.
APK menjalankan aset lokal yang dibundel, sehingga gameplay inti tetap bisa digunakan
tanpa internet. Progres tersimpan di penyimpanan aplikasi pada perangkat. APK debug
ditandatangani otomatis untuk pengujian dan perlu dipasang melalui Android; untuk
distribusi Play Store dibutuhkan build release dengan kunci tanda tangan milik penerbit.

Fitur prototipe:
- Layar pembuatan identitas berdiri sendiri sebelum menu utama; pemain masuk ke game
  setelah profil tersimpan, sementara simpanan yang sudah memiliki profil langsung dibuka.
- Beranda menampilkan status pendidikan, pekerjaan, usaha, atau jabatan yang sedang dijalani,
  bersama saldo, kesehatan, arus kas, fokus perjalanan, dan generasi karakter.
- Menu dasar yang berfungsi untuk profil/karier, keluarga, keuangan, properti, kalender,
  berita, peta wilayah simulasi, aktivitas, serta pengaturan/penyimpanan.
- Pada ponsel, navigasi bawah menampilkan empat tujuan utama dan satu tombol Menu untuk
  membuka halaman lain dalam panel ringkas; seluruh modul tetap dapat dijangkau.
- Mesin peristiwa kehidupan menyediakan 41 skenario berformat dialog, tawaran, krisis,
  rapat, evaluasi, dan kabar jejaring. Setiap bulan minimal dua peristiwa diputuskan satu
  per satu; skenario dipilih menurut pendidikan, karier, jabatan, keuangan, kesehatan,
  keluarga, relasi, wilayah, dan kondisi dunia. Riwayat disimpan; pola skenario memiliki
  jeda empat bulan dan kategori jeda dua bulan bila pool konteks memungkinkan.
- Pilihan dapat menghasilkan perubahan langsung, konsekuensi tertunda, atau rantai tindak
  lanjut seperti pemeriksaan dokumen dan evaluasi mentor. Perkembangan teman dan dunia
  simulasi tetap berjalan tanpa interaksi langsung pemain.
- Menu pemerintahan ditampilkan sesuai kewenangan: keputusan nasional hanya untuk Presiden;
  menu kabinet, parlemen, ekonomi, masyarakat, dan diplomasi dibatasi menurut jabatan.
- Politik: daftar 18 peserta Pemilu 2024, hasil 580 kursi DPR RI untuk delapan partai,
  keputusan posisi koalisi/oposisi oleh pimpinan partai, dan pemilu simulasi lima tahunan
  dengan ambang 4% serta Sainte-Laguë agregat.
- Legislasi: DPR dapat mengusulkan, mendukung, menolak, atau meminta revisi rancangan;
  Presiden dapat mengusulkan rancangan dan menyampaikan sikap pemerintah, bukan mengganti
  pemungutan suara DPR. Aktivitas NPC mengubah pembahasan dari waktu ke waktu.
- Karier politik menampilkan mandat serta batas kewenangan Presiden, kepala daerah,
  menteri, DPR, dan DPRD. Promosi non-elektif mempertimbangkan kinerja serta evaluasi
  beruntun; visi kampanye terbatas pada jabatan eksekutif terpilih tertentu.
- Ponsel menyediakan rekening simulasi, transfer relasi, pembayaran aset, serta permainan
  taruhan fiktif yang dibatasi dan tidak memakai uang sungguhan.
- Masyarakat: sentimen enam kelompok, petisi, dialog publik, dan risiko demonstrasi.
- Ekonomi: proyeksi pertumbuhan, penerimaan/belanja APBN, defisit, utang, kepatuhan pajak,
  kepercayaan investor, dan perdagangan.
- Diplomasi: hubungan dengan enam mitra dan dampak pertemuan maupun keputusan luar negeri.
- Aksi kebijakan tiap bidang dibatasi satu kali per bulan; pilihan dan perubahan tersimpan.
- Perjalanan: mulai sebagai pemain berusia 18 tahun, pilih pendidikan dan jalur karier,
  pantau kesehatan, ajukan jabatan dengan visi, rancang program, serta kelola aset,
  penghasilan, utang, dan LHKPN simulasi.
- Saat membuat profil, pemain hanya mengisi nama, daerah asal, jenis kelamin, dan tanggal
  lahir. Tahun dan bulan awal mengikuti ulang tahun ke-18 (8 September 2005 mulai pada
  September 2023); latar keluarga, pekerjaan orang tua, tempat tinggal, dan dukungan dana
  dibuat acak serta memengaruhi modal awal dan bantuan UKT.
- Jalur kuliah menyediakan UKT dengan kontribusi orang tua, KIP-K simulasi, biaya mandiri,
  dan beasiswa prestasi dengan skor seleksi minimal 70 (potongan 50%) atau 85 (100%).
  Persiapan akademik untuk beasiswa dapat dilakukan sebelum masuk kuliah. Bantuan hidup KIP-K dalam game
  memakai estimasi Rp1.100.000/bulan dalam rentang FAQ resmi Rp800.000–Rp1.400.000 sesuai
  wilayah; nominal aktual dapat berbeda.
- Uang bulanan orang tua berhenti ketika pemain mulai bekerja atau menjalankan usaha.
  Pemain tetap dapat mengirim bantuan satu kali per bulan dengan dampak simulasi pada
  kesejahteraan dan hubungan keluarga.
- Teman dan kolega memiliki pekerjaan serta perkembangan sendiri. Pemain dapat membangun
  hubungan, melamar, dan setelah menikah mencoba memiliki anak setiap bulan; peluangnya
  acak dan hasil yang gagal tidak otomatis menjadi kehamilan. Kelahiran dibuat otomatis
  sekitar sembilan bulan kemudian, tanpa formulir tanggal lahir anak.
- Pendidikan, kesehatan, kepribadian, hubungan, usia, dan karier anak diperbarui setiap
  bulan; data lahir dan tahap tumbuh kembang ditentukan sistem.
- Risiko kematian karakter mulai berlaku pada usia 75 dan meningkat mengikuti usia serta
  kesehatan. Jika ada beberapa anak yang masih hidup, pemain memilih penerus; satu anak
  menjadi penerus otomatis, dan tanpa anak permainan berakhir dengan riwayat tetap tersimpan.
- Aset, saldo, usaha, dan utang dibagi rata di antara semua anak yang hidup. Penerus hanya
  memperoleh bagiannya; jabatan pemerintahan, politik, ASN, dan militer milik orang tua
  tidak diwariskan. Karier anak yang sudah berjalan tetap dilanjutkan.
- Program pemerintah memiliki sasaran, lembaga, anggaran, sumber dana, kewenangan, risiko,
  dan evaluasi dampak; fasilitas jabatan dipisahkan dari kekayaan pribadi.

Validasi:
Navigasi dasar, pembatasan menu pemerintahan, dan navigasi modul lama diuji di browser.
Uji generasi mencakup tanggal lahir dan usia anak beragam, risiko kematian usia 75,
pemilihan lebih dari satu anak, pewarisan otomatis anak tunggal, status penerus di bawah
umur, pembagian harta/utang, dan kondisi tanpa penerus. Simulasi 36 bulan memeriksa minimal
dua keputusan per bulan, konteks mahasiswa/pekerja/pejabat, riwayat anti-pengulangan,
rantai audit, konsekuensi tertunda, aktivitas NPC, dan variasi keputusan nasional. Uji
relasi memeriksa pendekatan, lamaran, percobaan memiliki anak, serta kelahiran otomatis
setelah sembilan bulan. Tampilan ponsel tidak mengalami overflow horizontal; navigasi dapat
digeser dan notifikasi tampil di atas konten. Alur perjalanan,
kelulusan pendidikan, pembelian/penjualan aset, rancangan dan evaluasi program,
pelaporan kekayaan, simpan/muat, serta tampilan ponsel juga telah diuji. Sintaks JavaScript
lolos pemeriksaan Node.js.

Indikator negara, aktor, risiko kematian, pembagian warisan, gaji, biaya hidup, harga aset,
dan skor seleksi adalah angka simulasi fiktif, bukan penetapan hukum atau data resmi.
Persyaratan usia tertentu mengacu pada sumber hukum
yang ditautkan di menu Masa jabatan & hukum; detail lain, termasuk usia pensiun TNI,
masa tugas, gaji, fasilitas, hubungan kerja dengan atasan, risiko pemecatan, serta rincian
fraksi/komisi, masih disederhanakan atau belum dimodelkan penuh. Game ini bukan nasihat
hukum atau keuangan.
