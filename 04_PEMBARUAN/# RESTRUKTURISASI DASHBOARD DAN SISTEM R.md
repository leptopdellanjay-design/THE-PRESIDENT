# RESTRUKTURISASI DASHBOARD DAN SISTEM REGENERASI THE PRESIDENT

**PERINTAH UTAMA:**

Lakukan pembaruan terhadap proyek THE PRESIDENT yang sudah ada. Jangan membuat proyek baru, jangan menghapus fitur yang telah berhasil dibuat, dan jangan mengganti keseluruhan desain permainan.

Pertahankan seluruh sistem, aset, identitas visual, mekanisme, dan progres pengembangan sebelumnya.

Fokus utama pembaruan adalah mengubah struktur dashboard yang saat ini terlalu berorientasi pada Presiden menjadi dashboard simulasi kehidupan dan karier yang dinamis.


## B. Dashboard Dinamis Berdasarkan Status Karakter

Bangun satu sistem dashboard utama yang dapat berubah secara otomatis sesuai status kehidupan, pendidikan, pekerjaan, dan jabatan karakter.

Dashboard tidak boleh menganggap seluruh pemain adalah Presiden.

Contoh:
- Pelajar: pendidikan, sekolah, keluarga, dan aktivitas.
- Mahasiswa: kampus, jurusan, IPK, UKT, organisasi, dan beasiswa.
- Pekerja: perusahaan, pekerjaan, gaji, atasan, kinerja, promosi, dan risiko pemecatan.
- Pengusaha: perusahaan, pegawai, modal, pendapatan, dan aset.
- Kader partai: struktur partai, kegiatan, dukungan, dan pencalonan.
- Anggota DPRD/DPR: fraksi, komisi, legislasi, rapat, reses, dan pengawasan.
- ASN: instansi, unit kerja, golongan, jabatan, kinerja, dan promosi.
- Anggota TNI: kesatuan, pangkat, penugasan, pendidikan, dan karier militer.
- Kepala daerah: pemerintahan daerah, APBD, OPD, DPRD, program pembangunan, dan masyarakat.
- Menteri: kementerian, kabinet, program nasional, anggaran, dan hubungan dengan Presiden.
- Presiden: kabinet, APBN, kebijakan nasional, hubungan internasional, dan lembaga negara.

Tampilkan menu khusus hanya ketika karakter memenuhi status atau jabatan yang relevan.

## C. Navigasi Utama yang Konsisten

Semua karakter memiliki menu dasar:
- Beranda.
- Profil.
- Keluarga dan hubungan.
- Keuangan pribadi.
- Properti dan kendaraan.
- Kalender.
- Berita.
- Peta Indonesia.
- Aktivitas.
- Pengaturan dan penyimpanan.

Menu khusus profesi dan jabatan harus muncul secara kontekstual.

Pastikan navigasi tidak menampilkan fitur pemerintahan yang belum relevan dengan posisi pemain.

## D. Sistem Jabatan dan Perpindahan Karier

Pemain dapat berpindah jalur karier apabila memenuhi persyaratan.

Perpindahan status harus mengikuti mekanisme yang masuk akal:
- Pemilihan umum.
- Pengangkatan.
- Seleksi.
- Promosi.
- Mutasi.
- Pemberhentian.
- Pengunduran diri.
- Pemecatan.

Setiap jabatan memiliki kewenangan dan batasan masing-masing. Jangan memberikan kewenangan Presiden kepada anggota DPR, kewenangan menteri kepada kepala daerah, atau kewenangan lain yang tidak sesuai dengan jabatan karakter.

## E. Sistem Kematian dan Regenerasi

Tambahkan sistem kelanjutan permainan melalui keturunan ketika karakter utama meninggal dunia.

Sebelum karakter meninggal, seluruh data anak harus sudah disimpan dan diperbarui secara berkala.

Ketika karakter utama meninggal:

1. Tampilkan peristiwa kematian dan ringkasan kehidupan karakter.
2. Sistem memeriksa seluruh anak kandung yang masih hidup.
3. Jika terdapat lebih dari satu anak, pemain dapat memilih salah satu anak sebagai penerus.
4. Jika hanya satu anak, lanjutkan melalui anak tersebut.
5. Jangan menghapus riwayat kehidupan dan karier anak.

### Anak di bawah 18 tahun

Jika penerus berusia di bawah 18 tahun:
- Lanjutkan permainan menggunakan karakter anak.
- Pertahankan usia aktual anak.
- Pertahankan pendidikan, kepribadian, kesehatan, dan kondisi keluarga.
- Jalankan kehidupan anak sesuai tahap perkembangan usianya.
- Ketika mencapai usia 18 tahun, tampilkan sistem pemilihan jalur karier sebagaimana karakter generasi pertama.

Jangan langsung menjadikan anak di bawah umur sebagai pejabat atau pekerja yang tidak sesuai ketentuan usia.

### Anak berusia 18 tahun atau lebih

Jika penerus sudah berusia minimal 18 tahun:
- Langsung lanjutkan permainan menggunakan karakter anak.
- Gunakan pekerjaan, pendidikan, dan jalur karier yang telah dijalani anak sebagai NPC.
- Jangan mengulang pembuatan karakter.
- Jangan menghapus atau mengatur ulang riwayat anak.
- Pemain mengambil alih kendali karakter tersebut dan melanjutkan kehidupan yang sudah berjalan.

Contoh:
Jika anak sudah menjadi ASN, permainan dilanjutkan dari karier ASN-nya. Jika anak menjadi pengusaha, lanjutkan usaha yang sudah dimilikinya. Jika anak sudah menjadi anggota DPR, lanjutkan dari jabatan dan masa jabatannya yang masih berjalan.

## F. Sistem Warisan Antargenerasi

Hubungkan pergantian generasi dengan sistem ekonomi dan keluarga.

Data yang dapat diwariskan:
- Tabungan dan kekayaan sesuai hukum waris.
- Rumah dan tanah.
- Kendaraan.
- Kepemilikan perusahaan.
- Reputasi keluarga.
- Hubungan keluarga.
- Kewajiban atau utang sesuai ketentuan hukum.
jangan mewariskan semua harta pada anak yang di lanjutkan saja, jika terdapat lebih dari 1 anak, maka warisan harus dibagi secara rata dan adil

Jabatan pemerintahan, jabatan politik, pangkat militer, dan jabatan ASN tidak diwariskan.

Anak tetap harus memenuhi persyaratan dan menjalani proses untuk memperoleh jabatan.

## G. Integrasi dan Pengujian

Semua perubahan harus terhubung dengan sistem lama:
- Kalender.
- Usia.
- Keluarga.
- Pendidikan.
- Karier.
- Keuangan.
- Pemerintahan.
- Partai politik.
- Parlemen.
- Kementerian.
- Berita.
- Peristiwa.
- Penyimpanan permainan.

Pastikan dashboard berubah ketika karakter memperoleh pekerjaan, naik jabatan, menjadi pejabat, kehilangan pekerjaan, pensiun, atau berpindah jalur karier.

Pastikan sistem pergantian generasi dapat diuji dengan beberapa skenario usia anak.

Jangan hanya membuat desain tampilan atau menu kosong. Semua tombol dan fitur harus benar-benar berfungsi.

**PRIORITAS:** Perbaiki struktur dashboard dan sistem pergantian generasi terlebih dahulu tanpa merusak fitur yang sudah berjalan.