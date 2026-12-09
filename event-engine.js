(function () {
  const game=window.presidentGame;
  const app=document.getElementById("appShell");
  if(!game||!app) throw new Error("Mesin peristiwa tidak menemukan aplikasi utama.");

  const locations=["pasar kabupaten","kampus negeri","balai warga","kantor kecamatan","ruang kerja bersama","terminal antarkota","puskesmas setempat","kawasan industri"];
  const names=["Ratih","Fajar","Nabila","Rizal","Yuni","Rendra","Siska","Taufik","Laras","Wahyu","Mira","Agung"];
  const subjects=["ketahanan pangan","layanan kesehatan","akses transportasi","peluang kerja muda","layanan administrasi","pendidikan vokasi"];
  const jobs=["mahasiswa","guru muda","analis","perawat","pegawai swasta","pelaku UMKM","ASN daerah","pekerja komunitas"];
  const socialDomains=["students","workers","businesses","farmers","women","regions"];
  const monthNames=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
  const pick=items=>items[Math.floor(Math.random()*items.length)];
  const clamp=(value,min=0,max=100)=>Math.max(min,Math.min(max,value));
  const escapeHtml=value=>String(value===undefined||value===null?"":value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const monthOrdinal=state=>state.year*12+state.month;
  const currentStamp=state=>`${state.year}-${state.month}`;
  const friendship=life=>life.family.friends.filter(friend=>friend.alive);
  const partner=life=>friendship(life).find(friend=>friend.id===life.family.partnerId)||null;
  const isStudent=life=>!!(life.education&&life.education.enrolled);
  const isOfficeholder=life=>!!(life.office&&life.office.active);
  const isEmployed=life=>Number(life.career&&life.career.salary)>0||isOfficeholder(life)||!!life.business;
  const latestFriend=life=>friendship(life).slice().sort((a,b)=>b.bond-a.bond)[0];

  function ctx(life,state) {
    const bestFriend=latestFriend(life);
    const spouse=partner(life);
    return {
      life,state,friend:bestFriend,partner:spouse,
      region:life.profile.placement||life.profile.region||"wilayah setempat",
      npc:bestFriend?bestFriend.name:pick(names),
      job:life.office.active?life.office.title:life.career.title,
      isStudent:isStudent(life),isEmployed:isEmployed(life),isOfficeholder:isOfficeholder(life),
      isPresident:life.office.active&&life.office.positionId==="president",
      isLegislator:life.office.active&&life.office.kind==="legislative",
      isRegional:life.office.active&&life.office.kind==="regional",
      ordinal:monthOrdinal(state)
    };
  }

  const scenarios=[
    {
      id:"student-team-project",context:"student",category:"PENDIDIKAN",format:"DIALOG",
      eligible:c=>c.isStudent,
      build:c=>({
        title:pick(["Pembagian tugas kelompok tidak seimbang","Presentasi kampus berisiko tertunda","Kelompok riset berbeda pendapat soal metode"]),
        description:`Di ${c.life.education.university||"kampus"} wilayah ${c.region}, rekan satu tim ${c.npc} mengaku kesulitan memenuhi bagiannya. Tenggat tinggal dua pekan dan nilai proyek dibagi bersama.`,
        location:"Kampus • "+c.region,npc:c.npc,
        options:[
          {label:"Atur ulang tugas dan jadwalkan bimbingan",detail:"Bantu tim tanpa mengambil alih seluruh pekerjaan",result:"Kelompok menyepakati pembagian baru; koordinasi menguat.",effects:{skill:2,educationIndex:1,friendBond:2},deferred:{months:3,effects:{careerReputation:1,skill:1},text:"Kerja tim yang rapi menjadi catatan positif saat rekomendasi magang."}},
          {label:"Ambil alih bagian yang tertunda",detail:"Lindungi tenggat dengan beban pribadi lebih besar",result:"Proyek selesai tepat waktu, tetapi waktu belajar dan istirahat berkurang.",effects:{skill:1,health:-2,educationIndex:2}},
          {label:"Laporkan pembagian kerja kepada dosen",detail:"Minta penilaian kontribusi dilakukan terpisah",result:"Dosen menengahi pembagian tugas; hubungan tim sedikit renggang.",effects:{educationIndex:1,friendBond:-3,careerReputation:1}}
        ]
      })
    },
    {
      id:"student-research-offer",context:"student",category:"PELUANG",format:"TAWARAN",
      eligible:c=>c.isStudent&&c.life.age<35,
      build:c=>({
        title:"Tawaran membantu riset terapan",
        description:`Dosen ${c.life.education.major||"program studi"} mengajakmu membantu riset kecil tentang ${pick(subjects)} di ${c.region}. Kegiatan memberi pengalaman, tetapi bentrok dengan jadwal kuliah.`,
        location:"Perguruan tinggi • "+c.region,npc:"Dosen pembimbing",
        options:[
          {label:"Terima dengan jadwal terbatas",detail:"Batasi jam kerja agar kuliah tetap berjalan",result:"Pengalaman riset bertambah tanpa mengorbankan seluruh waktu belajar.",effects:{skill:2,educationIndex:1,cash:400000},deferred:{months:5,effects:{careerReputation:2},text:"Hasil riset membantu membuka rekomendasi magang."}},
          {label:"Minta tugas yang lebih sesuai jadwal",detail:"Negosiasikan peran yang lebih kecil",result:"Dosen memberi tugas ringan dan mempertahankanmu dalam jejaring riset.",effects:{skill:1,friendBond:1}},
          {label:"Tolak dan fokus pada semester ini",detail:"Jaga beban kuliah dan kesehatan",result:"Waktu belajar terjaga; kesempatan riset dialihkan kepada mahasiswa lain.",effects:{educationIndex:2,health:1}}
        ]
      })
    },
    {
      id:"student-fee-change",context:"student",category:"KEUANGAN",format:"MASALAH MENDADAK",
      eligible:c=>c.isStudent,
      build:c=>({
        title:"Biaya praktikum berubah",
        description:`Program studi mengumumkan biaya praktikum tambahan di luar jadwal UKT. Beberapa teman ${c.npc} mengusulkan patungan alat di ${c.region}; kondisi saldomu ${c.life.cash<5000000?"sedang terbatas":"masih cukup"}.`,
        location:"Kampus • "+c.region,npc:"Pengelola program studi",
        options:[
          {label:"Ajukan rincian dan skema cicilan",detail:"Minta transparansi biaya sebelum membayar",result:"Pengelola membuka rincian dan memberi waktu pembayaran.",effects:{careerReputation:1,friendBond:1},deferred:{months:2,effects:{cash:300000},text:"Sebagian biaya praktikum dikembalikan setelah pengadaan disesuaikan."}},
          {label:"Bayar dari tabungan",detail:"Pastikan kegiatan praktik tidak tertunda",result:"Kegiatan berjalan sesuai jadwal, tetapi saldo pribadi berkurang.",effects:{cash:-900000,educationIndex:2}},
          {label:"Cari alat bersama teman",detail:"Berbagi akses dan jadwal pemakaian",result:"Pengeluaran lebih rendah; kamu perlu mengatur waktu bersama kelompok.",effects:{cash:-250000,friendBond:3,skill:1}}
        ]
      })
    },
    {
      id:"student-scholarship-deadline",context:"student",category:"BEASISWA",format:"KESEMPATAN",
      eligible:c=>c.isStudent,
      build:c=>({
        title:"Pendaftaran beasiswa hampir ditutup",
        description:`Program bantuan ${c.life.education.degree.toUpperCase()} di ${c.region} meminta portofolio dan rekomendasi dalam dua pekan. Nilai akademikmu ${Number(c.life.education.gpa||0).toFixed(2)}.`,
        location:"Kampus • "+c.region,npc:"Pengelola beasiswa",
        options:[
          {label:"Siapkan berkas dengan dosen pembimbing",detail:"Pastikan capaian dan kebutuhan dijelaskan akurat",result:"Berkas lengkap terkirim tepat waktu dan memenuhi pemeriksaan awal.",effects:{skill:1,educationIndex:1},deferred:{months:2,effects:{cash:700000},text:"Bantuan biaya pendidikan masuk setelah verifikasi."}},
          {label:"Minta perpanjangan tenggat",detail:"Jelaskan dokumen yang belum tersedia",result:"Pengelola memberi waktu tambahan dengan syarat berkas lain lengkap.",effects:{careerReputation:1,health:-1}},
          {label:"Lewatkan kesempatan kali ini",detail:"Fokus menyelesaikan kuliah aktif",result:"Waktu kuliah terjaga; pendaftaran berikutnya dibuka semester depan.",effects:{educationIndex:1,health:1}}
        ]
      })
    },
    {
      id:"student-internship",context:"student",category:"MAGANG",format:"TAWARAN",
      eligible:c=>c.isStudent&&c.life.age<35,
      build:c=>({
        title:"Mitra kampus menawarkan magang singkat",
        description:`Sebuah organisasi di ${c.region} membuka magang yang sesuai dengan ${c.life.education.major||"program studimu"}. Tugasnya nyata, tetapi jamnya berpotensi berbenturan dengan kuliah.`,
        location:"Mitra kampus • "+c.region,npc:"Koordinator magang",
        options:[
          {label:"Ambil jadwal paruh waktu",detail:"Sepakati jam yang tidak mengganggu kelas inti",result:"Magang dimulai dengan target yang terukur.",effects:{skill:2,careerReputation:1,cash:450000},deferred:{months:4,effects:{careerReputation:2},text:"Pengalaman magang menjadi referensi saat melamar pekerjaan."}},
          {label:"Negosiasikan proyek berbasis hasil",detail:"Kurangi kehadiran dan pertahankan output",result:"Mitra menerima bentuk kerja yang lebih fleksibel.",effects:{skill:1,educationIndex:1}},
          {label:"Tolak karena beban kuliah",detail:"Jaga progres akademik semester berjalan",result:"Kelas tetap menjadi prioritas dan mitra membuka peluang di periode berikutnya.",effects:{educationIndex:2,health:1}}
        ]
      })
    },
    {
      id:"student-exam-conflict",context:"student",category:"PENDIDIKAN",format:"KEJADIAN MENDADAK",
      eligible:c=>c.isStudent,
      build:c=>({
        title:"Jadwal ujian bertabrakan dengan tanggung jawab keluarga",
        description:`Jadwal ujian di ${c.life.education.university||"kampus"} berubah saat keluargamu meminta bantuan di ${c.region}. Dosen memberi satu kesempatan mengajukan penyesuaian sebelum jadwal final.`,
        location:"Kalender akademik • "+c.region,npc:"Dosen pengampu",
        options:[
          {label:"Ajukan penjadwalan ulang dengan bukti",detail:"Jelaskan kebutuhan tanpa mengabaikan aturan akademik",result:"Dosen mempertimbangkan penyesuaian dan meminta dokumen pendukung.",effects:{educationIndex:1,parentBond:2,health:-1}},
          {label:"Cari bantuan keluarga untuk urusan rumah",detail:"Pertahankan jadwal ujian yang sudah diumumkan",result:"Keluarga membagi tugas dan kamu dapat fokus pada persiapan ujian.",effects:{educationIndex:2,parentBond:1}},
          {label:"Hadapi ujian dan jadwalkan bantuan setelahnya",detail:"Penuhi kewajiban kuliah dengan komunikasi terbuka",result:"Ujian tetap berlangsung; keluarga menunggu waktu yang kamu janjikan.",effects:{educationIndex:1,parentBond:-1}}
        ]
      })
    },
    {
      id:"student-campus-organization",context:"student",category:"ORGANISASI",format:"UNDANGAN",
      eligible:c=>c.isStudent,
      build:c=>({
        title:"Organisasi kampus meminta bantuan mengelola acara",
        description:`Panitia ${pick(["forum karier","diskusi layanan publik","pameran karya mahasiswa"])} di ${c.region} kehilangan koordinator logistik. Temanmu ${c.npc} mengajakmu membantu selama beberapa pekan.`,
        location:"Kampus • "+c.region,npc:c.npc,
        options:[
          {label:"Ambil tanggung jawab dengan tim pendamping",detail:"Bagi tugas agar kuliah tetap berjalan",result:"Acara tertata dan kamu mendapat pengalaman koordinasi.",effects:{skill:2,careerReputation:1,friendBond:2}},
          {label:"Bantu satu bagian yang jelas",detail:"Kontribusikan waktu terbatas pada kebutuhan utama",result:"Panitia menutup kekosongan tugas tanpa membebani jadwalmu.",effects:{friendBond:2,educationIndex:1}},
          {label:"Tolak dan bantu mencari pengganti",detail:"Jujur tentang kapasitas dan jaga hubungan",result:"Panitia mengatur relawan lain dan tetap menghargai dukunganmu.",effects:{friendBond:1,health:1}}
        ]
      })
    },
    {
      id:"student-roommate",context:"student",category:"SOSIAL KAMPUS",format:"PERCAKAPAN",
      eligible:c=>c.isStudent,
      build:c=>({
        title:"Teman belajar meminta bantuan tempat tinggal",
        description:`Teman kampus ${c.npc} perlu mencari tempat tinggal sementara dekat ${c.region}. Ia meminta saran, sementara pengeluaran dan privasimu juga perlu dipertimbangkan.`,
        location:"Lingkungan kampus • "+c.region,npc:c.npc,
        options:[
          {label:"Bantu mencari kos bersama tanpa berbagi kamar",detail:"Dukung teman dengan menjaga batas pribadi",result:"Teman menemukan pilihan yang sesuai anggaran dan jarak.",effects:{friendBond:4,skill:1}},
          {label:"Tawarkan tinggal singkat dengan aturan jelas",detail:"Tetapkan batas waktu dan pembagian biaya",result:"Teman terbantu dan kesepakatan rumah tangga dibuat tertulis.",effects:{cash:-350000,friendBond:3,health:-1}},
          {label:"Hubungkan dengan layanan kampus",detail:"Arahkan ke bantuan tempat tinggal yang tersedia",result:"Petugas kampus membantu mencarikan alternatif aman.",effects:{friendBond:2,careerReputation:1}}
        ]
      })
    },
    {
      id:"career-workload",context:"career",category:"PEKERJAAN",format:"NEGOSIASI",
      eligible:c=>c.isEmployed&&!c.life.office.active,
      build:c=>({
        title:"Perubahan jadwal kerja mendadak",
        description:`Atasan meminta tim ${c.life.career.title} mengambil giliran tambahan karena ${pick(["rekan sedang sakit","permintaan pelanggan naik","sistem kerja baru belum stabil"])}. Kamu juga memiliki komitmen pribadi di ${c.region}.`,
        location:"Tempat kerja • "+c.region,npc:"Atasan dan rekan satu tim",
        options:[
          {label:"Tawarkan jadwal pengganti yang realistis",detail:"Bantu tim tanpa menerima beban tanpa batas",result:"Atasan menerima jadwal kompromi dan tim tetap memiliki waktu pemulihan.",effects:{careerReputation:2,health:-1},deferred:{months:4,effects:{careerReputation:1},text:"Kinerja konsisten membuatmu dipertimbangkan untuk proyek berikutnya."}},
          {label:"Ambil giliran tambahan",detail:"Tuntaskan kebutuhan operasional segera",result:"Pekerjaan selesai dan penghasilan lembur bertambah, tetapi energi menurun.",effects:{cash:650000,careerReputation:2,health:-3}},
          {label:"Tolak dengan alasan dan bukti jadwal",detail:"Jaga batas kerja dan komitmen yang sudah ada",result:"Jadwalmu terjaga; atasan meminta rencana pengganti dari tim.",effects:{health:1,careerReputation:-1}}
        ]
      })
    },
    {
      id:"career-referral",context:"career",category:"PELUANG",format:"REKOMENDASI",
      eligible:c=>c.isEmployed||c.life.track==="professional"||c.life.track==="asn"||c.life.track==="politics",
      build:c=>({
        title:"Relasi lama menawarkan rekomendasi",
        description:`${c.npc} yang mengenal hasil kerjamu menyampaikan lowongan/proyek baru di ${c.region}. Syaratnya cocok sebagian, tetapi perlu portofolio yang lebih kuat.`,
        location:"Jejaring profesional • "+c.region,npc:c.npc,
        options:[
          {label:"Minta rincian dan siapkan portofolio",detail:"Periksa tanggung jawab sebelum menyatakan setuju",result:"Kamu mendapat kesempatan wawancara dan umpan balik yang jelas.",effects:{skill:2,careerReputation:2,friendBond:2},deferred:{months:2,effects:{cash:1200000,careerReputation:1},text:"Proyek rekomendasi menghasilkan honor dan pengalaman baru."}},
          {label:"Terima segera",detail:"Ambil peluang sebelum ditawarkan ke orang lain",result:"Peluang terbuka cepat, tetapi lingkup tugas masih perlu dinegosiasikan.",effects:{cash:700000,skill:1,health:-1}},
          {label:"Bagikan peluang kepada rekan yang lebih cocok",detail:"Jaga kepercayaan jejaring dan hubungan jangka panjang",result:"Relasi menghargai kejujuranmu dan memperluas jaringan profesional.",effects:{friendBond:5,careerReputation:1}}
        ]
      })
    },
    {
      id:"career-review",context:"career",category:"EVALUASI KERJA",format:"PENILAIAN",
      eligible:c=>c.isEmployed&&!c.life.office.active,
      build:c=>({
        title:"Evaluasi kinerja meminta bukti hasil kerja",
        description:`Manajer di ${c.region} meninjau targetmu sebagai ${c.life.career.title}. Salah satu capaian tim tertunda karena perubahan kebutuhan klien.`,
        location:"Tempat kerja • "+c.region,npc:"Manajer tim",
        options:[
          {label:"Tunjukkan capaian dan akui bagian yang tertunda",detail:"Pisahkan kontribusi pribadi dan hasil tim",result:"Evaluasi mencatat hasil secara seimbang dan menetapkan target perbaikan.",effects:{careerReputation:2,skill:1}},
          {label:"Minta dukungan pelatihan teknis",detail:"Ubah hambatan menjadi rencana peningkatan kompetensi",result:"Atasan menyetujui pelatihan dan jadwal evaluasi ulang.",effects:{skill:2,health:1},deferred:{months:3,effects:{careerReputation:2},text:"Kompetensi baru membantu menyelesaikan tugas lanjutan."}},
          {label:"Tanggung seluruh keterlambatan tim",detail:"Lindungi rekan meski catatan kinerja pribadi terdampak",result:"Rekan menghargai sikapmu, tetapi evaluasi meminta bukti kontribusi lebih jelas.",effects:{friendBond:3,careerReputation:-2}}
        ]
      })
    },
    {
      id:"career-certification",context:"career",category:"PELATIHAN",format:"KESEMPATAN",
      eligible:c=>c.isEmployed&&!c.life.office.active,
      build:c=>({
        title:"Pelatihan sertifikasi dibuka untuk pekerja",
        description:`Lembaga pelatihan di ${c.region} membuka sertifikasi terkait pekerjaanmu. Biaya dapat ditanggung sebagian oleh kantor, tetapi kuota terbatas.`,
        location:"Pengembangan profesi • "+c.region,npc:"Bagian pengembangan SDM",
        options:[
          {label:"Ajukan dukungan kantor dengan rencana manfaat",detail:"Jelaskan penerapan sertifikasi pada pekerjaan",result:"Kantor menanggung sebagian biaya dan meminta laporan penerapan.",effects:{cash:-300000,skill:2,careerReputation:1},deferred:{months:5,effects:{careerReputation:2,cash:500000},text:"Sertifikasi membantu mendapat proyek dan tunjangan kompetensi."}},
          {label:"Bayar sendiri dan belajar di luar jam kerja",detail:"Pertahankan jadwal tim tanpa membebani anggaran kantor",result:"Pendaftaran disetujui, namun waktu istirahat perlu dijaga.",effects:{cash:-900000,skill:3,health:-1}},
          {label:"Tunggu periode berikutnya",detail:"Prioritaskan kebutuhan rumah tangga saat ini",result:"Dana tetap tersedia dan kesempatan sertifikasi dapat dicoba lagi.",effects:{cash:0,health:1}}
        ]
      })
    },
    {
      id:"career-client-dispute",context:"career",category:"LAYANAN",format:"KONFLIK",
      eligible:c=>c.isEmployed&&!c.life.office.active,
      build:c=>({
        title:"Klien keberatan atas hasil pekerjaan",
        description:`Klien di ${c.region} menyatakan hasil proyek tidak sesuai harapan, meski permintaan berubah setelah pekerjaan dimulai. Atasan meminta rencana penyelesaian.`,
        location:"Tempat kerja • "+c.region,npc:"Klien dan atasan",
        options:[
          {label:"Tinjau kesepakatan dan buat daftar perubahan",detail:"Bedakan ruang lingkup awal dari permintaan tambahan",result:"Klien menerima tahapan revisi dan biaya tambahan dibahas terbuka.",effects:{careerReputation:2,skill:1}},
          {label:"Selesaikan satu revisi tanpa biaya",detail:"Jaga relasi sambil membatasi pekerjaan ulang",result:"Hubungan klien membaik, tetapi margin proyek menurun.",effects:{cash:-450000,careerReputation:1}},
          {label:"Minta atasan memimpin negosiasi",detail:"Hindari janji di luar kewenanganmu",result:"Atasan mengambil alih negosiasi dan kamu diminta menyiapkan bukti.",effects:{skill:1,careerReputation:-1}}
        ]
      })
    },
    {
      id:"career-contract",context:"career",category:"KONTRAK KERJA",format:"KEPUTUSAN",
      eligible:c=>c.isEmployed&&!c.life.office.active,
      build:c=>({
        title:"Kontrak kerja mendekati tanggal peninjauan",
        description:`Perusahaan di ${c.region} menawarkan perpanjangan dengan lingkup tugas lebih luas. Rincian tunjangan dan jam kerja belum final.`,
        location:"Tempat kerja • "+c.region,npc:"Pengelola SDM",
        options:[
          {label:"Minta rincian tertulis sebelum menjawab",detail:"Bandingkan tanggung jawab, upah, dan jam kerja",result:"Perusahaan mengirim draf lengkap untuk dibahas.",effects:{careerReputation:1,skill:1}},
          {label:"Terima setelah negosiasi tunjangan",detail:"Pastikan perubahan beban kerja tercermin dalam kesepakatan",result:"Tunjangan disesuaikan dan kontrak diperpanjang.",effects:{cash:900000,careerReputation:2},deferred:{months:4,effects:{cash:900000},text:"Perpanjangan kontrak menjaga kestabilan penghasilan."}},
          {label:"Tolak dan mulai mencari pilihan lain",detail:"Jaga ruang untuk kesempatan yang lebih cocok",result:"Kamu mempertahankan kendali karier, tetapi pendapatan berikutnya belum pasti.",effects:{careerReputation:0,health:-1}}
        ]
      })
    },
    {
      id:"career-peer-conflict",context:"career",category:"RELASI KERJA",format:"MEDIASI",
      eligible:c=>c.isEmployed&&!c.life.office.active,
      build:c=>({
        title:"Rekan kerja menilai kontribusinya tidak diakui",
        description:`Rekan satu tim ${c.npc} merasa hasil kerjanya tidak tercantum dalam laporan proyek ${c.region}. Ia memintamu mendukung koreksi sebelum presentasi.`,
        location:"Tempat kerja • "+c.region,npc:c.npc,
        options:[
          {label:"Periksa catatan kerja bersama",detail:"Koreksi kredit berdasarkan bukti kontribusi",result:"Laporan diperbaiki dan rekan merasa diperlakukan adil.",effects:{friendBond:5,careerReputation:1}},
          {label:"Minta fasilitator netral menengahi",detail:"Hindari memutuskan tanpa mendengar semua pihak",result:"Atasan memeriksa catatan dan menetapkan format kontribusi tim.",effects:{skill:1,friendBond:2}},
          {label:"Tetap pada laporan yang sudah disetujui",detail:"Hindari perubahan pada menit terakhir",result:"Presentasi berjalan, tetapi hubungan rekan kerja menegang.",effects:{careerReputation:1,friendBond:-4}}
        ]
      })
    },
    {
      id:"career-role-change",context:"career",category:"PROMOSI",format:"TAWARAN",
      eligible:c=>c.isEmployed&&!c.life.office.active&&c.life.career.reputation>=45,
      build:c=>({
        title:"Tanggung jawab baru ditawarkan tanpa perubahan jabatan",
        description:`Tim di ${c.region} membutuhkan koordinator sementara untuk menangani ${pick(["proyek lintas divisi","layanan pelanggan baru","pelatihan pekerja muda"])}. Pengalaman dapat bertambah, tetapi kompensasi belum dibicarakan.`,
        location:"Peluang karier • "+c.region,npc:"Pimpinan unit",
        options:[
          {label:"Terima dengan masa uji dan target jelas",detail:"Tentukan jadwal evaluasi dan ruang lingkup",result:"Tanggung jawab dimulai dengan target dan masa uji tertulis.",effects:{skill:2,careerReputation:2},deferred:{months:3,effects:{careerReputation:2,cash:600000},text:"Evaluasi peran sementara menghasilkan penyesuaian tanggung jawab."}},
          {label:"Minta pengakuan tugas dan kompensasi lebih dahulu",detail:"Samakan beban baru dengan imbalan",result:"Pimpinan membuka pembicaraan kompensasi sebelum tugas dimulai.",effects:{careerReputation:1}},
          {label:"Tolak secara baik dan bantu transisi",detail:"Jaga komitmen yang sedang berjalan",result:"Tim mencari kandidat lain dan hubungan profesional tetap baik.",effects:{friendBond:2,health:1}}
        ]
      })
    },
    {
      id:"business-supplier",category:"USAHA",format:"TAWARAN",
      eligible:c=>!!c.life.business,
      build:c=>({
        title:"Pemasok meminta perubahan tempo pembayaran",
        description:`Pemasok ${c.npc} di ${c.region} meminta pembayaran lebih cepat karena harga bahan ${c.state.inflation>4?"sedang naik":"mulai berfluktuasi"}. Pesanan pelanggan tetap berjalan.`,
        location:"Rantai pasok • "+c.region,npc:c.npc,
        options:[
          {label:"Negosiasikan pembayaran bertahap",detail:"Jaga arus kas kedua pihak",result:"Pemasok menyetujui pembayaran bertahap dengan jumlah pesanan sedikit dikurangi.",effects:{cash:-400000,businessReputation:2},deferred:{months:3,effects:{cash:900000,businessReputation:1},text:"Hubungan pemasok yang stabil menurunkan biaya pembelian berikutnya."}},
          {label:"Bayar penuh untuk mempertahankan stok",detail:"Amankan operasional dan pesanan berjalan",result:"Stok tersedia, tetapi dana usaha untuk kebutuhan lain menipis.",effects:{cash:-1300000,careerReputation:1}},
          {label:"Cari pemasok alternatif",detail:"Bandingkan harga dan ketepatan pengiriman",result:"Biaya awal turun, tetapi kualitas dan jadwal pemasok baru belum teruji.",effects:{skill:1,cash:250000,careerReputation:-1}}
        ]
      })
    },
    {
      id:"household-cashflow",category:"KEUANGAN",format:"PERMASALAHAN",
      eligible:c=>true,
      build:c=>({
        title:"Pengeluaran rumah tangga tak terjadwal",
        description:`Tagihan perbaikan/perawatan sebesar ${c.life.cash<3000000?"Rp 1,4 juta terasa berat bagi saldo saat ini":"Rp 1,4 juta muncul bersamaan dengan kebutuhan rutin"} di ${c.region}. Harga bahan mengikuti inflasi ${c.state.inflation.toFixed(1)}%.`,
        location:"Rumah tangga • "+c.region,npc:"Pengelola kontrakan / penyedia layanan",
        options:[
          {label:"Minta rincian dan bayar bertahap",detail:"Pastikan pekerjaan dan biaya tercatat",result:"Penyedia memberi jadwal cicilan tanpa biaya tambahan.",effects:{cash:-450000,careerReputation:1}},
          {label:"Gunakan dana darurat",detail:"Selesaikan perbaikan agar tidak bertambah parah",result:"Masalah rumah selesai, tetapi tabungan menurun.",effects:{cash:-1400000,health:1}},
          {label:"Tunda bagian yang tidak mendesak",detail:"Sisihkan uang untuk kebutuhan pokok lebih dulu",result:"Arus kas terjaga, namun perbaikan kecil masih menunggu.",effects:{health:-1,familyReputation:-1}}
        ]
      })
    },
    {
      id:"health-check",category:"KESEHATAN",format:"PENGINGAT",
      eligible:c=>c.life.health<82||Math.random()<.3,
      build:c=>({
        title:pick(["Keluhan yang berulang perlu diperiksa","Puskesmas membuka jadwal skrining","Teman mengingatkanmu untuk beristirahat"]),
        description:`${c.life.health<60?"Kondisi kesehatanmu menurun dan keluhan mengganggu kegiatan.":"Rutinitas padat mulai terasa di tubuhmu."} Puskesmas ${c.region} menawarkan pemeriksaan dasar.`,
        location:"Layanan kesehatan • "+c.region,npc:"Petugas kesehatan / "+c.npc,
        options:[
          {label:"Jadwalkan pemeriksaan",detail:"Sisihkan waktu untuk evaluasi kesehatan",result:"Pemeriksaan membantu menemukan langkah perawatan lebih awal.",effects:{cash:-250000,health:5}},
          {label:"Kurangi satu kegiatan dan beristirahat",detail:"Pulihkan tenaga tanpa biaya tambahan",result:"Energi membaik, tetapi satu target pekerjaan tertunda.",effects:{health:3,careerReputation:-1}},
          {label:"Tunda dan pantau gejalanya",detail:"Lanjutkan rutinitas dengan lebih berhati-hati",result:"Tidak ada perubahan segera; keluhan masih perlu dipantau.",effects:{health:-2}}
        ]
      })
    },
    {
      id:"parent-needs",category:"KELUARGA",format:"PERMINTAAN",
      eligible:c=>c.life.profile.parentsAlive!==false&&(c.life.profile.parentRelationship<90||Math.random()<.25),
      build:c=>({
        title:pick(["Orang tua meminta bantuan mengurus layanan","Kabar keluarga membutuhkan waktumu","Rencana keluarga berubah mendadak"]),
        description:`Orang tua di ${c.region} meminta bantuan mengurus ${pick(["pemeriksaan kesehatan","dokumen layanan publik","perbaikan rumah sederhana"])}. Kesibukanmu bulan ini ${c.life.career.salary>0||c.life.office.active?"cukup padat":"masih dapat diatur"}.`,
        location:"Keluarga • "+c.region,npc:"Orang tua",
        options:[
          {label:"Atur waktu dan temani mereka",detail:"Bantu langsung sambil menjaga jadwal penting",result:"Urusan selesai dan hubungan keluarga menguat.",effects:{cash:-400000,parentBond:5,health:-1}},
          {label:"Bantu mengatur layanan dari jauh",detail:"Koordinasikan dengan kerabat atau petugas setempat",result:"Kebutuhan keluarga ditangani dengan biaya dan waktu lebih ringan.",effects:{cash:-150000,parentBond:2,skill:1}},
          {label:"Jelaskan keterbatasan dan tentukan tanggal lain",detail:"Jujur tentang waktu dan kemampuan finansial",result:"Orang tua menerima penjadwalan ulang, tetapi berharap kamu menepati janji.",effects:{parentBond:-1,careerReputation:1}}
        ]
      })
    },
    {
      id:"friend-career-news",category:"SOSIAL",format:"KABAR",
      eligible:c=>c.life.family.friends.some(friend=>friend.alive),
      build:c=>({
        title:"Teman mendapat peluang kerja di daerah lain",
        description:`${c.npc}, ${c.friend?c.friend.occupation:"rekan"}, bercerita menerima tawaran di ${pick(["Surabaya","Bandung","Makassar","Semarang","Balikpapan"])}. Ia meminta masukan sebelum memutuskan pindah dari ${c.region}.`,
        location:"Percakapan pribadi • "+c.region,npc:c.npc,
        options:[
          {label:"Bantu membandingkan pilihan secara jujur",detail:"Timbang pengembangan karier dan dukungan sosial",result:"Teman mengambil keputusan dengan rencana yang lebih matang.",effects:{friendBond:4,careerReputation:1}},
          {label:"Sarankan bertahan sampai ada kepastian",detail:"Utamakan kestabilan penghasilan dan tempat tinggal",result:"Teman memilih menunda; hubungan terjaga meski peluang belum pasti.",effects:{friendBond:2}},
          {label:"Hubungkan dengan jejaring profesionalmu",detail:"Beri akses kontak tanpa menjanjikan hasil",result:"Teman memperoleh informasi baru dan jaringanmu ikut berkembang.",effects:{friendBond:5,skill:1,careerReputation:1},deferred:{months:4,effects:{careerReputation:1},text:"Jejaring profesional saling memberi rekomendasi."}}
        ]
      })
    },
    {
      id:"family-child-school",category:"KELUARGA",format:"KEJADIAN KELUARGA",
      eligible:c=>c.life.family.children.some(child=>child.alive&&child.age<18),
      build:c=>{
        const child=c.life.family.children.find(item=>item.alive&&item.age<18);
        return {
          title:`Kegiatan sekolah ${child.name} membutuhkan keputusan`,
          description:`Sekolah menawarkan ${pick(["program kunjungan belajar","klub sains daerah","kelas seni akhir pekan"])} di ${c.region}. Biaya dan jadwalnya bersaing dengan kebutuhan keluarga bulan ini.`,
          location:"Sekolah • "+c.region,npc:child.name,
          options:[
            {label:"Dukung dengan batas anggaran",detail:"Bantu anak ikut tanpa mengganggu kebutuhan pokok",result:"Anak mendapat pengalaman baru dan merasa didukung.",effects:{cash:-500000,childBond:4,educationIndex:1}},
            {label:"Cari beasiswa atau bantuan sekolah",detail:"Minta opsi keringanan sebelum membayar",result:"Sekolah menawarkan keringanan; prosesnya membutuhkan komunikasi.",effects:{cash:-100000,childBond:2,careerReputation:1}},
            {label:"Tunda dan cari kegiatan gratis",detail:"Jelaskan kondisi keluarga dengan terbuka",result:"Anak memahami alasanmu dan memilih kegiatan komunitas yang lebih terjangkau.",effects:{childBond:1,familyReputation:1}}
          ]
        };
      }
    },
    {
      id:"regional-weather",category:"WILAYAH",format:"MASALAH MENDADAK",
      eligible:c=>c.life.profile.placement||c.life.profile.region,
      build:c=>({
        title:pick(["Hujan lebat mengganggu akses lingkungan","Jalan penghubung pasar ditutup sementara","Pasokan air bersih terganggu di beberapa RT"]),
        description:`Warga ${c.region} melaporkan ${pick(["genangan di jalur sekolah","akses pedagang terputus","antrean air di permukiman"])}. ${c.npc} mengajakmu ikut menghubungkan warga dengan layanan yang tepat.`,
        location:"Lingkungan • "+c.region,npc:c.npc,
        options:[
          {label:"Bantu koordinasi kebutuhan paling mendesak",detail:"Utamakan keselamatan dan data warga",result:"Relawan dan layanan daerah membagi tugas berdasarkan kebutuhan.",effects:{cash:-300000,health:-1,regionBond:3}},
          {label:"Sebarkan informasi layanan resmi",detail:"Cegah kabar simpang siur dan arahkan laporan",result:"Informasi lebih jelas; penanganan fisik tetap dilakukan petugas.",effects:{careerReputation:1,regionBond:2}},
          {label:"Donasikan barang melalui posko tepercaya",detail:"Pilih kebutuhan yang dapat segera disalurkan",result:"Bantuan tersalurkan, meski jangkauannya terbatas.",effects:{cash:-700000,regionBond:3}}
        ]
      })
    },
    {
      id:"community-volunteer",category:"SOSIAL",format:"AJAKAN",
      eligible:c=>true,
      build:c=>({
        title:"Warga mengajakmu menggerakkan kegiatan bersama",
        description:`Kelompok warga ${c.region} merencanakan kegiatan ${pick(["kelas belajar akhir pekan","pasar murah produk lokal","perbaikan ruang publik"])}. Mereka meminta satu orang membantu mengatur koordinasi.`,
        location:"Komunitas • "+c.region,npc:c.npc,
        options:[
          {label:"Ambil peran terbatas dan ajak relasi lain",detail:"Bagikan tanggung jawab agar kegiatan berkelanjutan",result:"Kegiatan berjalan dan jejaring sosialmu makin kuat.",effects:{cash:-250000,friendBond:3,careerReputation:2},deferred:{months:3,effects:{careerReputation:1},text:"Pengalaman koordinasi komunitas tercatat sebagai portofolio."}},
          {label:"Bantu kebutuhan tertentu saja",detail:"Sumbang waktu atau keahlian sesuai kemampuan",result:"Kontribusimu membantu satu bagian tanpa mengganggu kegiatan utama.",effects:{skill:1,friendBond:2}},
          {label:"Tolak dan sarankan relawan lain",detail:"Jaga komitmen yang sudah dijadwalkan",result:"Kelompok mencari koordinator lain dan tetap menjaga hubungan baik.",effects:{friendBond:1}}
        ]
      })
    },
    {
      id:"government-local-service",context:"office",category:"PELAYANAN PUBLIK",format:"RAPAT",
      eligible:c=>c.isRegional||c.isPresident||c.life.track==="asn"&&c.life.career.salary>0,
      build:c=>({
        title:"Antrean layanan warga memanjang",
        description:`Laporan dari ${c.region} menunjukkan antrean ${pick(["administrasi kependudukan","bantuan usaha kecil","rujukan kesehatan"])} bertambah. Petugas lapangan meminta keputusan tentang jadwal dan keterbukaan informasi.`,
        location:"Layanan daerah • "+c.region,npc:"Petugas layanan",
        options:[
          {label:"Periksa alur layanan dan buka jadwal alternatif",detail:"Uji perbaikan kecil sebelum memperluas kebijakan",result:"Warga mendapat kepastian jadwal dan petugas menguji alur baru.",effects:{careerReputation:2,publicTrust:2},deferred:{months:3,effects:{publicTrust:2},text:"Evaluasi menunjukkan waktu antrean membaik."}},
          {label:"Tambahkan petugas sementara",detail:"Atasi kepadatan dengan sumber daya terbatas",result:"Antrean berkurang, tetapi beban anggaran dan petugas meningkat.",effects:{cash:-500000,publicTrust:3,health:-1}},
          {label:"Minta data sebelum mengubah layanan",detail:"Hindari keputusan berdasarkan satu laporan",result:"Keputusan tertunda satu bulan; data warga dikumpulkan lebih rapi.",effects:{skill:1,careerReputation:1,publicTrust:-1}}
        ]
      })
    },
    {
      id:"legislative-compromise",context:"office",category:"LEGISLATIF",format:"NEGOSIASI",
      eligible:c=>c.isLegislator,
      build:c=>({
        title:"Dua kelompok fraksi berbeda soal jadwal dengar pendapat",
        description:`Komisi di ${c.region} menerima masukan tentang ${pick(subjects)}. Koalisi meminta jadwal cepat, sementara kelompok lain menginginkan pelibatan warga terdampak.`,
        location:"Rapat komisi • "+c.region,npc:"Anggota lintas fraksi",
        options:[
          {label:"Buka sesi dengar pendapat dan terbitkan notula",detail:"Sisihkan waktu untuk kelompok terdampak",result:"Jadwal mundur, tetapi dasar pembahasan menjadi lebih lengkap.",effects:{careerReputation:2,publicTrust:2,worldParliament:1}},
          {label:"Bagi pembahasan menjadi dua tahap",detail:"Dengar masukan awal, lalu bahas substansi",result:"Kedua kelompok menerima kompromi dengan tindak lanjut tertulis.",effects:{careerReputation:1,worldParliament:2,friendBond:1},deferred:{months:2,effects:{careerReputation:1},text:"Kompromi komisi memperkuat kepercayaan lintas kelompok."}},
          {label:"Gunakan jadwal mayoritas",detail:"Pertahankan agenda dan catat keberatan",result:"Agenda tetap berjalan, namun sebagian masukan publik tertunda.",effects:{worldParliament:1,publicTrust:-2}}
        ]
      })
    },
    {
      id:"office-document",context:"office",category:"AKUNTABILITAS",format:"PEMERIKSAAN",
      eligible:c=>c.isOfficeholder||c.life.track==="asn"&&c.life.career.salary>0,
      build:c=>({
        title:"Berkas kegiatan menunggu persetujuan",
        description:`Rekan kerja meminta paraf atas ringkasan ${pick(["pengadaan rutin","perjalanan dinas","bantuan layanan warga"])} sebelum batas pelaporan. Lampiran pembanding belum lengkap; ${c.npc} meminta keputusanmu.`,
        location:"Kantor • "+c.region,npc:c.npc,
        options:[
          {label:"Minta lampiran dan verifikasi angka",detail:"Tunda persetujuan sampai bukti tersedia",result:"Berkas diperbaiki sebelum dikirim; jadwal sedikit mundur.",effects:{careerReputation:2,auditRisk:-3}},
          {label:"Setujui dengan catatan kekurangan",detail:"Catat keterbatasan dan minta tindak lanjut tertulis",result:"Kegiatan berjalan, sementara bagian yang kurang harus dilengkapi.",effects:{careerReputation:1},deferred:{months:2,effects:{careerReputation:-1},text:"Dokumen yang belum lengkap kembali diminta dalam evaluasi."}},
          {label:"Paraf tanpa memeriksa lampiran",detail:"Utamakan tenggat dan lanjutkan pemeriksaan nanti",result:"Berkas terkirim cepat, tetapi satuan pengawasan menjadwalkan pemeriksaan lanjutan.",effects:{careerReputation:-1,auditRisk:8},chain:{type:"document-review",months:1,source:"Persetujuan berkas tanpa verifikasi"}}
        ]
      })
    },
    {
      id:"office-budget-priorities",context:"office",category:"ANGGARAN",format:"RAPAT",
      eligible:c=>c.isOfficeholder,
      build:c=>({
        title:"Ruang anggaran untuk dua kebutuhan menyempit",
        description:`Tim di ${c.region} menyusun ulang anggaran setelah biaya operasional meningkat. Perwakilan layanan dasar dan infrastruktur meminta prioritas yang berbeda.`,
        location:"Rapat anggaran • "+c.region,npc:"Tim anggaran dan unit layanan",
        options:[
          {label:"Lindungi layanan dasar, tunda proyek non-darurat",detail:"Terbitkan alasan dan jadwal evaluasi ulang",result:"Layanan inti terjaga, sementara proyek lain menunggu pembahasan berikutnya.",effects:{publicTrust:2,worldEconomy:1}},
          {label:"Bagi anggaran dengan target hasil terukur",detail:"Minta kedua unit menyepakati indikator dan pelaporan",result:"Kedua kebutuhan berjalan terbatas dengan pengawasan berkala.",effects:{skill:1,careerReputation:1,publicTrust:1}},
          {label:"Pertahankan rencana semula",detail:"Hindari perubahan sebelum data biaya diperiksa",result:"Agenda tetap berjalan, tetapi unit layanan meminta penjelasan publik.",effects:{careerReputation:1,publicTrust:-2}}
        ]
      })
    },
    {
      id:"office-citizen-petition",context:"office",category:"ASPIRASI WARGA",format:"ADUAN",
      eligible:c=>c.isRegional||c.isPresident||c.isLegislator,
      build:c=>({
        title:"Petisi warga meminta tindak lanjut",
        description:`Warga dari ${pick(["kawasan padat","sentra usaha kecil","permukiman pinggiran"])} di ${c.region} mengirim petisi tentang ${pick(["akses layanan kesehatan","jalur transportasi","kepastian bantuan usaha"])}. Mereka meminta jawaban dengan tenggat yang jelas.`,
        location:"Kantor layanan • "+c.region,npc:"Perwakilan warga",
        options:[
          {label:"Terima audiensi dan minta data lapangan",detail:"Tentukan jadwal, penanggung jawab, dan tindak lanjut",result:"Warga memperoleh jalur resmi dan petugas mengumpulkan bukti.",effects:{publicTrust:3,careerReputation:1},deferred:{months:2,effects:{publicTrust:1},text:"Laporan lapangan memberi dasar untuk menjawab petisi."}},
          {label:"Jawab tertulis dengan batas kewenangan",detail:"Jelaskan apa yang dapat dan belum dapat dilakukan",result:"Jawaban diterima sebagai langkah awal, meski warga menunggu solusi.",effects:{skill:1,publicTrust:1}},
          {label:"Teruskan kepada instansi terkait",detail:"Pastikan ada nomor rujukan dan tanggal pemantauan",result:"Petisi diteruskan dengan permintaan pembaruan status.",effects:{careerReputation:1,publicTrust:-1}}
        ]
      })
    },
    {
      id:"office-emergency-coordination",context:"office",category:"KESIAPSIAGAAN",format:"KRISIS",
      eligible:c=>c.isRegional||c.isPresident,
      build:c=>({
        title:"Cuaca ekstrem mengganggu layanan di beberapa wilayah",
        description:`Laporan ${c.region} menyebut ${pick(["akses jalan terputus sementara","pusat kesehatan kelebihan pasien","pasokan air bersih terganggu"])}. Informasi awal belum lengkap dan beberapa instansi menawarkan bantuan.`,
        location:"Pusat koordinasi • "+c.region,npc:"Koordinator lapangan",
        options:[
          {label:"Aktifkan posko bersama dan verifikasi laporan",detail:"Utamakan keselamatan, data warga, dan pembaruan berkala",result:"Bantuan bergerak melalui satu jalur koordinasi dengan informasi yang diperiksa.",effects:{publicTrust:3,worldSecurity:1,cash:-700000},deferred:{months:2,effects:{publicTrust:1},text:"Evaluasi posko mencatat layanan kembali pulih."}},
          {label:"Kirim bantuan terbatas ke titik terverifikasi",detail:"Jaga cadangan sambil menunggu gambaran lengkap",result:"Kebutuhan darurat utama tertangani dan pemetaan dilanjutkan.",effects:{publicTrust:2,cash:-350000}},
          {label:"Tunggu laporan gabungan sebelum bergerak",detail:"Kurangi risiko salah sasaran, tetapi waktu respons bertambah",result:"Data lebih rapi, sementara warga meminta kepastian bantuan.",effects:{skill:1,publicTrust:-2}}
        ]
      })
    },
    {
      id:"office-procurement-review",context:"office",category:"PENGADAAN",format:"EVALUASI",
      eligible:c=>c.isOfficeholder||c.life.track==="asn"&&c.life.career.salary>0,
      build:c=>({
        title:"Evaluasi pengadaan menemukan perbedaan spesifikasi",
        description:`Tim pemeriksa di ${c.region} melihat selisih antara kebutuhan unit dan spesifikasi pada dokumen pengadaan. Belum ada bukti pelanggaran, tetapi keputusan koreksi perlu dicatat.`,
        location:"Unit pengawasan • "+c.region,npc:"Tim pemeriksa",
        options:[
          {label:"Hentikan tahap berikutnya dan minta klarifikasi terbuka",detail:"Amankan dokumen dan beri kesempatan pemasok menjawab",result:"Proses ditunda untuk pemeriksaan yang dapat ditelusuri.",effects:{auditRisk:-3,careerReputation:2}},
          {label:"Lanjutkan bagian yang tidak bermasalah",detail:"Pisahkan pekerjaan yang sesuai dari spesifikasi yang dipersoalkan",result:"Layanan berjalan sebagian dan bagian lain diperiksa lebih lanjut.",effects:{skill:1,publicTrust:1},deferred:{months:2,effects:{careerReputation:1},text:"Catatan pemeriksaan membantu menutup selisih spesifikasi."}},
          {label:"Minta pendapat hukum sebelum mengambil keputusan",detail:"Pastikan langkah koreksi sesuai prosedur",result:"Penasihat hukum menyusun opsi dan tenggat pemeriksaan.",effects:{careerReputation:1,health:-1}}
        ]
      })
    },
    {
      id:"office-public-briefing",context:"office",category:"KETERBUKAAN",format:"KONFERENSI",
      eligible:c=>c.isOfficeholder,
      build:c=>({
        title:"Warga meminta penjelasan atas kebijakan baru",
        description:`Kebijakan di ${c.region} menimbulkan pertanyaan tentang penerima manfaat dan jadwal pelaksanaan. Data dampak awal tersedia, tetapi belum mencakup semua kelompok.`,
        location:"Forum publik • "+c.region,npc:"Juru bicara dan warga",
        options:[
          {label:"Buka data yang sudah diverifikasi dan jelaskan batasnya",detail:"Sediakan kanal koreksi bila warga menemukan kesalahan",result:"Informasi lebih mudah diperiksa dan pertanyaan tersisa dicatat.",effects:{publicTrust:3,careerReputation:1}},
          {label:"Tunda pernyataan sampai data lengkap",detail:"Hindari menyampaikan angka yang belum pasti",result:"Angka tidak keliru, tetapi kekosongan informasi memicu spekulasi.",effects:{skill:1,publicTrust:-1}},
          {label:"Adakan forum dengar masukan sebelum menetapkan jadwal",detail:"Beri kelompok terdampak kesempatan menyampaikan kendala",result:"Pelaksanaan sedikit mundur dengan masukan yang lebih luas.",effects:{publicTrust:2,worldParliament:1}}
        ]
      })
    },
    {
      id:"office-interagency-meeting",context:"office",category:"KOORDINASI",format:"NEGOSIASI ANTARLEMBAGA",
      eligible:c=>c.isOfficeholder,
      build:c=>({
        title:"Program lintas lembaga belum memiliki pembagian tugas",
        description:`Dua lembaga di ${c.region} sama-sama mengira pihak lain memimpin program ${pick(["pelatihan kerja","perbaikan data bantuan","pengawasan lingkungan"])}. Anggaran tersedia, tetapi tenggat pelaksanaan dekat.`,
        location:"Rapat koordinasi • "+c.region,npc:"Pimpinan lembaga mitra",
        options:[
          {label:"Tetapkan satu penanggung jawab dan matriks tugas",detail:"Cantumkan tenggat, ukuran hasil, serta pelaporan",result:"Pembagian tugas disepakati dan kemajuan dapat dipantau.",effects:{skill:2,careerReputation:1,publicTrust:1}},
          {label:"Mulai proyek percontohan bersama",detail:"Uji pembagian kerja di satu wilayah sebelum diperluas",result:"Proyek dimulai terbatas dengan evaluasi setelah satu tahap.",effects:{publicTrust:2,cash:-300000}},
          {label:"Tunda dan minta mandat tertulis dari pimpinan",detail:"Cegah tumpang tindih kewenangan",result:"Kewenangan diperjelas, namun jadwal pelaksanaan bergeser.",effects:{careerReputation:1,health:1}}
        ]
      })
    },
    {
      id:"office-public-hearing",context:"office",category:"DENGAR PENDAPAT",format:"PELIBATAN PUBLIK",
      eligible:c=>c.isLegislator||c.isRegional,
      build:c=>({
        title:"Kelompok terdampak meminta tambahan sesi dengar pendapat",
        description:`Rancangan kebijakan tentang ${pick(["transportasi lokal","dukungan usaha kecil","ruang terbuka publik"])} di ${c.region} dibahas pekan ini. Komunitas terdampak mengaku belum menerima bahan yang mudah dipahami.`,
        location:"Ruang dengar pendapat • "+c.region,npc:"Perwakilan komunitas",
        options:[
          {label:"Tambah sesi dan bagikan ringkasan kebijakan",detail:"Pastikan kelompok yang belum hadir dapat memberi masukan",result:"Pembahasan bertambah satu tahap dan notula memuat pandangan baru.",effects:{publicTrust:3,careerReputation:1}},
          {label:"Buka kanal masukan tertulis dengan tenggat",detail:"Jaga jadwal sambil menyediakan akses bagi warga",result:"Masukan tambahan dihimpun dan dibacakan sebelum keputusan.",effects:{publicTrust:2,skill:1}},
          {label:"Lanjutkan agenda dan catat keberatan",detail:"Penuhi jadwal yang telah disepakati",result:"Agenda selesai, namun komunitas meminta alasan tertulis.",effects:{worldParliament:1,publicTrust:-2}}
        ]
      })
    },
    {
      id:"office-project-evaluation",context:"office",category:"EVALUASI PROGRAM",format:"PEMERIKSAAN",
      eligible:c=>c.isOfficeholder,
      build:c=>({
        title:"Program wilayah memasuki evaluasi tengah periode",
        description:`Tim di ${c.region} melaporkan target ${pick(["pelatihan warga","pemeriksaan kesehatan","perbaikan akses digital"])} belum tercapai merata. Pelaksana menyebut kendala geografis dan data penerima yang berubah.`,
        location:"Rapat evaluasi • "+c.region,npc:"Evaluator program",
        options:[
          {label:"Periksa sampel lapangan dan revisi jangkauan",detail:"Ukur hasil sebelum memperpanjang program",result:"Perbaikan diarahkan ke kelompok yang belum terjangkau.",effects:{skill:2,publicTrust:2},deferred:{months:3,effects:{publicTrust:2},text:"Evaluasi berikutnya mencatat cakupan penerima yang lebih merata."}},
          {label:"Perpanjang dengan target dan pelaporan baru",detail:"Beri pelaksana waktu tambahan dengan pengawasan",result:"Program berlanjut dan wajib menyampaikan data per wilayah.",effects:{careerReputation:1,cash:-300000}},
          {label:"Hentikan perluasan sampai data diperbaiki",detail:"Cegah anggaran tambahan pada capaian yang belum jelas",result:"Perluasan tertunda dan tim memperbarui daftar penerima.",effects:{auditRisk:-1,publicTrust:-1}}
        ]
      })
    },
    {
      id:"mentor-opportunity",category:"PELUANG",format:"KESEMPATAN",
      eligible:c=>c.life.age>=20&&c.life.career.reputation>=35,
      build:c=>({
        title:"Mentor menawarkan proyek pengembangan",
        description:`Seorang mentor dari jejaring ${c.region} mengundangmu mengerjakan proyek ${pick(["pelatihan layanan publik","analisis pasar lokal","program pendidikan warga"])}. Ada honor kecil, tetapi hasilnya akan dievaluasi terbuka.`,
        location:"Jejaring karier • "+c.region,npc:"Mentor profesional",
        options:[
          {label:"Terima dengan target dan ruang lingkup tertulis",detail:"Pastikan waktu dan tanggung jawab dapat diukur",result:"Proyek dimulai dengan kesepakatan yang jelas.",effects:{cash:350000,skill:2,friendBond:1},chain:{type:"mentor-review",months:2,source:"Proyek pengembangan dari mentor"}},
          {label:"Tawar honor lebih kecil dengan jam fleksibel",detail:"Sesuaikan proyek dengan komitmen lain",result:"Mentor menerima pekerjaan yang lebih terbatas dan fleksibel.",effects:{cash:200000,health:1,skill:1}},
          {label:"Tolak dan rekomendasikan rekan",detail:"Jaga komitmen saat ini dan bantu jejaring",result:"Mentor menghargai kejujuran; rekan mendapat kesempatan.",effects:{friendBond:3,careerReputation:1}}
        ]
      })
    },
    {
      id:"market-shock",category:"EKONOMI",format:"BERITA",
      eligible:c=>c.state.inflation>=4||c.state.economy<4.2||Math.random()<.4,
      build:c=>({
        title:pick(["Harga bahan pokok berfluktuasi di pasar","Pesanan usaha lokal melambat","Kabar ekspor mengubah harga komoditas"]),
        description:`Pedagang ${c.region} melaporkan perubahan harga ${pick(["beras dan cabai","bahan bangunan","hasil kebun"])}. Inflasi simulasi ${c.state.inflation.toFixed(1)}% memengaruhi rencana belanja dan usaha.`,
        location:"Pasar • "+c.region,npc:"Pedagang lokal",
        options:[
          {label:"Bandingkan harga dan sesuaikan belanja",detail:"Pilih pengganti tanpa mengurangi kebutuhan utama",result:"Pengeluaran lebih terkendali dan keputusan belanja tercatat.",effects:{cash:250000,health:1}},
          {label:"Dukung pemasok lokal dengan pesanan kecil",detail:"Bantu usaha tetap berjalan tanpa menumpuk stok",result:"Pemasok mendapat kepastian permintaan dan hubungan lokal menguat.",effects:{cash:-400000,friendBond:2,worldEconomy:.05}},
          {label:"Tunggu informasi pasar berikutnya",detail:"Hindari keputusan saat harga belum stabil",result:"Dana tetap tersedia, tetapi biaya tidak pasti belum terselesaikan.",effects:{health:-1}}
        ]
      })
    },
    {
      id:"public-information",category:"HUKUM & INFORMASI",format:"KONFLIK KEPENTINGAN",
      eligible:c=>c.isOfficeholder||c.life.career.salary>0,
      build:c=>({
        title:"Informasi keliru menyebar di grup warga",
        description:`Sebuah unggahan tentang ${pick(subjects)} menyebut keputusan yang belum diumumkan. Rekanmu ${c.npc} meminta kamu meneruskan klarifikasi, tetapi dokumen sumber belum tersedia.`,
        location:"Komunikasi publik • "+c.region,npc:c.npc,
        options:[
          {label:"Periksa sumber dan minta koreksi terbuka",detail:"Jangan membagikan klaim yang belum terverifikasi",result:"Penyebaran melambat dan pihak terkait diminta mengoreksi unggahan.",effects:{careerReputation:2,publicTrust:1}},
          {label:"Terbitkan penjelasan dengan informasi yang pasti",detail:"Batasi jawaban pada hal yang telah dikonfirmasi",result:"Publik mendapat konteks awal tanpa klaim berlebihan.",effects:{careerReputation:1,publicTrust:2}},
          {label:"Teruskan unggahan agar cepat ditanggapi",detail:"Gunakan jangkauan relasi untuk menarik perhatian",result:"Unggahan menjangkau lebih banyak orang dan perlu klarifikasi tambahan.",effects:{careerReputation:-2,publicTrust:-2,auditRisk:2}}
        ]
      })
    },
    {
      id:"partner-time",category:"HUBUNGAN",format:"PERCAKAPAN",
      eligible:c=>!!c.partner,
      build:c=>({
        title:c.life.family.marriedAt?"Pasangan mengajak membicarakan rencana keluarga":"Pasangan ingin menyamakan harapan",
        description:`${c.partner.name} merasa jadwal dan tanggung jawab di ${c.region} mulai berubah. Ia mengajak membicarakan pembagian waktu, dukungan keluarga, dan rencana karier.`,
        location:"Percakapan pasangan • "+c.region,npc:c.partner.name,
        options:[
          {label:"Susun jadwal dan tujuan bersama",detail:"Tentukan komitmen yang realistis untuk keduanya",result:"Pasangan merasa didengar dan rencana bulan berikutnya lebih jelas.",effects:{partnerBond:5,careerReputation:1}},
          {label:"Dahulukan urusan yang paling mendesak",detail:"Tunda pembicaraan dengan tanggal tindak lanjut",result:"Masalah utama tertangani, tetapi pasangan menunggu waktu yang dijanjikan.",effects:{partnerBond:1,skill:1}},
          {label:"Jelaskan batas kemampuan dengan terbuka",detail:"Kurangi ekspektasi yang tidak dapat dipenuhi",result:"Percakapan terasa berat, tetapi kesepakatan menjadi lebih jujur.",effects:{partnerBond:2,health:1}}
        ]
      })
    },
    {
      id:"child-needs",category:"KELUARGA",format:"PERMINTAAN",
      eligible:c=>c.life.family.children.some(child=>child.alive),
      build:c=>{
        const child=pick(c.life.family.children.filter(item=>item.alive));
        return {
          title:`${child.name} meminta waktu untuk bercerita`,
          description:`${child.age<18?"Di sekolah, ":"Dalam pekerjaannya, "}${child.name} menghadapi ${pick(["perbedaan pendapat dengan teman","tawaran kegiatan baru","kekhawatiran tentang masa depan"])}. Ia ingin didengar sebelum kamu memberi saran.`,
          location:"Rumah • "+c.region,npc:child.name,
          options:[
            {label:"Dengarkan dulu dan tanyakan kebutuhannya",detail:"Berikan dukungan sebelum menawarkan solusi",result:"Anak merasa dipercaya dan terbuka tentang langkah berikutnya.",effects:{childBond:5,familyReputation:1}},
            {label:"Bantu menyusun rencana tindakan",detail:"Timbang pilihan dan konsekuensi bersama",result:"Anak memiliki rencana, dengan ruang untuk mengambil keputusan sendiri.",effects:{childBond:3,skill:1}},
            {label:"Tetapkan batas dan jadwal pembahasan",detail:"Akui keterbatasan waktu tetapi jangan mengabaikan masalah",result:"Pembicaraan tertunda; anak tahu kapan kamu akan kembali.",effects:{childBond:1,health:1}}
          ]
        };
      }
    },
    {
      id:"npc-world-pulse",category:"JEJARING",format:"KABAR",
      eligible:c=>c.life.eventSystem.npcPulse.length>0,
      build:c=>{
        const pulse=pick(c.life.eventSystem.npcPulse);
        return {
          title:"Kabar dari jejaringmu mengubah rencana",
          description:`Tanpa campur tanganmu, ${pulse.text}. Kabar ini membuka kemungkinan pertemuan, rekomendasi, atau bantuan timbal balik di ${c.region}.`,
          location:"Jejaring sosial • "+c.region,npc:c.npc,
          options:[
            {label:"Tawarkan bantuan yang sesuai kemampuan",detail:"Jaga hubungan tanpa menjanjikan hasil tertentu",result:"Relasi merasa didukung dan mengingat kontribusimu.",effects:{friendBond:4,careerReputation:1}},
            {label:"Minta saran dan belajar dari perubahannya",detail:"Ubah kabar rekan menjadi wawasan baru",result:"Kamu memahami perubahan lingkungan kerja dan mendapat masukan praktis.",effects:{skill:2,friendBond:2}},
            {label:"Berikan ruang dan tetap jaga komunikasi",detail:"Tidak semua perubahan membutuhkan campur tangan",result:"Teman menyelesaikan urusannya sendiri; hubungan tetap terjaga.",effects:{friendBond:1,health:1}}
          ]
        };
      }
    }
  ];

  function createEvent(template,c,sequence) {
    const story=template.build(c);
    const month=currentStamp(c.state);
    return {
      id:`${month}-g${c.life.generation}-${sequence}-${template.id}-${Math.floor(Math.random()*100000)}`,
      templateId:template.id,category:template.category,format:template.format,
      title:story.title,description:story.description,location:story.location,npc:story.npc,
      options:story.options,month,createdAt:Date.now()
    };
  }

  function createChainEvent(life,state) {
    const chain=life.eventSystem.chain;
    if(!chain||chain.dueMonth>monthOrdinal(state)) return null;
    if(chain.type==="document-review") {
      if(chain.stage==="hearing") return {
        id:`${currentStamp(state)}-g${life.generation}-chain-hearing`,templateId:"chain-document-hearing",
        category:"PEMERIKSAAN",format:"TINDAK LANJUT",title:"Pemeriksa meminta keterangan atas temuan berkas",
        description:`Pemeriksaan atas "${chain.source}" menemukan bukti ketidaksesuaian. Kamu diminta memberi keterangan dan menunjukkan catatan yang tersedia.`,
        location:"Pemeriksaan administrasi • "+(life.profile.placement||life.profile.region),npc:"Tim pemeriksa",
        options:[
          {label:"Serahkan dokumen dan jelaskan prosesnya",detail:"Bantu pemeriksaan menilai bukti secara utuh",result:"Keterangan tercatat dan ruang koreksi administratif dibuka.",effects:{careerReputation:1,auditRisk:-5},chainAction:"close"},
          {label:"Ajukan keberatan dengan bukti pembanding",detail:"Minta pemeriksa menguji kembali dasar temuannya",result:"Pemeriksa meninjau ulang perbedaan data sebelum menutup laporan.",effects:{careerReputation:2,auditRisk:-3},chainAction:"close"},
          {label:"Tidak memberi keterangan",detail:"Tunda proses meski temuan tetap tercatat",result:"Pemeriksaan diteruskan dengan catatan yang sudah tersedia.",effects:{careerReputation:-4,auditRisk:8},chainAction:"close"}
        ],month:currentStamp(state),createdAt:Date.now()
      };
      return {
        id:`${currentStamp(state)}-g${life.generation}-chain-review`,templateId:"chain-document-review",
        category:"AUDIT",format:"PEMERIKSAAN",title:"Pemeriksaan lanjutan atas persetujuan berkas",
        description:`Satuan pengawasan menelusuri "${chain.source}". ${chain.evidence?"Ditemukan perbedaan antara lampiran dan ringkasan; bukti awal perlu dijelaskan.":"Lampiran yang tertunda sudah dilengkapi; pemeriksaan memastikan tidak ada kerugian."}`,
        location:"Kantor • "+(life.profile.placement||life.profile.region),npc:"Petugas pengawasan",
        options:chain.evidence?[
          {label:"Buka catatan dan koreksi bagian yang keliru",detail:"Bantu pemeriksaan menilai bukti yang ada",result:"Catatan diperbaiki dan temuan diteruskan untuk klarifikasi.",effects:{careerReputation:-1,auditRisk:5},chainAction:"hearing"},
          {label:"Minta waktu mengumpulkan bukti pembanding",detail:"Tunda jawaban singkat demi keterangan lengkap",result:"Pemeriksa memberi tenggat dan menjadwalkan permintaan keterangan.",effects:{careerReputation:1},chainAction:"hearing"},
          {label:"Abaikan permintaan pemeriksaan",detail:"Biarkan pemeriksa memakai dokumen yang tersedia",result:"Temuan dicatat tanpa penjelasan tambahan dan pemeriksaan berlanjut.",effects:{careerReputation:-3,auditRisk:10},chainAction:"hearing"}
        ]:[
          {label:"Lengkapi arsip dan tutup pemeriksaan",detail:"Pastikan dokumentasi berikutnya lebih rapi",result:"Pemeriksaan tidak menemukan bukti kerugian; prosedur diperbaiki.",effects:{careerReputation:1,auditRisk:-3},chainAction:"close"},
          {label:"Minta umpan balik prosedur",detail:"Gunakan pemeriksaan untuk memperbaiki proses",result:"Pemeriksa memberi rekomendasi administratif tanpa temuan pelanggaran.",effects:{skill:1,careerReputation:2,auditRisk:-2},chainAction:"close"}
        ],month:currentStamp(state),createdAt:Date.now()
      };
    }
    if(chain.type==="mentor-review") return {
      id:`${currentStamp(state)}-g${life.generation}-chain-mentor`,templateId:"chain-mentor-review",
      category:"KARIER",format:"EVALUASI",title:"Mentor meminta hasil proyek pengembangan",
      description:`Dua bulan setelah menerima "${chain.source}", mentor meninjau hasil dan menanyakan apa yang berhasil serta apa yang perlu diperbaiki.`,
      location:"Evaluasi karier • "+(life.profile.placement||life.profile.region),npc:"Mentor profesional",
      options:[
        {label:"Paparkan hasil dan keterbatasannya",detail:"Gunakan data dan akui bagian yang belum selesai",result:"Mentor mempercayai evaluasimu dan memberi rekomendasi lanjutan.",effects:{careerReputation:4,skill:2,cash:800000},chainAction:"close"},
        {label:"Minta umpan balik untuk putaran berikutnya",detail:"Utamakan pembelajaran daripada klaim keberhasilan",result:"Kamu mendapat saran konkret dan peluang mengulang proyek.",effects:{skill:3,careerReputation:2},chainAction:"close"},
        {label:"Alihkan tanggung jawab kepada tim",detail:"Hindari evaluasi tanpa data kontribusi",result:"Mentor meminta bukti tambahan dan kepercayaan berkurang.",effects:{careerReputation:-3,skill:-1},chainAction:"close"}
      ],month:currentStamp(state),createdAt:Date.now()
    };
    return null;
  }

  function buildMonthlyQueue(life,state) {
    const c=ctx(life,state),now=c.ordinal,history=life.eventSystem.history;
    const recentTemplates=new Set(history.filter(item=>Number.isFinite(item.monthIndex)&&now-item.monthIndex<4).map(item=>item.templateId));
    const recentCategories=new Set(history.filter(item=>Number.isFinite(item.monthIndex)&&now-item.monthIndex<2).map(item=>item.category));
    const queue=[];
    let sequence=1;
    const chainEvent=createChainEvent(life,state);
    if(chainEvent) {queue.push(chainEvent);sequence++;}
    const desired=2+((life.health<55||life.cash<1000000||life.office.active||life.business||life.family.pregnancy)&&Math.random()<.4?1:0);
    const available=scenarios.filter(template=>template.eligible(c));
    const usedIds=new Set(queue.map(event=>event.templateId));
    const usedCategories=new Set(queue.map(event=>event.category));
    const requiredContext=c.isStudent?"student":c.isOfficeholder?"office":c.isEmployed?"career":"";
    if(requiredContext) {
      const required=available.filter(template=>template.context===requiredContext&&!recentTemplates.has(template.id));
      const eligibleRequired=required.filter(template=>!usedIds.has(template.id)&&!usedCategories.has(template.category));
      const chosen=pick(eligibleRequired.length?eligibleRequired:required);
      if(chosen&&queue.length<desired) {
        queue.push(createEvent(chosen,c,sequence++));
        usedIds.add(chosen.id);
        usedCategories.add(chosen.category);
      }
    }
    function choose(avoidRecent) {
      const alreadyHasContext=requiredContext&&queue.some(event=>available.some(template=>template.id===event.templateId&&template.context===requiredContext));
      const candidates=available.filter(template=>
        !usedIds.has(template.id)&&
        !(alreadyHasContext&&template.context===requiredContext)&&
        (!avoidRecent||!recentTemplates.has(template.id))&&
        (!avoidRecent||!recentCategories.has(template.category))&&
        !usedCategories.has(template.category)
      );
      if(!candidates.length) return null;
      const roleWeighted=candidates.map(template=>({
        template,weight:(template.category==="KELUARGA"&&life.family.partnerId?1.5:1)+(template.category==="PELUANG"&&life.career.reputation>65 ? .5 : 0)
      }));
      const total=roleWeighted.reduce((sum,item)=>sum+item.weight,0);
      let roll=Math.random()*total;
      return roleWeighted.find(item=>(roll-=item.weight)<=0).template;
    }
    while(queue.length<desired) {
      const template=choose(true)||choose(false);
      if(!template) break;
      const event=createEvent(template,c,sequence++);
      queue.push(event);
      usedIds.add(template.id);
      usedCategories.add(template.category);
    }
    while(queue.length<2) {
      const fallback=scenarios.filter(template=>!usedIds.has(template.id)&&!usedCategories.has(template.category));
      if(!fallback.length) break;
      const event=createEvent(pick(fallback),c,sequence++);
      queue.push(event);usedIds.add(event.templateId);usedCategories.add(event.category);
    }
    return queue;
  }

  function ensureMonthlyQueue() {
    const life=game.state.life,state=game.state;
    if(!life||!life.profile||life.pendingSuccession||life.gameOver) return false;
    if(!life.eventSystem||typeof life.eventSystem!=="object") {
      life.eventSystem={monthKey:"",queue:[],history:[],deferred:[],chain:null,npcPulse:[]};
    }
    const key=currentStamp(state);
    if(life.eventSystem.monthKey===key) return false;
    life.eventSystem.monthKey=key;
    life.eventSystem.queue=buildMonthlyQueue(life,state);
    if(life.eventSystem.queue.length<2) {
      game.toast("Generator peristiwa kekurangan skenario yang sesuai; periksa bank skenario.");
      return false;
    }
    const saved=game.save();
    if(!saved) game.toast("Peristiwa baru dibuat, tetapi simpanan gagal diperbarui.");
    return true;
  }

  function renderEventBoard(life) {
    const system=life.eventSystem,event=system.queue[0];
    if(!event) return `<section class="home-event-board home-event-clear"><div><span class="eyebrow">PERISTIWA BULAN INI</span><h3>Semua keputusan selesai</h3></div><p>Dunia dan jejaringmu terus bergerak. Lanjutkan bulan untuk membuka perkembangan baru.</p></section>`;
    const position=system.history.filter(item=>item.month===currentStamp(game.state)).length+1;
    const format=String(event.format||"").toUpperCase();
    const presentation=/DIALOG|PERCAKAPAN/.test(format)?"dialog":/BERITA|KRISIS|MENDADAK/.test(format)?"bulletin":/RAPAT|NEGOSIASI|MEDIASI|EVALUASI|PEMERIKSAAN/.test(format)?"meeting":/TAWARAN|KESEMPATAN|REKOMENDASI/.test(format)?"offer":"standard";
    const narrative=presentation==="dialog"
      ? `<div class="event-narrative event-narrative-dialog"><strong>${escapeHtml(event.npc)}</strong><p>${escapeHtml(event.description)}</p></div>`
      : presentation==="bulletin"
      ? `<div class="event-narrative event-narrative-bulletin"><span>PEMBARUAN SITUASI</span><p>${escapeHtml(event.description)}</p></div>`
      : presentation==="meeting"
      ? `<div class="event-narrative event-narrative-meeting"><span>AGENDA • ${escapeHtml(event.location)}</span><p>${escapeHtml(event.description)}</p></div>`
      : presentation==="offer"
      ? `<div class="event-narrative event-narrative-offer"><span>PELUANG UNTUK DIPERTIMBANGKAN</span><p>${escapeHtml(event.description)}</p></div>`
      : `<p class="home-event-description">${escapeHtml(event.description)}</p>`;
    return `<section class="home-event-board" aria-label="Peristiwa yang menunggu keputusan">
      <header class="home-event-heading"><div><span class="eyebrow">PERISTIWA ${position} • ${system.queue.length} MENUNGGU</span><h3>${escapeHtml(event.title)}</h3></div><span class="event-format">${escapeHtml(event.format)}</span></header>
      ${narrative}
      <div class="home-event-context"><span>${escapeHtml(event.location)}</span><span>Melibatkan: ${escapeHtml(event.npc)}</span></div>
      <div class="home-event-options">${event.options.map((option,index)=>`<button type="button" class="home-event-option" data-world-choice="${escapeHtml(event.id)}" data-world-option="${index}"><strong>${escapeHtml(option.label)}</strong><small>${escapeHtml(option.detail)}</small></button>`).join("")}</div>
    </section>`;
  }

  function applyEffects(life,state,effects) {
    if(!effects) return;
    if(Number.isFinite(effects.cash)) {
      life.cash+=effects.cash;
      if(life.cash<0) {life.debt+=Math.abs(life.cash);life.cash=0;}
    }
    if(Number.isFinite(effects.debt)) life.debt=Math.max(0,life.debt+effects.debt);
    if(Number.isFinite(effects.health)) life.health=clamp(life.health+effects.health);
    if(Number.isFinite(effects.skill)) life.career.skill=clamp(life.career.skill+effects.skill);
    if(Number.isFinite(effects.careerReputation)) life.career.reputation=clamp(life.career.reputation+effects.careerReputation);
    if(Number.isFinite(effects.educationIndex)) life.educationIndex=clamp(life.educationIndex+effects.educationIndex);
    if(Number.isFinite(effects.auditRisk)) life.auditRisk=clamp(life.auditRisk+effects.auditRisk);
    if(Number.isFinite(effects.familyReputation)) life.family.reputation=clamp(life.family.reputation+effects.familyReputation);
    if(Number.isFinite(effects.educationGpa)&&life.education.enrolled) life.education.gpa=Math.max(0,Math.min(4,life.education.gpa+effects.educationGpa));
    const bestFriend=latestFriend(life),spouse=partner(life);
    if(Number.isFinite(effects.friendBond)&&bestFriend) bestFriend.bond=clamp(bestFriend.bond+effects.friendBond);
    if(Number.isFinite(effects.partnerBond)&&spouse) spouse.bond=clamp(spouse.bond+effects.partnerBond);
    if(Number.isFinite(effects.parentBond)&&life.profile.parentsAlive!==false) life.profile.parentRelationship=clamp(life.profile.parentRelationship+effects.parentBond);
    if(Number.isFinite(effects.childBond)) {
      const child=life.family.children.find(item=>item.alive);
      if(child) child.relationship=clamp(child.relationship+effects.childBond);
    }
    if(Number.isFinite(effects.regionBond)) life.family.reputation=clamp(life.family.reputation+effects.regionBond);
    if(Number.isFinite(effects.businessReputation)&&life.business) life.business.reputation=clamp((life.business.reputation||50)+effects.businessReputation);
    const worldMap={publicTrust:"public",worldParliament:"parliament"};
    Object.entries(worldMap).forEach(([effect,key])=>{if(Number.isFinite(effects[effect]))state[key]=clamp(state[key]+effects[effect]);});
    if(Number.isFinite(effects.worldEconomy)) state.economy=Math.max(0,Math.min(15,state.economy+effects.worldEconomy));
    if(effects.society&&typeof effects.society==="object") Object.entries(effects.society).forEach(([key,value])=>{if(socialDomains.includes(key)&&Number.isFinite(value))state.society[key]=clamp(state.society[key]+value);});
  }

  function applyDeferred(life,state) {
    const now=monthOrdinal(state),remaining=[];
    life.eventSystem.deferred.forEach(item=>{
      if(item.dueMonth>now) {remaining.push(item);return;}
      applyEffects(life,state,item.effects);
      if(item.text) {
        const record={tag:"KONSEKUENSI",title:"Dampak lanjutan dari keputusanmu",text:item.text,date:currentStamp(state)};
        life.chronicle.push(record);
        game.addNews(record.tag,record.title,record.text);
      }
    });
    life.eventSystem.deferred=remaining;
  }

  function resolveChain(life,event,option,state) {
    const system=life.eventSystem,now=monthOrdinal(state);
    if(option.chain) {
      system.chain={type:option.chain.type,stage:"review",source:option.chain.source||event.title,dueMonth:now+option.chain.months,evidence:Math.random()<.4+Math.min(.3,life.auditRisk/200)};
      return;
    }
    if(!option.chainAction) return;
    if(option.chainAction==="hearing"&&system.chain&&system.chain.type==="document-review") {
      system.chain.stage="hearing";
      system.chain.dueMonth=now+1;
    } else system.chain=null;
  }

  function resolveWorldEvent(eventId,index) {
    const life=game.state.life,state=game.state;
    if(!life||!life.eventSystem||!life.eventSystem.queue.length) return;
    const event=life.eventSystem.queue[0];
    if(event.id!==eventId) {game.toast("Peristiwa sudah berubah. Tinjau kembali halaman Beranda.");return;}
    const option=event.options[Number(index)];
    if(!option) {game.toast("Pilihan peristiwa tidak tersedia.");return;}
    applyEffects(life,state,option.effects);
    resolveChain(life,event,option,state);
    if(option.deferred&&Number.isFinite(option.deferred.months)) life.eventSystem.deferred.push({
      dueMonth:monthOrdinal(state)+Math.max(1,option.deferred.months),effects:option.deferred.effects,text:option.deferred.text,source:event.id
    });
    const historyRecord={
      id:event.id,templateId:event.templateId,category:event.category,month:currentStamp(state),
      monthIndex:monthOrdinal(state),generation:life.generation,title:event.title,choice:option.label,result:option.result
    };
    life.eventSystem.history.push(historyRecord);
    life.eventSystem.history=life.eventSystem.history.slice(-60);
    life.eventSystem.queue.shift();
    life.chronicle.push({tag:event.category,title:event.title,text:`${option.result} Keputusan: ${option.label}.`,date:currentStamp(state)});
    life.chronicle=life.chronicle.slice(-100);
    game.addNews(event.category,event.title,option.result);
    const saved=game.save();
    game.render();
    game.toast(saved?option.result:"Keputusan berlaku, tetapi gagal disimpan.");
  }

  function render() {
    ensureMonthlyQueue();
    const life=game.state.life;
    if(!life||!life.profile||life.pendingSuccession||life.gameOver) return;
    const dashboard=document.querySelector("#homeDashboard .home-dashboard");
    const status=dashboard&&dashboard.querySelector(".home-status-panel");
    if(status) status.insertAdjacentHTML("afterend",renderEventBoard(life));
    document.querySelectorAll('.nav-item[data-view="home"]').forEach(homeNav=>{
      const old=homeNav.querySelector(".event-nav-count");
      if(old) old.remove();
      if(life.eventSystem.queue.length) {
        const badge=document.createElement("span");
        badge.className="event-nav-count";
        badge.textContent=String(life.eventSystem.queue.length);
        badge.setAttribute("aria-label",`${life.eventSystem.queue.length} peristiwa menunggu keputusan`);
        homeNav.appendChild(badge);
      }
    });
  }

  app.addEventListener("click",event=>{
    const choice=event.target.closest("[data-world-choice]");
    if(choice) {
      resolveWorldEvent(choice.dataset.worldChoice,choice.dataset.worldOption);
      return;
    }
  });
  window.addEventListener("president:render",render);
  window.addEventListener("president:monthadvanced",event=>{
    const life=game.state.life,state=event.detail.state;
    if(!life||!life.profile||life.pendingSuccession||life.gameOver) return;
    applyDeferred(life,state);
    life.eventSystem.monthKey="";
  });
  window.presidentDynamicEvents={render,scenarios,resolve:resolveWorldEvent};
  render();
})();
