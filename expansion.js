(function () {
  const game = window.presidentGame;
  const root = document.getElementById("lifeExpansion");
  const rootHome = document.getElementById("homeDashboard");
  const familyRoot = document.getElementById("familyExpansion");
  const financeRoot = document.getElementById("financeExpansion");
  const phoneRoot = document.getElementById("phoneExpansion");
  const propertyRoot = document.getElementById("propertyExpansion");
  const calendarRoot = document.getElementById("calendarExpansion");
  const newsRoot = document.getElementById("newsExpansion");
  const mapRoot = document.getElementById("mapExpansion");
  const activitiesRoot = document.getElementById("activitiesExpansion");
  const settingsRoot = document.getElementById("settingsExpansion");
  const identityScreen = document.getElementById("identityScreen");
  const identityRoot = document.getElementById("identityForm");
  const successionScreen = document.getElementById("successionScreen");
  const successionContent = document.getElementById("successionContent");
  const appShell = document.getElementById("appShell");
  if (!game || !root || !rootHome || !familyRoot || !financeRoot || !phoneRoot || !propertyRoot || !calendarRoot || !newsRoot || !mapRoot || !activitiesRoot || !settingsRoot || !identityScreen || !identityRoot || !successionScreen || !successionContent || !appShell) throw new Error("Modul perjalanan tidak menemukan aplikasi utama.");

  const monthNames = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
  const degrees = [
    {id:"d3",name:"D3",months:36,rank:1,tuition:8,majors:["Akuntansi","Keperawatan","Teknik Informatika","Administrasi Bisnis"]},
    {id:"d4",name:"D4",months:48,rank:2,tuition:12,majors:["Manajemen Pemerintahan","Teknik Sipil","Akuntansi Sektor Publik","Teknologi Informasi"]},
    {id:"s1",name:"S1",months:48,rank:2,tuition:14,majors:["Hukum","Ilmu Politik","Ekonomi Pembangunan","Kesehatan Masyarakat","Teknik Lingkungan","Pendidikan"]},
    {id:"s2",name:"S2",months:24,rank:3,tuition:20,majors:["Kebijakan Publik","Administrasi Negara","Manajemen","Hukum Tata Negara"]},
    {id:"s3",name:"S3",months:36,rank:4,tuition:28,majors:["Ilmu Pemerintahan","Ekonomi","Pendidikan","Ilmu Kesehatan"]}
  ];
  const universities = [
    {id:"negeri",name:"Universitas Gadjah Mada",type:"Negeri",art:"campus"},
    {id:"teknologi",name:"Institut Teknologi Bandung",type:"Negeri",art:"campus-alt"},
    {id:"swasta",name:"Universitas Muhammadiyah Yogyakarta",type:"Swasta",art:"campus-private"}
  ];
  const careerTracks = [
    {id:"education",name:"Kuliah",detail:"Pendidikan tinggi, beasiswa, prestasi dan organisasi mahasiswa.",art:"campus"},
    {id:"politics",name:"Politik",detail:"Organisasi, partai, legislatif dan pemerintahan.",art:"dpr"},
    {id:"asn",name:"ASN",detail:"Persiapan CPNS, karier, kinerja dan promosi jabatan.",art:"office"},
    {id:"military",name:"TNI",detail:"Penerimaan, pendidikan, pangkat, penugasan dan masa dinas.",art:"military"},
    {id:"professional",name:"Profesional / bisnis",detail:"Pekerjaan, usaha, investasi dan pengembangan aset.",art:"business"}
  ];
  const positions = [
    {id:"party_organizer",track:"politics",title:"Pengurus partai daerah",minAge:21,months:12,threshold:52,careerMonths:24,salary:5,art:"party"},
    {id:"dprd_city",track:"politics",title:"Anggota DPRD kabupaten/kota",minAge:21,months:24,threshold:61,office:"legislative",term:60,baseSalary:8,allowance:9,art:"dpr",elected:true},
    {id:"dprd_province",track:"politics",title:"Anggota DPRD provinsi",minAge:21,months:36,threshold:63,office:"legislative",term:60,baseSalary:10,allowance:12,art:"dpr",elected:true,requiresElected:true},
    {id:"dpr_ri",track:"politics",title:"Anggota DPR RI",minAge:21,months:36,threshold:66,office:"legislative",term:60,baseSalary:12,allowance:18,art:"dpr",elected:true},
    {id:"commission_member",track:"politics",title:"Anggota komisi DPR",minAge:21,months:0,threshold:55,appointment:true,baseSalary:13,allowance:19,art:"dpr",requiresOffice:"dpr_ri"},
    {id:"commission_deputy",track:"politics",title:"Wakil ketua komisi",minAge:21,months:12,threshold:62,appointment:true,baseSalary:15,allowance:22,art:"dpr",requiresOffice:"dpr_ri"},
    {id:"commission_chair",track:"politics",title:"Ketua komisi",minAge:21,months:24,threshold:68,appointment:true,baseSalary:17,allowance:25,art:"dpr",requiresOffice:"dpr_ri"},
    {id:"faction_leader",track:"politics",title:"Pimpinan fraksi",minAge:25,months:24,threshold:68,appointment:true,baseSalary:18,allowance:26,art:"dpr",requiresOffice:"dpr_ri"},
    {id:"deputy_speaker",track:"politics",title:"Wakil Ketua DPR",minAge:30,months:60,threshold:75,appointment:true,baseSalary:22,allowance:31,art:"dpr",requiresOffice:"dpr_ri"},
    {id:"speaker",track:"politics",title:"Ketua DPR",minAge:30,months:72,threshold:80,appointment:true,baseSalary:25,allowance:35,art:"dpr",requiresOffice:"dpr_ri"},
    {id:"regent_mayor",track:"politics",title:"Bupati / Wali Kota",minAge:25,months:36,threshold:66,office:"regional",term:60,maxTerms:2,baseSalary:16,allowance:22,art:"office",elected:true},
    {id:"vice_regent_mayor",track:"politics",title:"Wakil Bupati / Wakil Wali Kota",minAge:25,months:36,threshold:63,office:"regional",term:60,maxTerms:2,baseSalary:14,allowance:18,art:"office",elected:true},
    {id:"governor",track:"politics",title:"Gubernur",minAge:30,months:60,threshold:72,office:"regional",term:60,maxTerms:2,baseSalary:20,allowance:28,art:"office",elected:true,requiresElected:true},
    {id:"vice_governor",track:"politics",title:"Wakil Gubernur",minAge:30,months:48,threshold:68,office:"regional",term:60,maxTerms:2,baseSalary:18,allowance:24,art:"office",elected:true},
    {id:"minister",track:"politics",title:"Menteri",minAge:25,months:48,threshold:69,office:"executive",appointment:true,baseSalary:28,allowance:35,art:"office"},
    {id:"vice_president",track:"politics",title:"Wakil Presiden",minAge:40,months:96,threshold:78,office:"national",term:60,baseSalary:40,allowance:50,art:"government",elected:true},
    {id:"president",track:"politics",title:"Presiden",minAge:40,months:120,threshold:82,office:"national",term:60,maxTerms:2,baseSalary:50,allowance:65,art:"government",elected:true},
    {id:"asn_cpns",track:"asn",title:"Lulus seleksi CPNS",minAge:18,months:0,threshold:55,careerMonths:12,salary:6,art:"office"},
    {id:"asn_entry",track:"asn",title:"Jabatan pelaksana • Golongan simulasi II/b",minAge:18,months:12,threshold:57,careerMonths:36,salary:7,art:"office",requiresPosition:"asn_cpns"},
    {id:"asn_functional",track:"asn",title:"Jabatan fungsional • Golongan III/a",minAge:21,months:24,threshold:58,careerMonths:36,salary:9,art:"office",requiresDegree:1,requiresPosition:"asn_entry"},
    {id:"asn_supervisor",track:"asn",title:"Jabatan pengawas • Golongan III/b",minAge:25,months:48,threshold:62,careerMonths:48,salary:12,art:"office",requiresPosition:"asn_functional"},
    {id:"asn_administrator",track:"asn",title:"Jabatan administrator • Golongan IV/a",minAge:28,months:72,threshold:66,careerMonths:60,salary:16,art:"office",requiresDegree:2,requiresPosition:"asn_supervisor"},
    {id:"asn_pratama",track:"asn",title:"Pimpinan tinggi pratama • Kepala dinas",minAge:35,months:120,threshold:70,careerMonths:60,salary:22,art:"office",requiresDegree:2,requiresPosition:"asn_administrator"},
    {id:"asn_madya",track:"asn",title:"Pimpinan tinggi madya",minAge:40,months:180,threshold:75,careerMonths:60,salary:30,art:"office",requiresDegree:2,requiresPosition:"asn_pratama"},
    {id:"asn_utama",track:"asn",title:"Pimpinan tinggi utama",minAge:45,months:240,threshold:80,careerMonths:60,salary:38,art:"government",requiresDegree:2,requiresPosition:"asn_madya"},
    {id:"tni_tamtama",track:"military",title:"Prajurit Tamtama",minAge:18,maxAge:22,months:0,threshold:55,careerMonths:36,salary:5,art:"military",activeDuty:true},
    {id:"tni_bintara",track:"military",title:"Prajurit Bintara",minAge:18,maxAge:24,months:0,threshold:58,careerMonths:36,salary:7,art:"military",activeDuty:true},
    {id:"tni_academy_army",track:"military",title:"Taruna Akademi Militer (Akmil)",minAge:18,maxAge:22,months:0,threshold:62,careerMonths:48,salary:4,art:"academy",activeDuty:true,branch:"TNI AD"},
    {id:"tni_academy_navy",track:"military",title:"Taruna Akademi Angkatan Laut (AAL)",minAge:18,maxAge:22,months:0,threshold:62,careerMonths:48,salary:4,art:"academy",activeDuty:true,branch:"TNI AL"},
    {id:"tni_academy_air",track:"military",title:"Taruna Akademi Angkatan Udara (AAU)",minAge:18,maxAge:22,months:0,threshold:62,careerMonths:48,salary:4,art:"academy",activeDuty:true,branch:"TNI AU"},
    {id:"tni_officer",track:"military",title:"Perwira pertama",minAge:21,months:36,threshold:62,careerMonths:60,salary:10,art:"military",activeDuty:true,requiresAnyPositions:["tni_academy_army","tni_academy_navy","tni_academy_air","tni_bintara"]},
    {id:"tni_middle",track:"military",title:"Perwira menengah",minAge:30,months:120,threshold:68,careerMonths:60,salary:16,art:"military",activeDuty:true,requiresPosition:"tni_officer"},
    {id:"tni_general",track:"military",title:"Perwira tinggi",minAge:40,months:180,threshold:74,careerMonths:60,salary:25,art:"military",activeDuty:true,requiresPosition:"tni_middle"},
    {id:"tni_chief",track:"military",title:"Kepala staf angkatan",minAge:45,months:240,threshold:80,careerMonths:36,salary:32,art:"military",activeDuty:true,requiresPosition:"tni_general"},
    {id:"tni_commander",track:"military",title:"Panglima TNI",minAge:45,months:276,threshold:84,careerMonths:36,salary:38,art:"military",activeDuty:true,requiresPosition:"tni_chief"},
    {id:"professional_employee",track:"professional",title:"Profesional / pegawai",minAge:18,months:0,threshold:50,careerMonths:24,salary:7,art:"business"},
    {id:"professional_manager",track:"professional",title:"Manajer profesional",minAge:25,months:36,threshold:59,careerMonths:48,salary:15,art:"business",requiresDegree:1},
    {id:"professional_executive",track:"professional",title:"Direktur / profesional senior",minAge:32,months:120,threshold:70,careerMonths:60,salary:30,art:"business",requiresDegree:2}
  ];
  const executiveCampaignPositions=new Set(["regent_mayor","vice_regent_mayor","governor","vice_governor","president","vice_president"]);
  const programs = [
    {id:"nutrition",name:"Makan Bergizi Gratis",target:"Anak sekolah dan keluarga rentan",agency:"Pemerintah daerah, sekolah, petani dan UMKM",cost:12,duration:36,impact:{public:4,poverty:-1,health:5,economy:.15},risk:16,art:"food"},
    {id:"education",name:"Kuliah Terjangkau dan Beasiswa",target:"Siswa dan mahasiswa dari keluarga berpenghasilan rendah",agency:"Kementerian pendidikan dan perguruan tinggi",cost:9,duration:48,impact:{public:3,education:6,poverty:-.5},risk:10,art:"campus"},
    {id:"housing",name:"Rumah Layak untuk Rakyat",target:"Keluarga berpenghasilan rendah",agency:"Perumahan, pemerintah daerah dan koperasi",cost:10,duration:48,impact:{public:3,poverty:-.8,economy:.2},risk:14,art:"home"},
    {id:"digital",name:"Layanan Publik Digital",target:"Warga dan pelaku usaha",agency:"Kementerian terkait dan pemerintah daerah",cost:4,duration:24,impact:{public:2,economy:.3,investor:2},risk:8,art:"office"},
    {id:"transit",name:"Transportasi Umum Terjangkau",target:"Komuter dan masyarakat perkotaan",agency:"Pemerintah daerah dan operator transportasi",cost:8,duration:36,impact:{public:3,inflation:-.15,economy:.2},risk:12,art:"city"},
    {id:"jobs",name:"Pengembangan Lapangan Kerja",target:"Pencari kerja dan pekerja muda",agency:"Ketenagakerjaan, industri dan UMKM",cost:7,duration:36,impact:{unemployment:-.8,poverty:-.6,economy:.3},risk:12,art:"business"},
    {id:"bureaucracy",name:"Reformasi Birokrasi",target:"Pengguna layanan pemerintahan",agency:"Kementerian/lembaga dan pemerintah daerah",cost:3,duration:24,impact:{public:2,fiscal:2,economy:.1},risk:7,art:"government"},
    {id:"hospital",name:"Penguatan Rumah Sakit Daerah",target:"Pasien dan tenaga kesehatan",agency:"Kementerian kesehatan dan pemerintah daerah",cost:11,duration:48,impact:{health:6,public:2,poverty:-.3},risk:15,art:"hospital"},
    {id:"teachers",name:"Kesejahteraan dan Kompetensi Guru",target:"Guru dan peserta didik",agency:"Kementerian pendidikan dan pemerintah daerah",cost:6,duration:36,impact:{education:4,public:2},risk:9,art:"school"},
    {id:"foodsecurity",name:"Ketahanan Pangan dan Irigasi",target:"Petani, peternak dan konsumen",agency:"Pertanian, pekerjaan umum dan pemerintah daerah",cost:8,duration:36,impact:{inflation:-.2,poverty:-.4,economy:.2},risk:11,art:"farm"},
    {id:"umkm",name:"Pembiayaan dan Digitalisasi UMKM",target:"Usaha mikro, kecil dan menengah",agency:"Kementerian koperasi, bank dan pemerintah daerah",cost:5,duration:30,impact:{economy:.3,unemployment:-.4,investor:1},risk:9,art:"business"},
    {id:"tax",name:"Administrasi Pajak yang Adil",target:"Wajib pajak dan layanan publik",agency:"Otoritas perpajakan dan kementerian keuangan",cost:3,duration:24,impact:{fiscal:3,public:1},risk:7,art:"office"},
    {id:"integrity",name:"Penguatan Integritas dan Pengawasan",target:"Instansi pemerintah dan masyarakat",agency:"Lembaga pengawasan sesuai kewenangan",cost:2,duration:24,impact:{fiscal:2,political:2,public:2},risk:6,art:"government"},
    {id:"industry",name:"Industri dan Investasi Berkelanjutan",target:"Pekerja, daerah dan pelaku industri",agency:"Kementerian perindustrian dan pemerintah daerah",cost:9,duration:48,impact:{economy:.4,investor:3,unemployment:-.4},risk:13,art:"industry"},
    {id:"infrastructure",name:"Infrastruktur dan Konektivitas",target:"Warga, usaha dan wilayah tertinggal",agency:"Pekerjaan umum, transportasi dan pemerintah daerah",cost:15,duration:60,impact:{economy:.4,poverty:-.3,public:2},risk:18,art:"industry"}
  ];
  const market = [
    {id:"city-car",name:"Mobil kompak",category:"Kendaraan",price:240,art:"car",description:"Kendaraan pribadi hemat untuk kebutuhan harian.",growth:-.002},
    {id:"family-car",name:"Mobil keluarga",category:"Kendaraan",price:420,art:"car-family",description:"Kendaraan pribadi berkapasitas keluarga.",growth:-.002},
    {id:"electric-car",name:"Mobil listrik",category:"Kendaraan",price:680,art:"car-electric",description:"Kendaraan listrik pribadi dengan nilai aset simulasi.",growth:-.001},
    {id:"classic-car",name:"Mobil koleksi",category:"Kendaraan",price:950,art:"car-classic",description:"Kendaraan koleksi; perawatan lebih tinggi.",growth:-.001},
    {id:"small-house",name:"Rumah sederhana",category:"Properti",price:350,art:"home-small",description:"Hunian awal untuk keluarga kecil.",growth:.002},
    {id:"town-house",name:"Rumah menengah",category:"Properti",price:900,art:"home",description:"Rumah keluarga di kawasan berkembang.",growth:.002},
    {id:"luxury-house",name:"Rumah mewah",category:"Properti",price:3200,art:"home-luxury",description:"Properti pribadi bernilai tinggi dan berbiaya perawatan besar.",growth:.002},
    {id:"villa",name:"Vila",category:"Properti",price:4500,art:"villa",description:"Properti rekreasi pribadi.",growth:.002},
    {id:"apartment",name:"Apartemen investasi",category:"Investasi properti",price:1100,art:"apartment",description:"Unit hunian investasi; hasil tidak dijamin.",growth:.002},
    {id:"bond",name:"Obligasi simulasi",category:"Investasi",price:25,art:"bond",description:"Instrumen berisiko rendah dalam model simulasi.",growth:.003},
    {id:"fund",name:"Reksa dana simulasi",category:"Investasi",price:25,art:"fund",description:"Nilai mengikuti perubahan ekonomi simulasi.",growth:.004},
    {id:"shares",name:"Saham simulasi",category:"Investasi",price:25,art:"shares",description:"Aset berisiko; nilainya dapat turun.",growth:.005}
  ];
  const lifestyles = [
    {id:"simple",name:"Sederhana dan hemat",cost:2.5,detail:"Pengeluaran rutin terkendali."},
    {id:"comfortable",name:"Menengah dan nyaman",cost:5,detail:"Kenyamanan keluarga dengan anggaran terukur."},
    {id:"luxury",name:"Mewah",cost:14,detail:"Pengeluaran rumah tangga dan perawatan aset lebih tinggi."},
    {id:"wealthy",name:"Sangat kaya",cost:32,detail:"Biaya hidup tinggi; kekayaan tetap perlu dikelola."}
  ];
  const familyBackgrounds = [
    {family:"sederhana",parents:"Buruh harian dan pekerja rumahan",economy:"Terbatas",home:"Rumah kontrakan sederhana",parentIncomeMonthly:4200000,parentMonthlySupport:250000,parentTuitionCoverage:.15,initialCash:15000000,kipEligible:true},
    {family:"sederhana",parents:"Petani kecil dan pekerja kebun",economy:"Terbatas",home:"Rumah keluarga di desa",parentIncomeMonthly:4800000,parentMonthlySupport:300000,parentTuitionCoverage:.2,initialCash:15000000,kipEligible:true},
    {family:"sederhana",parents:"Nelayan dan pedagang hasil laut",economy:"Terbatas",home:"Rumah keluarga di pesisir",parentIncomeMonthly:5000000,parentMonthlySupport:350000,parentTuitionCoverage:.2,initialCash:15000000,kipEligible:true},
    {family:"menengah",parents:"Guru honorer dan pedagang kecil",economy:"Menengah",home:"Rumah keluarga sederhana",parentIncomeMonthly:7200000,parentMonthlySupport:500000,parentTuitionCoverage:.4,initialCash:35000000,kipEligible:false},
    {family:"menengah",parents:"ASN daerah dan pegawai swasta",economy:"Menengah",home:"Rumah keluarga di kawasan kota",parentIncomeMonthly:10500000,parentMonthlySupport:800000,parentTuitionCoverage:.65,initialCash:35000000,kipEligible:false},
    {family:"berada",parents:"Pemilik UMKM dan tenaga profesional",economy:"Stabil",home:"Rumah keluarga milik sendiri",parentIncomeMonthly:18000000,parentMonthlySupport:1500000,parentTuitionCoverage:1,initialCash:80000000,kipEligible:false}
  ];
  const kipMonthlyAllowance = 1100000;
  const kipMonthlyAllowanceRange = {min:800000,max:1400000};
  const lawRules = {
    edition:"2026.1",
    updated:"Ditinjau dari UU 20/2023, UU 3/2025, UU 7/2017, dan Putusan MK 90/PUU-XXI/2023.",
    note:"Masa tugas, ambang seleksi, usia pensiun TNI, gaji, dan fasilitas yang tidak dirinci di bawah tetap disederhanakan untuk simulasi; ini bukan nasihat hukum.",
    electedTerms:"Masa jabatan politik disimulasikan 5 tahun. Batas dua periode hanya diterapkan pada jabatan eksekutif tertentu; syarat pencalonan lain disederhanakan.",
    military:"UU 3/2025 mengubah penempatan prajurit dan masa dinas. Model ini tidak mencakup penempatan terbatas pada instansi sipil; pemain hanya dapat berpindah jalur setelah purnatugas atau pengunduran diri.",
    sources:[
      ["UU 20/2023 tentang ASN","https://peraturan.bpk.go.id/Details/269470/uu-no-20-tahun-2023"],
      ["UU 3/2025 tentang perubahan UU TNI","https://peraturan.bpk.go.id/Details/319166/uu-no-3-tahun-2025"],
      ["UU 7/2017 tentang Pemilu dan putusan terkait","https://peraturan.bpk.go.id/Details/37644/uu-no-7-tahun-2017"],
      ["Putusan MK 90/PUU-XXI/2023","https://peraturan.bpk.go.id/DownloadUjiMateri/222/putusan_mkri_90_PUU-XXI_2023.pdf"],
      ["FAQ KIP Kuliah","https://kip-kuliah.kemdiktisaintek.go.id/panduan"]
    ]
  };
  const regionalProgramIds=new Set(["nutrition","housing","digital","transit","jobs","bureaucracy","hospital","teachers","foodsecurity","umkm","infrastructure"]);
  const programDomains={nutrition:"social",education:"education",housing:"social",digital:"shared",transit:"infrastructure",jobs:"industry",bureaucracy:"shared",hospital:"health",teachers:"education",foodsecurity:"agriculture",umkm:"economy",tax:"finance",integrity:"justice",industry:"industry",infrastructure:"infrastructure"};

  function createLife() {
    return {
      profile:null,activeTab:"profile",track:"",age:18,monthsAlive:0,monthStamp:"",
      cash:35000000,initialCash:35000000,debt:0,earnedTotal:0,lifestyle:"simple",
      phone:{activeApp:"home",bankBalance:0,transactions:[],lastBetMonth:"",gamblingHistory:[],transfersMonth:"",transfersThisMonth:0},
      career:{title:"Lulusan SMA/SMK",salary:0,experienceMonths:0,reputation:50,skill:50,performance:50,performanceReviews:0,successfulReviews:0,partyJoined:false,partyId:"",partyRole:"member",partyJoinedAt:0,partyLeadershipAttempts:0,partyNomination:null,activeDuty:false,serviceMonths:0,completed:[],history:[]},
      education:{enrolled:false,degree:"",major:"",university:"",months:0,duration:0,gpa:0,studyMonths:0,studyThisTerm:0,tuition:0,scholarship:0,funding:"self",aidType:"",kipMonthlyAllowance:0,repeats:0,organization:false,achievements:0,highestRank:0,degreesEarned:[]},
      office:{active:false,title:"Belum menjabat",positionId:"",basePosition:"",kind:"",termMonths:0,termLength:0,salary:0,basePay:0,allowance:0,facilities:[]},
      terms:{},programs:[],drafts:[],health:100,educationIndex:35,lastDeclarationYear:0,
      actions:[],business:null,auditRisk:0,newsCount:0,assets:[],
      family:{children:[],siblings:[],friends:[],partnerId:"",marriedAt:"",pregnancy:null,history:[],generation:1,reputation:50},
      eventSystem:{monthKey:"",queue:[],history:[],deferred:[],chain:null,npcPulse:[]},
      chronicle:[],generation:1,generationReport:null,pendingSuccession:null,gameOver:null
    };
  }

  const socialNames=["Alya Prameswari","Bagas Mahendra","Citra Lestari","Dimas Pratama","Eka Wulandari","Farhan Nugraha","Gita Maharani","Hafiz Ramadhan","Intan Permata","Joko Firmansyah","Kartika Dewi","Lukman Hakim","Maya Anggraini","Naufal Rizky","Putri Anindya","Rafi Setiawan","Sari Puspita","Teguh Saputra"];
  const socialJobs=["mahasiswa","guru muda","analis keuangan","perawat","pegawai swasta","pelaku UMKM","jurnalis lokal","desainer digital","ASN daerah","pekerja komunitas"];
  const socialPersonalities=["Ramah","Tekun","Kreatif","Tenang","Ambisius","Pragmatis"];
  const childNames={Perempuan:["Nadia","Alya","Dewi","Intan","Kirani","Laras"],"Laki-laki":["Arga","Bagas","Dimas","Raka","Bima","Rafi"]};

  function randomItem(items) {
    return items[Math.floor(Math.random()*items.length)];
  }
  function createSocialCircle(life) {
    const state=game.state,used=new Set();
    return Array.from({length:4},(_,index)=>{
      let name=randomItem(socialNames);
      while(used.has(name)) name=randomItem(socialNames);
      used.add(name);
      const age=Math.max(18,life.age+Math.floor(Math.random()*7)-3);
      return {
        id:`friend-${state.year}-${state.month}-${index}-${Math.floor(Math.random()*100000)}`,
        name,age,region:randomItem([life.profile.region,life.profile.placement||life.profile.region,"Jakarta","Yogyakarta","Makassar"]),
        occupation:randomItem(socialJobs),personality:randomItem(socialPersonalities),
        birthMonth:state.month,
        bond:25+Math.floor(Math.random()*36),careerReputation:45+Math.floor(Math.random()*25),
        salary:3500000+Math.floor(Math.random()*10500000),experienceMonths:Math.floor(Math.random()*48),bankBalance:0,
        relationshipStatus:"friend",recentChange:"",alive:true
      };
    });
  }
  function normalizeFriend(friend) {
    if(!friend||typeof friend!=="object"||typeof friend.name!=="string") return null;
    friend.id=typeof friend.id==="string"&&friend.id?friend.id:`friend-${Date.now()}-${Math.floor(Math.random()*100000)}`;
    friend.age=Number.isFinite(friend.age)?Math.max(18,Math.min(110,Math.floor(friend.age))):18;
    friend.region=typeof friend.region==="string"?friend.region:"Indonesia";
    friend.occupation=typeof friend.occupation==="string"?friend.occupation:"pekerja";
    friend.personality=typeof friend.personality==="string"?friend.personality:"Ramah";
    friend.bond=Number.isFinite(friend.bond)?Math.max(0,Math.min(100,friend.bond)):40;
    friend.careerReputation=Number.isFinite(friend.careerReputation)?Math.max(0,Math.min(100,friend.careerReputation)):50;
    friend.salary=Number.isFinite(friend.salary)?Math.max(0,friend.salary):0;
    friend.bankBalance=Number.isFinite(friend.bankBalance)?Math.max(0,friend.bankBalance):0;
    friend.experienceMonths=Number.isFinite(friend.experienceMonths)?Math.max(0,friend.experienceMonths):0;
    friend.birthMonth=Number.isInteger(friend.birthMonth)&&friend.birthMonth>=0&&friend.birthMonth<12?friend.birthMonth:game.state.month;
    friend.relationshipStatus=["friend","dating","married","estranged"].includes(friend.relationshipStatus)?friend.relationshipStatus:"friend";
    friend.recentChange=typeof friend.recentChange==="string"?friend.recentChange:"";
    friend.alive=typeof friend.alive==="boolean"?friend.alive:true;
    return friend;
  }

  function childSchoolStage(age) {
    if(age<3) return "Balita";
    if(age<6) return "PAUD";
    if(age<=12) return "SD";
    if(age<=15) return "SMP";
    if(age<=17) return "SMA/SMK";
    return "Dewasa";
  }
  function normalizeChild(child) {
    const defaults=createLife();
    child.id=typeof child.id==="string"&&child.id?child.id:`child-${Date.now()}-${Math.floor(Math.random()*100000)}`;
    child.gender=typeof child.gender==="string"?child.gender:"Tidak ingin menyebutkan";
    child.region=typeof child.region==="string"?child.region:"";
    if(!Number.isFinite(child.age)) child.age=Math.max(0,ageFor(child.birthDate));
    child.health=Number.isFinite(child.health)?Math.max(0,Math.min(100,child.health)):85;
    child.personality=typeof child.personality==="string"?child.personality:"Mandiri";
    child.relationship=Number.isFinite(child.relationship)?Math.max(0,Math.min(100,child.relationship)):70;
    child.alive=typeof child.alive==="boolean"?child.alive:true;
    child.cash=Number.isFinite(child.cash)?Math.max(0,child.cash):0;
    child.debt=Number.isFinite(child.debt)?Math.max(0,child.debt):0;
    child.familyReputation=Number.isFinite(child.familyReputation)?Math.max(0,Math.min(100,child.familyReputation)):50;
    child.education=child.education&&typeof child.education==="object"&&!Array.isArray(child.education)?{...defaults.education,...child.education}:defaults.education;
    child.education.stage=typeof child.education.stage==="string"?child.education.stage:childSchoolStage(child.age);
    child.career=child.career&&typeof child.career==="object"&&!Array.isArray(child.career)?{...defaults.career,...child.career}:defaults.career;
    child.career.completed=Array.isArray(child.career.completed)?child.career.completed.filter(value=>typeof value==="string"):[];
    child.career.history=Array.isArray(child.career.history)?child.career.history.filter(item=>item&&typeof item==="object"):[];
    child.office=child.office&&typeof child.office==="object"&&!Array.isArray(child.office)?{...defaults.office,...child.office}:defaults.office;
    child.office.facilities=Array.isArray(child.office.facilities)?child.office.facilities.filter(value=>typeof value==="string"):[];
    child.assets=Array.isArray(child.assets)?child.assets.filter(item=>item&&typeof item.name==="string"&&Number.isFinite(item.value)):[];
    child.children=Array.isArray(child.children)?child.children.filter(item=>item&&typeof item.name==="string"&&parseBirthDate(item.birthDate)):[];
    child.business=child.business&&typeof child.business==="object"&&!Array.isArray(child.business)?child.business:null;
    if(child.inheritance&&typeof child.inheritance!=="object") child.inheritance=null;
    return child;
  }
  function createChildRecord(name,birthDate,gender,region,life) {
    const child=normalizeChild({
      id:`child-${Date.now()}-${Math.floor(Math.random()*1000000)}`,name,birthDate,gender,region,
      age:ageFor(birthDate),health:78+Math.floor(Math.random()*20),
      personality:["Tekun","Kreatif","Disiplin","Mandiri","Ramah"][Math.floor(Math.random()*5)],
      relationship:72,familyReputation:life.family.reputation||50,
      education:{...createLife().education,stage:childSchoolStage(ageFor(birthDate))},
      career:{...createLife().career,skill:42+Math.floor(Math.random()*20),reputation:45+Math.floor(Math.random()*20)},
      office:{...createLife().office},assets:[],cash:0,debt:0,alive:true,children:[]
    });
    if(child.age>=18) initializeNpcCareer(child);
    return child;
  }
  function initializeNpcCareer(child) {
    if(child.career.track) return;
    const paths=["professional","education","asn","military","politics","business"];
    const path=paths[Math.floor(Math.random()*paths.length)];
    const experience=Math.max(0,child.age-18)*12;
    child.career.experienceMonths=experience;
    child.education.stage="Dewasa";
    if(path==="education") {
      child.career.track="education";
      child.education.enrolled=child.age<22;
      child.education.degree="s1";
      child.education.major=degrees[2].majors[Math.floor(Math.random()*degrees[2].majors.length)];
      child.education.university=universities[Math.floor(Math.random()*universities.length)].id;
      child.education.duration=48;
      child.education.months=Math.min(48,experience);
      child.education.gpa=2.8+Math.random()*.8;
      child.career.title=child.education.enrolled?"Mahasiswa S1":"Lulusan S1";
      if(!child.education.enrolled) {
        child.career.track="professional";
        child.career.title="Lulusan S1 • Profesional";
        child.career.salary=7000000;
        child.career.completed.push("professional_employee");
      }
    } else if(path==="asn") {
      child.career.track="asn";
      child.career.title="ASN • Pelaksana";
      child.career.salary=6000000;
      child.career.grade="II/b";
      child.career.completed.push("asn_cpns","asn_entry");
    } else if(path==="military") {
      child.career.track="military";
      child.career.title="Prajurit Tamtama";
      child.career.salary=5000000;
      child.career.activeDuty=true;
      child.career.serviceMonths=experience;
      child.career.branch=["TNI AD","TNI AL","TNI AU"][Math.floor(Math.random()*3)];
      child.career.completed.push("tni_tamtama");
    } else if(path==="politics") {
      child.career.track="politics";
      child.career.title="Kader partai";
      child.career.partyJoined=true;
      child.career.completed.push("party_member");
    } else if(path==="business") {
      child.career.track="professional";
      child.career.title="Pemilik usaha";
      child.business={name:`Usaha ${child.name}`,capital:15000000,monthlyProfit:.8,level:1};
    } else {
      child.career.track="professional";
      child.career.title="Pegawai profesional";
      child.career.salary=7000000;
      child.career.completed.push("professional_employee");
    }
    child.career.history.push({positionId:`npc_${child.career.track}`,title:child.career.title,date:stamp(),elected:false});
  }
  function updateChildLife(child) {
    const oldAge=Number.isFinite(child.age)?child.age:ageFor(child.birthDate);
    normalizeChild(child);
    child.age=ageFor(child.birthDate);
    child.education.stage=childSchoolStage(child.age);
    if(child.age>=18&&!child.career.track) initializeNpcCareer(child);
    if(child.age<18) return;
    if(child.education.enrolled) {
      child.education.months++;
      if(child.education.months>=child.education.duration) {
        child.education.enrolled=false;
        child.education.highestRank=Math.max(child.education.highestRank,2);
        child.career.track="professional";
        child.career.title="Lulusan S1 • Profesional";
        child.career.salary=Math.max(child.career.salary,7000000);
        child.career.completed.push("professional_employee");
        child.career.history.push({positionId:"npc_graduate",title:"Lulus S1 dan memulai karier profesional",date:stamp(),elected:false});
      }
    }
    if(child.office.active) {
      child.office.termMonths++;
      if(child.office.termLength&&child.office.termMonths>=child.office.termLength) {
        const formerTitle=child.office.title;
        child.office={...createLife().office};
        child.career.title=`Mantan ${formerTitle}`;
        child.career.history.push({positionId:"npc_term_end",title:`Masa jabatan berakhir: ${formerTitle}`,date:stamp(),elected:true});
      }
    } else if(child.career.track==="politics"&&child.age>=21&&oldAge<child.age&&child.career.skill>=55&&Math.random()<.08) {
      child.office={active:true,title:"Anggota DPRD kabupaten/kota",positionId:"dprd_city",basePosition:"dprd_city",kind:"legislative",termMonths:0,termLength:60,salary:0,basePay:8000000,allowance:9000000,facilities:["Kantor fraksi"]};
      child.career.title=child.office.title;
      child.career.history.push({positionId:"dprd_city",title:child.office.title,date:stamp(),elected:true});
    }
    child.career.experienceMonths+=child.career.salary>0||child.office.active||child.business||child.career.partyJoined?1:0;
    child.career.skill=Math.min(100,child.career.skill+.02);
    const income=child.career.salary+(child.office.active?child.office.basePay+child.office.allowance:0)+(child.business?child.business.monthlyProfit*1000000:0);
    if(income>0) {
      child.cash+=income*.9-2500000;
      if(child.cash<0) {child.debt+=Math.abs(child.cash);child.cash=0;}
    }
    if(child.age>oldAge) child.career.history.push({positionId:"npc_birthday",title:`Ulang tahun ke-${child.age}`,date:stamp(),elected:false});
  }

  function ensureLife() {
    const state=game.state;
    if(!state.life || typeof state.life!=="object" || Array.isArray(state.life)) state.life=createLife();
    const life=state.life;
    const defaults=createLife();
    life.phone=life.phone&&typeof life.phone==="object"&&!Array.isArray(life.phone)?{...defaults.phone,...life.phone}:defaults.phone;
    if(!["home","bank","games"].includes(life.phone.activeApp)) life.phone.activeApp="home";
    if(!Number.isFinite(life.phone.bankBalance)) life.phone.bankBalance=0;
    life.phone.bankBalance=Math.max(0,life.phone.bankBalance);
    if(!Array.isArray(life.phone.transactions)) life.phone.transactions=[];
    life.phone.transactions=life.phone.transactions.filter(item=>item&&typeof item.label==="string"&&Number.isFinite(item.amount)).slice(-40);
    if(!Array.isArray(life.phone.gamblingHistory)) life.phone.gamblingHistory=[];
    life.phone.gamblingHistory=life.phone.gamblingHistory.filter(item=>item&&Number.isFinite(item.stake)&&Number.isFinite(item.net)).slice(-30);
    if(typeof life.phone.lastBetMonth!=="string") life.phone.lastBetMonth="";
    if(typeof life.phone.transfersMonth!=="string") life.phone.transfersMonth="";
    if(!Number.isFinite(life.phone.transfersThisMonth)||life.phone.transfersMonth!==stamp()) life.phone.transfersThisMonth=0;
    ["career","education","office"].forEach(key=>{
      life[key]=life[key]&&typeof life[key]==="object"&&!Array.isArray(life[key])?{...defaults[key],...life[key]}:defaults[key];
    });
    life.family=life.family&&typeof life.family==="object"&&!Array.isArray(life.family)?{...defaults.family,...life.family}:defaults.family;
    ["children","siblings","friends","history"].forEach(key=>{if(!Array.isArray(life.family[key]))life.family[key]=[];});
    life.family.children=life.family.children.filter(child=>child&&typeof child==="object"&&typeof child.name==="string"&&parseBirthDate(child.birthDate));
    life.family.siblings=life.family.siblings.filter(child=>child&&typeof child==="object"&&typeof child.name==="string");
    life.family.friends=life.family.friends.map(normalizeFriend).filter(Boolean);
    life.family.history=life.family.history.filter(item=>item&&typeof item==="object"&&typeof item.name==="string");
    life.family.children.forEach(normalizeChild);
    life.family.siblings.forEach(normalizeChild);
    if(typeof life.family.partnerId!=="string") life.family.partnerId="";
    if(life.family.partnerId&&!life.family.friends.some(friend=>friend.id===life.family.partnerId&&friend.alive)) life.family.partnerId="";
    if(typeof life.family.marriedAt!=="string") life.family.marriedAt="";
    if(life.family.pregnancy&&(!Number.isFinite(life.family.pregnancy.dueMonth)||typeof life.family.pregnancy.id!=="string")) life.family.pregnancy=null;
    if(!Number.isFinite(life.family.generation)) life.family.generation=1;
    if(!Number.isFinite(life.family.reputation)) life.family.reputation=50;
    life.eventSystem=life.eventSystem&&typeof life.eventSystem==="object"&&!Array.isArray(life.eventSystem)?{...defaults.eventSystem,...life.eventSystem}:defaults.eventSystem;
    if(typeof life.eventSystem.monthKey!=="string") life.eventSystem.monthKey="";
    if(!Array.isArray(life.eventSystem.queue)) life.eventSystem.queue=[];
    life.eventSystem.queue=life.eventSystem.queue.filter(item=>item&&typeof item.id==="string"&&typeof item.templateId==="string"&&Array.isArray(item.options)&&typeof item.title==="string");
    if(!Array.isArray(life.eventSystem.history)) life.eventSystem.history=[];
    life.eventSystem.history=life.eventSystem.history.filter(item=>item&&typeof item.id==="string"&&typeof item.templateId==="string").slice(-60);
    if(!Array.isArray(life.eventSystem.deferred)) life.eventSystem.deferred=[];
    life.eventSystem.deferred=life.eventSystem.deferred.filter(item=>item&&Number.isFinite(item.dueMonth)&&item.effects&&typeof item.effects==="object");
    if(!Array.isArray(life.eventSystem.npcPulse)) life.eventSystem.npcPulse=[];
    life.eventSystem.npcPulse=life.eventSystem.npcPulse.filter(item=>item&&typeof item.text==="string").slice(-8);
    if(life.eventSystem.chain&&typeof life.eventSystem.chain!=="object") life.eventSystem.chain=null;
    if(!Array.isArray(life.chronicle)) life.chronicle=[];
    life.chronicle=life.chronicle.filter(item=>item&&typeof item==="object"&&typeof item.title==="string").slice(-100);
    if(!Number.isFinite(life.generation)) life.generation=life.family.generation||1;
    if(life.pendingSuccession&&(!Array.isArray(life.pendingSuccession.childIds)||!life.pendingSuccession.summary||typeof life.pendingSuccession.summary!=="object")) life.pendingSuccession=null;
    if(life.gameOver&&typeof life.gameOver!=="object") life.gameOver=null;
    if(life.generationReport&&typeof life.generationReport!=="object") life.generationReport=null;
    if(!life.terms || typeof life.terms!=="object" || Array.isArray(life.terms)) life.terms={};
    ["programs","drafts","assets","actions"].forEach(key=>{if(!Array.isArray(life[key]))life[key]=[];});
    life.programs=life.programs.filter(item=>item&&typeof item==="object"&&typeof item.name==="string"&&Number.isFinite(item.duration));
    life.drafts=life.drafts.filter(item=>item&&typeof item==="object"&&typeof item.name==="string"&&Number.isFinite(item.cost));
    life.assets=life.assets.filter(item=>item&&typeof item==="object"&&typeof item.name==="string"&&Number.isFinite(item.value));
    life.actions=life.actions.filter(item=>typeof item==="string");
    life.career.completed=life.career.completed.filter(item=>typeof item==="string");
    life.career.history=life.career.history.filter(item=>item&&typeof item==="object"&&!Array.isArray(item));
    life.office.facilities=Array.isArray(life.office.facilities)?life.office.facilities.filter(item=>typeof item==="string"):[];
    ["basePay","allowance","salary","termMonths","termLength"].forEach(key=>{
      if(!Number.isFinite(life.office[key])) life.office[key]=defaults.office[key]||0;
    });
    if(life.profile&&(typeof life.profile!=="object"||Array.isArray(life.profile))) life.profile=null;
    if(life.profile){
      if(typeof life.profile.personality!=="string") life.profile.personality=randomItem(socialPersonalities);
      const familyDefaults={sederhana:{support:500000,income:4200000,tuition:.15},menengah:{support:1500000,income:7200000,tuition:.4},berada:{support:3000000,income:18000000,tuition:1}};
      const familyDefault=familyDefaults[life.profile.family]||familyDefaults.menengah;
      if(!Number.isFinite(life.profile.parentIncomeMonthly)) life.profile.parentIncomeMonthly=familyDefault.income;
      if(!Number.isFinite(life.profile.parentBankBalance)) life.profile.parentBankBalance=0;
      life.profile.parentBankBalance=Math.max(0,life.profile.parentBankBalance);
      life.profile.parentIncomeMonthly=Math.max(0,life.profile.parentIncomeMonthly);
      if(!Number.isFinite(life.profile.parentMonthlySupport)) life.profile.parentMonthlySupport=familyDefault.support;
      life.profile.parentMonthlySupport=Math.max(0,life.profile.parentMonthlySupport);
      if(!Number.isFinite(life.profile.parentTuitionCoverage)) life.profile.parentTuitionCoverage=familyDefault.tuition;
      life.profile.parentTuitionCoverage=Math.max(0,Math.min(1,life.profile.parentTuitionCoverage));
      if(!Number.isFinite(life.profile.parentWellbeing)) life.profile.parentWellbeing=55;
      if(!Number.isFinite(life.profile.parentRelationship)) life.profile.parentRelationship=55;
      life.profile.parentWellbeing=Math.max(0,Math.min(100,life.profile.parentWellbeing));
      life.profile.parentRelationship=Math.max(0,Math.min(100,life.profile.parentRelationship));
      if(typeof life.profile.kipEligible!=="boolean") life.profile.kipEligible=life.profile.economy==="Terbatas";
      if(typeof life.profile.parentSupportActive!=="boolean") life.profile.parentSupportActive=!hasPaidWork(life);
      if(typeof life.profile.parentSupportStoppedAt!=="string") life.profile.parentSupportStoppedAt="";
      if(typeof life.profile.parentsAlive!=="boolean") life.profile.parentsAlive=true;
      if(hasPaidWork(life)) life.profile.parentSupportActive=false;
      if(!life.family.friends.length) life.family.friends=createSocialCircle(life);
    }
    ["cash","initialCash","debt","earnedTotal","monthsAlive","age","health","educationIndex","auditRisk"].forEach(key=>{
      if(!Number.isFinite(life[key])) life[key]=defaults[key];
    });
    life.cash=Math.max(0,life.cash);
    life.debt=Math.max(0,life.debt);
    life.age=Math.max(0,Math.min(120,Math.floor(life.age)));
    if(!life.career.completed || !Array.isArray(life.career.completed)) life.career.completed=[];
    if(!life.career.history || !Array.isArray(life.career.history)) life.career.history=[];
    ["salary","experienceMonths","reputation","skill","performance","performanceReviews","successfulReviews","serviceMonths"].forEach(key=>{
      if(!Number.isFinite(life.career[key])) life.career[key]=defaults.career[key]||0;
    });
    ["highestRank","months","duration","gpa","tuition","scholarship","studyThisTerm","repeats","achievements"].forEach(key=>{
      if(!Number.isFinite(life.education[key])) life.education[key]=defaults.education[key]||0;
    });
    if(!Array.isArray(life.education.degreesEarned)) life.education.degreesEarned=[];
    life.education.degreesEarned=life.education.degreesEarned.filter(item=>item&&typeof item.name==="string"&&typeof item.major==="string");
    if(!life.education.degreesEarned.length&&!life.education.enrolled&&life.education.degree&&life.education.highestRank>0) {
      const legacyDegree=degrees.find(item=>item.id===life.education.degree);
      if(legacyDegree) life.education.degreesEarned.push({id:legacyDegree.id,name:legacyDegree.name,major:life.education.major||"Bidang studi tercatat",university:life.education.university||"",gpa:Number(life.education.gpa)||0,rank:life.education.highestRank,date:life.monthStamp||stamp()});
    }
    if(typeof life.education.funding!=="string") life.education.funding=life.education.enrolled?"self":"parents";
    if(!["self","parents","kipk","merit"].includes(life.education.funding)) life.education.funding="self";
    if(typeof life.education.aidType!=="string") life.education.aidType="";
    if(!Number.isFinite(life.education.kipMonthlyAllowance)) life.education.kipMonthlyAllowance=0;
    life.education.kipMonthlyAllowance=Math.max(0,life.education.kipMonthlyAllowance);
    life.career.reputation=Math.max(0,Math.min(100,life.career.reputation));
    life.career.skill=Math.max(0,Math.min(100,life.career.skill));
    life.career.performance=Math.max(0,Math.min(100,life.career.performance));
    life.career.performanceReviews=Math.max(0,Math.floor(life.career.performanceReviews));
    life.career.successfulReviews=Math.max(0,Math.min(2,Math.floor(life.career.successfulReviews)));
    if(typeof life.career.partyId!=="string") life.career.partyId="";
    if(!["member","chair"].includes(life.career.partyRole)) life.career.partyRole="member";
    if(!Number.isFinite(life.career.partyJoinedAt)) life.career.partyJoinedAt=life.career.partyJoined?monthOrdinal():0;
    if(life.career.partyJoined&&life.career.partyJoinedAt<=0) life.career.partyJoinedAt=monthOrdinal();
    if(!Number.isFinite(life.career.partyLeadershipAttempts)) life.career.partyLeadershipAttempts=0;
    if(life.career.partyNomination&&(!life.career.partyNomination.positionId||!["player","npc"].includes(life.career.partyNomination.candidate))) life.career.partyNomination=null;
    if(!life.monthStamp) life.monthStamp=stamp();
    return life;
  }
  function escapeHtml(value) {
    return String(value===undefined||value===null?"":value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  }
  function money(value) { return `Rp ${Math.round(value).toLocaleString("id-ID")} jt`; }
  function formatMoney(value) {
    const rounded=Math.round(value);
    if(Math.abs(rounded)>=1000000000) return `Rp ${(rounded/1000000000).toLocaleString("id-ID",{maximumFractionDigits:2})} miliar`;
    if(Math.abs(rounded)>=1000000) return `Rp ${(rounded/1000000).toLocaleString("id-ID",{maximumFractionDigits:1})} juta`;
    if(Math.abs(rounded)>=1000) return `Rp ${(rounded/1000).toLocaleString("id-ID",{maximumFractionDigits:1})} ribu`;
    return `Rp ${rounded.toLocaleString("id-ID")}`;
  }
  function stamp() { const s=game.state;return `${s.year}-${s.month}`; }
  function monthOrdinal() { const s=game.state;return s.year*12+s.month; }
  function formatMonthStamp(value) {
    const [year,month]=String(value||"").split("-").map(Number);
    return Number.isInteger(year)&&Number.isInteger(month)&&month>=0&&month<12?`${monthNames[month]} ${year}`:String(value||"");
  }
  function parseBirthDate(birthDate) {
    const match=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(birthDate||""));
    if(!match) return null;
    const [,yearText,monthText,dayText]=match;
    const year=Number(yearText),month=Number(monthText),day=Number(dayText);
    const date=new Date(0);
    date.setHours(0,0,0,0);
    date.setFullYear(year,month-1,day);
    return date.getFullYear()===year&&date.getMonth()===month-1&&date.getDate()===day?date:null;
  }
  function eighteenthBirthday(birthDate) {
    const birth=parseBirthDate(birthDate);
    if(!birth) return null;
    const date=new Date(0);
    date.setHours(0,0,0,0);
    date.setFullYear(birth.getFullYear()+18,birth.getMonth(),birth.getDate());
    return date;
  }
  function startDateForBirth(birthDate) {
    const birthday=eighteenthBirthday(birthDate);
    return birthday?{year:birthday.getFullYear(),month:birthday.getMonth()}:null;
  }
  function ageFor(birthDate) {
    const s=game.state;
    const birth=parseBirthDate(birthDate);
    if(!birth) return -1;
    const now=new Date(0);
    now.setHours(0,0,0,0);
    now.setFullYear(s.year,s.month+1,0);
    let age=now.getFullYear()-birth.getFullYear();
    if(now.getMonth()<birth.getMonth() || (now.getMonth()===birth.getMonth() && now.getDate()<birth.getDate())) age--;
    return age;
  }
  function currentMonthEnd() {
    const state=game.state;
    const date=new Date(0);
    date.setHours(0,0,0,0);
    date.setFullYear(state.year,state.month+1,0);
    return date;
  }
  function formatDate(dateString) {
    const date=parseBirthDate(dateString);
    return date?`${date.getDate()} ${monthNames[date.getMonth()]} ${date.getFullYear()}`:String(dateString||"");
  }
  function childCost(life) {
    return life.family.children.filter(child=>child.alive).length*650000;
  }
  function currentAge() {
    const life=ensureLife();
    if(life.profile && life.profile.birthDate) return ageFor(life.profile.birthDate);
    return 18+Math.floor(life.monthsAlive/12);
  }
  function netWorth() {
    const life=ensureLife();
    return life.cash+life.assets.reduce((sum,item)=>sum+(Number(item.value)||0),0)+(life.business?(Number(life.business.capital)||0):0)-life.debt;
  }
  function notify(tag,title,text) {
    const life=ensureLife();
    life.chronicle.push({tag,title,text,date:stamp()});
    life.chronicle=life.chronicle.slice(-100);
    game.addNews(tag,title,text);
  }
  function useAction(type) {
    const life=ensureLife();
    const key=`${stamp()}:${type}`;
    if(life.actions.includes(key)){game.toast("Aksi bidang ini sudah digunakan pada bulan berjalan.");return false;}
    life.actions.push(key);
    return true;
  }
  function preserve(showMessage) {
    const saved=game.save();
    if(showMessage) game.toast(saved?"Perubahan perjalanan berhasil disimpan.":"Perubahan berlaku, tetapi gagal disimpan.");
    game.render();
  }
  function scene(type,label) {
    const safeType=/^[a-z0-9-]+$/.test(type)?type:"government";
    return `<div class="life-scene art-${safeType}" role="img" aria-label="${escapeHtml(label)}"><span>${escapeHtml(label)}</span><i></i></div>`;
  }
  function characterPortrait(age,gender,role,name) {
    const stage=age<3?"toddler":age<13?"child":age<18?"teen":age<35?"young":age<60?"adult":"senior";
    const headScale=stage==="toddler"?1.16:stage==="child"?1.1:stage==="teen"?1.03:1;
    const safeRole=["public","asn","military","politics","business","education","child","friend"].includes(role)?role:"casual";
    const hairColor=age>=60?"#d9d8cf":"#332e2b";
    const hairShape=gender==="Perempuan"
      ?`<path d="M37 45c-5-23 8-36 24-36 21 0 29 17 24 38l-5 25-8-7-2-29-34 2-1 35-7-4z" fill="${hairColor}"/>`
      :`<path d="M38 43c-3-19 8-33 23-33 18 0 27 13 24 34-7-8-15-12-24-12-8 0-16 4-23 11z" fill="${hairColor}"/>`;
    const wrinkles=age>=50?`<path d="M45 51h8m18 0h8M56 65q5 3 10 0" fill="none" stroke="#996b5d" stroke-width="1.3" stroke-linecap="round"/>`:"";
    return `<div class="character-portrait age-${stage} role-${safeRole}" role="img" aria-label="${escapeHtml(`${name}, ${age} tahun, ${gender||"karakter"} ${role}`)}">
      <svg viewBox="0 0 120 128" aria-hidden="true" focusable="false">
        <path class="portrait-body" d="M14 128c2-29 17-44 46-44s44 15 46 44z"/>
        <path class="portrait-shirt" d="m43 88 17 18 17-18-8-5H51z"/>
        <path d="M52 72h16v16H52z" fill="#b98267"/>
        <g transform="translate(60 48) scale(${headScale}) translate(-60 -48)">
        <ellipse cx="60" cy="48" rx="23" ry="27" fill="#c99578"/>
        <path d="M37 47c-6-2-7 12 1 14m44-14c6-2 7 12-1 14" fill="#c99578"/>
        ${hairShape}
        <path d="M49 49h4m14 0h4" stroke="#302a28" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M58 54q2 5 4 0m-8 12q6 4 12 0" fill="none" stroke="#754f45" stroke-width="1.5" stroke-linecap="round"/>
        ${wrinkles}
        </g>
        <path class="portrait-lapel" d="m43 89 17 17-12 9-12-22zm34 0-17 17 12 9 12-22z"/>
      </svg><span>${escapeHtml(String(age))} TAHUN</span></div>`;
  }
  function trackName(id) {
    const item=careerTracks.find(track=>track.id===id);
    return item?item.name:"Belum dipilih";
  }
  function characterRole(life) {
    if(life.office.active) return "public";
    if(life.career.activeDuty||life.track==="military") return "military";
    if(life.track==="asn") return "asn";
    if(life.track==="politics") return "politics";
    if(life.track==="education") return "education";
    if(life.business||life.track==="professional") return "business";
    return "casual";
  }
  function characterStatus(life) {
    if(life.office.active) return life.office.title;
    if(life.age<18) return `Pelajar • ${childSchoolStage(life.age)}`;
    if(life.education.enrolled) return `Mahasiswa ${life.education.degree.toUpperCase()} • ${life.education.major}`;
    if(life.business) return `Pengusaha • ${life.business.name}`;
    if(life.career.activeDuty) return `TNI • ${life.career.title}`;
    if(life.track==="asn"&&life.career.salary>0) return `ASN • ${life.career.title}`;
    if(life.track==="politics"&&life.career.partyJoined) return `Kader partai • ${life.career.title}`;
    if(life.career.salary>0) return `Pekerja • ${life.career.title}`;
    if(life.career.title&&life.career.title!=="Lulusan SMA/SMK") return life.career.title;
    if(life.track) return `Persiapan jalur ${trackName(life.track)}`;
    return "Menentukan pendidikan dan karier";
  }
  function statusDetails(life) {
    if(life.office.active) return `${life.office.kind==="legislative"?"Tugas legislatif":life.office.kind==="regional"?"Pemerintahan daerah":life.office.kind==="executive"?"Kementerian":"Pemerintahan nasional"} • ${life.office.termLength?`masa jabatan ${life.office.termMonths}/${life.office.termLength} bulan`:"jabatan aktif"}.`;
    if(life.age<18) return `Tahap pendidikan ${childSchoolStage(life.age)}. Karier formal dan jabatan baru dapat dipilih mulai usia 18 tahun.`;
    if(life.education.enrolled) {
      const university=universities.find(item=>item.id===life.education.university);
      return `${university?university.name:"Perguruan tinggi"} • IPK ${life.education.gpa.toFixed(2)} • ${life.education.aidType||"pembiayaan tercatat"}.`;
    }
    if(life.business) return `Modal usaha ${formatMoney(life.business.capital)} • laba bulanan simulasi ${formatMoney(life.business.monthlyProfit*1000000)}.`;
    if(life.career.activeDuty) return `Dinas aktif ${Math.floor(life.career.serviceMonths/12)} tahun • ${life.career.branch||"TNI"} • kompetensi ${Math.round(life.career.skill)}/100.`;
    if(life.track==="asn"&&life.career.salary>0) return `${life.career.grade||"Golongan tercatat"} • penghasilan ${formatMoney(life.career.salary)}/bulan • pengalaman ${Math.floor(life.career.experienceMonths/12)} tahun.`;
    if(life.track==="politics"&&life.career.partyJoined) return `Pengalaman organisasi ${Math.floor(life.career.experienceMonths/12)} tahun • reputasi ${Math.round(life.career.reputation)}/100.`;
    if(life.career.salary>0) return `Penghasilan ${formatMoney(life.career.salary)}/bulan • pengalaman ${Math.floor(life.career.experienceMonths/12)} tahun • kinerja ${Math.round(life.career.reputation)}/100.`;
    return "Pilih jalur pendidikan atau karier untuk membuka aktivitas yang sesuai.";
  }
  function updateNavigation(life) {
    const office=life.office;
    const president=!!office.active&&office.positionId==="president";
    const minister=!!office.active&&office.positionId==="minister";
    const regional=!!office.active&&office.kind==="regional";
    const legislator=!!office.active&&office.kind==="legislative";
    const available={
      national:president,
      cabinet:president||minister,
      parliament:president||legislator,
      economy:president||(minister&&office.portfolio==="finance"),
      society:president||regional||(minister&&office.portfolio==="social"),
      diplomacy:president
    };
    document.querySelectorAll("[data-government-nav][data-view]").forEach(button=>{
      button.hidden=!available[button.dataset.view];
    });
    document.querySelectorAll("[data-government-nav]:not([data-view])").forEach(divider=>{
      divider.hidden=!Object.values(available).some(Boolean);
    });
    const active=document.querySelector(".nav-item.active[data-view]");
    if(active&&active.hidden) document.querySelector('.nav-item[data-view="home"]').click();
  }
  function totalIncome() {
    const life=ensureLife();
    return (Number(life.career.salary)||0)+(life.office.active?(Number(life.office.basePay)||0)+(Number(life.office.allowance)||0):0)+(life.business?(Number(life.business.monthlyProfit)||0)*1000000:0);
  }
  function monthlyPartnerContribution(life) {
    const partner=currentPartner(life);
    return partner&&life.family.marriedAt?Math.min(5000000,Math.max(0,partner.salary*.25)):0;
  }
  function hasPaidWork(life) {
    return (Number(life.career&&life.career.salary)||0)>0 ||
      !!(life.office&&life.office.active&&((Number(life.office.basePay)||0)+(Number(life.office.allowance)||0)>0)) ||
      !!life.business;
  }
  function monthlyParentSupport(life) {
    return life.profile&&life.profile.parentSupportActive&&!hasPaidWork(life)?Math.max(0,Number(life.profile.parentMonthlySupport)||0):0;
  }
  function monthlyKipAllowance(life) {
    return life.education.enrolled&&life.education.funding==="kipk"?Math.max(0,Number(life.education.kipMonthlyAllowance)||kipMonthlyAllowance):0;
  }
  function stopParentSupportIfEmployed(life) {
    if(!life.profile||!life.profile.parentSupportActive||!hasPaidWork(life)) return false;
    life.profile.parentSupportActive=false;
    life.profile.parentSupportStoppedAt=stamp();
    return true;
  }
  function familyScenario() {
    return familyBackgrounds[Math.floor(Math.random()*familyBackgrounds.length)];
  }
  function positionEligibility(position) {
    const life=ensureLife(), reasons=[];
    if(!life.profile) reasons.push("Lengkapi identitas terlebih dahulu");
    if(life.age<18) reasons.push("Usia minimum jalur karier adalah 18 tahun");
    if(life.track!==position.track) reasons.push(`Pilih jalur ${trackName(position.track)}`);
    const electedAgeException=["president","vice_president"].includes(position.id) && life.career.history.some(item=>item.elected);
    if(life.age<(position.minAge||0) && !electedAgeException) reasons.push(`Usia minimum simulasi ${position.minAge} tahun`);
    if(position.maxAge && life.age>position.maxAge) reasons.push(`Melewati batas usia simulasi ${position.maxAge} tahun`);
    if(life.career.experienceMonths<(position.months||0)) reasons.push(`Pengalaman ${Math.ceil((position.months-life.career.experienceMonths)/12)} tahun lagi`);
    if(position.requiresDegree && life.education.highestRank<position.requiresDegree) reasons.push(`Selesaikan jenjang pendidikan yang disyaratkan`);
    if(position.requiresPosition && !life.career.completed.includes(position.requiresPosition)) reasons.push(`Selesaikan tahap ${positionLabel(position.requiresPosition)} terlebih dahulu`);
    if(position.requiresAnyPositions && !position.requiresAnyPositions.some(id=>life.career.completed.includes(id))) reasons.push("Selesaikan pendidikan atau jalur masuk yang sesuai terlebih dahulu");
    if(position.requiresElected && !life.career.history.some(item=>item.elected)) reasons.push("Perlu pengalaman jabatan terpilih");
    if(position.requiresOffice && (!life.office.active || life.office.basePosition!==position.requiresOffice)) reasons.push("Perlu menjabat pada lembaga terkait");
    const isPromotion=!!(position.requiresPosition||position.requiresAnyPositions||position.requiresOffice);
    if(isPromotion&&!position.elected&&life.career.successfulReviews<2) reasons.push(`Perlu 2 evaluasi kinerja baik berturut-turut (saat ini ${life.career.successfulReviews}/2)`);
    if(position.office && life.office.active) reasons.push("Selesaikan atau lepaskan jabatan saat ini sebelum mencalonkan diri");
    if(position.activeDuty && life.career.activeDuty && life.track!=="military") reasons.push("Sedang menjalani dinas aktif");
    if(position.activeDuty && life.office.active) reasons.push("Akhiri jabatan sipil sebelum mengikuti penerimaan dinas aktif");
    if(position.track==="politics" && position.id!=="party_organizer" && !life.career.partyJoined) reasons.push("Bergabung dengan organisasi/partai terlebih dahulu");
    if(position.maxTerms && (life.terms[position.id]||0)>=position.maxTerms) reasons.push("Batas periode simulasi untuk jabatan ini telah tercapai");
    if(!position.elected && life.career.completed.includes(position.id)) reasons.push("Tahap jabatan ini sudah pernah dicapai");
    return reasons;
  }
  function availablePositions() {
    const life=ensureLife();
    return positions.filter(position=>position.track===life.track && position.id!=="party_organizer" && positionEligibility(position).length===0);
  }
  function positionScore(position,vision) {
    const life=ensureLife(),s=game.state,career=life.career;
    const educationBonus=Math.min(12,life.education.highestRank*3);
    const experienceBonus=Math.min(15,Math.floor(life.career.experienceMonths/24));
    if(executiveCampaignPositions.has(position.id)) {
      const campaignBonus=Math.min(8,Math.floor(String(vision||"").trim().length/35));
      return Math.max(0,Math.min(100,Math.round(8+career.reputation*.16+career.performance*.14+career.skill*.1+s.public*.12+s.political*.1+educationBonus+experienceBonus+campaignBonus)));
    }
    if(position.track==="politics"&&position.appointment) {
      return Math.max(0,Math.min(100,Math.round(career.performance*.35+career.skill*.2+career.reputation*.2+experienceBonus+educationBonus+s.political*.12)));
    }
    if(position.track==="politics"&&position.elected) {
      const partyLeadershipBonus=career.partyRole==="chair"?5:0;
      return Math.max(0,Math.min(100,Math.round(8+career.reputation*.16+career.skill*.12+s.public*.1+s.political*.1+educationBonus+experienceBonus+partyLeadershipBonus)));
    }
    const healthBonus=position.track==="military"?life.health*.1:0;
    return Math.max(0,Math.min(100,Math.round(career.performance*.4+career.skill*.28+career.reputation*.17+experienceBonus+educationBonus+healthBonus)));
  }
  function compensation(position) {
    const salary=Number(position.salary)||0;
    return {basePay:(Number(position.baseSalary)||salary)*1000000,allowance:(Number(position.allowance)||0)*1000000};
  }
  function positionLabel(id) {
    const item=positions.find(position=>position.id===id);
    return item?item.title:id;
  }
  function programScope(program) {
    return program.scope||(regionalProgramIds.has(program.templateId||program.id)?"shared":"national");
  }
  function programDomain(program) {
    return program.domain||programDomains[program.templateId||program.id]||"shared";
  }
  function canImplementPrograms(life) {
    return !!life.office.active&&(life.office.kind==="regional"||life.office.kind==="executive"||(life.office.kind==="national"&&life.office.positionId==="president"));
  }
  function programAuthorized(program,life) {
    if(!life.office.active) return false;
    const scope=programScope(program);
    if(life.office.kind==="national") return life.office.positionId==="president"&&scope!=="regional";
    if(life.office.kind==="regional") return scope!=="national";
    if(life.office.kind==="executive") {
      const portfolio=life.office.portfolio||"coordination";
      return scope!=="regional" && (programDomain(program)===portfolio||programDomain(program)==="shared");
    }
    return false;
  }

  function renderHeader(life) {
    const name=life.profile?life.profile.name:"Perjalanan baru";
    const career=life.office.active?life.office.title:life.career.title;
    const health=Math.max(0,Math.min(100,Math.round(life.health)));
    return `
      <div class="life-hero">
        ${characterPortrait(life.age,life.profile.gender,characterRole(life),name)}
        <div class="life-hero-copy"><span class="eyebrow">KEHIDUPAN • KARIER • MASA DEPAN</span><h2>${escapeHtml(name)}</h2><p>${escapeHtml(career)} <span>•</span> ${life.age} tahun <span>•</span> ${monthNames[game.state.month]} ${game.state.year}</p></div>
      </div>
      <div class="life-stat-grid">
        <article><span>Usia</span><strong>${life.age} <small>tahun</small></strong></article>
        <article><span>Uang pribadi</span><strong>${formatMoney(life.cash)}</strong></article>
        <article><span>Kekayaan bersih</span><strong>${formatMoney(netWorth())}</strong></article>
        <article><span>Jabatan</span><strong>${escapeHtml(life.office.active?life.office.title:life.career.title)}</strong></article>
        <article class="life-health-stat"><span>Kesehatan</span><strong>${health} <small>/ 100</small></strong><div class="life-progress life-health-meter" role="meter" aria-label="Kesehatan pemain" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${health}"><span style="width:${health}%"></span></div></article>
      </div>`;
  }
  function renderHome(life) {
    const state=game.state;
    const name=life.profile?life.profile.name:"Perjalanan baru";
    const career=life.office.active?life.office.title:life.career.title;
    const location=life.profile?(life.profile.placement||life.profile.region):"Wilayah belum dipilih";
    const health=Math.max(0,Math.min(100,Math.round(life.health)));
    const income=totalIncome();
    const familySupport=monthlyParentSupport(life);
    const kipSupport=monthlyKipAllowance(life);
    const lifestyle=lifestyles.find(item=>item.id===life.lifestyle)||lifestyles[0];
    const childExpenses=childCost(life);
    const assetMaintenance=life.assets.reduce((sum,item)=>sum+(item.category==="Kendaraan"?250000:item.category==="Properti"?400000:0),0);
    const educationCost=(life.education.enrolled?750000:0)+childExpenses;
    const incomeLines=[
      ["Penghasilan karier",life.career.salary],
      ["Tunjangan jabatan",life.office.active?(life.office.basePay+life.office.allowance):0],
      ["Laba usaha",life.business?life.business.monthlyProfit*1000000:0],
      ["Kontribusi pasangan",monthlyPartnerContribution(life)],
      ["Uang bulanan orang tua",familySupport],
      ["Bantuan biaya hidup KIP-K",kipSupport]
    ];
    const expenseLines=[
      ["Pajak penghasilan",income*.1],
      ["Gaya hidup",lifestyle.cost*1000000],
      ["Pendidikan & keluarga",educationCost],
      ["Perawatan aset",assetMaintenance]
    ];
    const totalIncomeWithSupport=income+monthlyPartnerContribution(life)+familySupport+kipSupport;
    const totalExpenses=expenseLines.reduce((sum,[,amount])=>sum+amount,0);
    const assetValue=life.assets.reduce((sum,item)=>sum+(Number(item.value)||0),0)+(life.business?(Number(life.business.capital)||0):0);
    const actionsTaken=life.actions.length;
    const recentNews=state.news[0];
    const earnedDegrees=life.education.degreesEarned.map(item=>`<span class="degree-chip"><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.major)}</small></span>`).join("");
    const studyingDegree=life.education.enrolled?`<span class="degree-chip degree-in-progress"><strong>Mahasiswa ${escapeHtml((degrees.find(item=>item.id===life.education.degree)||degrees[0]).name)}</strong><small>${escapeHtml(life.education.major)} • masih ditempuh</small></span>`:"";
    const history=life.career.history.slice().reverse().slice(0,5);
    const historyRows=history.map(item=>{
      const [year,month]=String(item.date||"").split("-").map(Number);
      const date=Number.isInteger(year)&&Number.isInteger(month)&&month>=0&&month<12?`${monthNames[month]} ${year}`:"Catatan perjalanan";
      return `<article class="home-chronicle-item"><span class="home-chronicle-mark"></span><div><small>${escapeHtml(date)}</small><strong>${escapeHtml(item.title||"Peristiwa karier")}</strong></div></article>`;
    }).join("");
    const mission=life.track?`Mengembangkan perjalanan pada jalur ${trackName(life.track)}.`:life.profile?"Pilih jalur karier untuk menentukan langkah berikutnya.":"Mulai dengan membuat profil pemain.";
    return `
      <div class="home-dashboard">
        <section class="home-profile-panel">
          <div class="home-profile-person">
            ${characterPortrait(life.age,life.profile?life.profile.gender:"",characterRole(life),name)}
            <div><span class="eyebrow">KEHIDUPAN • KARIER • MASA DEPAN</span>
            <h2>${escapeHtml(name)}</h2>
            <p>${escapeHtml(career)} <span>•</span> ${life.age} tahun <span>•</span> ${escapeHtml(location)}</p></div>
          </div>
          <div class="home-period">
            <strong>${monthNames[state.month]} ${state.year}</strong>
            <span>${actionsTaken} aksi perjalanan tercatat bulan ini</span>
          </div>
        </section>
        <section class="home-education-panel"><div><span class="eyebrow">PENDIDIKAN &amp; GELAR</span><strong>${life.education.degreesEarned.length?`${life.education.degreesEarned.length} gelar diperoleh`:"Riwayat gelar"}</strong></div><div class="degree-chip-list">${earnedDegrees||""}${studyingDegree}${!earnedDegrees&&!studyingDegree?`<span class="home-empty-note">Belum ada gelar perguruan tinggi yang tercatat.</span>`:""}</div></section>

        <section class="home-status-panel">
          <div><span class="eyebrow">STATUS KARAKTER</span><strong>${escapeHtml(characterStatus(life))}</strong><p>${escapeHtml(statusDetails(life))}</p></div>
          <div class="generation-chip"><span>Generasi</span><strong>${life.generation}</strong></div>
        </section>
        ${life.age>=75?`<div class="life-alert">Risiko kematian bulanan simulasi: ${Math.round(monthlyDeathRisk(life.age,life.health)*1000)/10}% • dipengaruhi usia dan kesehatan. Pastikan data anak dan keluarga tersimpan.</div>`:""}
        ${life.generationReport?`<section class="home-generation-report"><span class="eyebrow">RINGKASAN PERGANTIAN GENERASI</span><p>${escapeHtml(life.generationReport.message)}</p></section>`:""}

        <section class="home-overview-grid">
          <article class="home-panel home-balance-panel">
            <div class="home-panel-heading"><div><span class="eyebrow">SALDO PRIBADI</span><h3>${formatMoney(life.cash)}</h3></div><div class="home-asset-summary">Aset <strong>${formatMoney(assetValue)}</strong><br>Utang <strong>${formatMoney(life.debt)}</strong></div></div>
            <div class="home-personal-stats">
              <div><span>Kesehatan</span><strong>${health}/100</strong><div class="life-progress" role="meter" aria-label="Kesehatan pemain" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${health}"><span style="width:${health}%"></span></div></div>
              <div><span>Kekayaan bersih</span><strong>${formatMoney(netWorth())}</strong><small>Saldo + aset − utang</small></div>
            </div>
            <div class="home-monthly-totals">
              <div><span>Pemasukan/bulan</span><strong>${formatMoney(totalIncomeWithSupport)}</strong></div>
              <div><span>Pengeluaran/bulan</span><strong>${formatMoney(totalExpenses)}</strong></div>
            </div>
          </article>

          <article class="home-panel home-finance-panel">
            <div class="home-panel-heading"><div><span class="eyebrow">RINCIAN KEUANGAN</span><h3>Perkiraan 1 bulan</h3></div><button type="button" class="home-link-button" data-home-view="life">Keuangan & aset →</button></div>
            <div class="home-finance-columns">
              <div><h4>Pemasukan</h4>${incomeLines.map(([label,amount])=>`<div class="home-finance-line"><span>${label}</span><strong>${formatMoney(amount)}</strong></div>`).join("")}</div>
              <div><h4>Pengeluaran</h4>${expenseLines.map(([label,amount])=>`<div class="home-finance-line"><span>${label}</span><strong>${formatMoney(amount)}</strong></div>`).join("")}</div>
            </div>
            <p class="home-disclaimer">Perkiraan simulasi; biaya semester dan perubahan aset dicatat saat waktu berjalan.</p>
          </article>
        </section>

        <section class="home-highlight-grid">
          <article class="home-panel home-summary-panel">
            <span class="eyebrow">RINGKASAN TERKINI</span>
            <p>${recentNews?`<strong>${escapeHtml(recentNews.title)}</strong><br>${escapeHtml(recentNews.text)}`:"Belum ada ringkasan. Lanjutkan waktu untuk menjalankan simulasi."}</p>
          </article>
          <article class="home-panel home-mission-panel">
            <span class="eyebrow">FOKUS PERJALANAN</span>
            <p>${escapeHtml(mission)}</p>
            <button type="button" class="home-link-button" data-home-view="life">Buka perjalanan hidup →</button>
          </article>
        </section>

        <section class="home-chronicle-section">
          <div class="home-chronicle-heading"><h3>Catatan hidup</h3><span>Kronologis perjalanan karier</span></div>
          <div class="home-chronicle-list">${historyRows||`<p class="home-empty-note">${life.profile?"Belum ada catatan karier. Tentukan jalur di menu Perjalanan.":"Buat profil terlebih dahulu untuk memulai catatan hidup."}</p>`}</div>
        </section>
      </div>`;
  }
  function currentPartner(life) {
    return life.family.friends.find(friend=>friend.id===life.family.partnerId&&friend.alive)||null;
  }
  function relationshipScore(life) {
    const friends=life.family.friends.filter(friend=>friend.alive);
    return friends.length?Math.round(friends.reduce((sum,friend)=>sum+friend.bond,0)/friends.length):0;
  }
  function conceptionChance(life,partner) {
    const agePenalty=Math.max(0,life.age-30)*.012+Math.max(0,partner.age-30)*.012;
    const healthBonus=(life.health+partner.careerReputation-100)*.001;
    return Math.max(.05,Math.min(.45,.28+((partner.bond-50)*.002)+healthBonus-agePenalty));
  }
  function renderFamily(life) {
    const children=life.family.children.filter(child=>child.alive);
    const partner=currentPartner(life);
    const childRows=children.map(child=>{
      const current=child.office.active?child.office.title:child.education.enrolled?`Mahasiswa ${child.education.degree.toUpperCase()}`:child.business?`Pengusaha • ${child.business.name}`:child.career.title||childSchoolStage(child.age);
      const education=child.age<18?child.education.stage:child.education.enrolled?`${child.education.degree.toUpperCase()} • ${child.education.major}`:"Pendidikan tercatat";
      return `<article class="family-member-card">
        <div class="family-member-heading"><div class="family-member-identity">${characterPortrait(child.age,child.gender,"child",child.name)}<div><span class="eyebrow">${child.age<18?"ANAK • DI BAWAH 18":"ANAK • DEWASA"}</span><h4>${escapeHtml(child.name)}</h4></div></div><span class="sim-badge">${child.age} TAHUN</span></div>
        <div class="family-member-details"><div><small>Tanggal lahir</small><strong>${escapeHtml(formatDate(child.birthDate))}</strong></div><div><small>Pendidikan</small><strong>${escapeHtml(education)}</strong></div><div><small>Status</small><strong>${escapeHtml(current)}</strong></div><div><small>Kepribadian</small><strong>${escapeHtml(child.personality)}</strong></div></div>
        <div class="family-health-row"><span>Kesehatan ${Math.round(child.health)}/100</span><div class="life-progress" role="meter" aria-label="Kesehatan ${escapeHtml(child.name)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(child.health)}"><span style="width:${Math.round(child.health)}%"></span></div><span>Hubungan ${Math.round(child.relationship)}/100</span></div>
        ${child.inheritance?`<p class="life-inline-note">Bagian warisan tercatat: ${formatMoney(child.inheritance.netValue)} bersih • ${Math.round(child.inheritance.percent*100)}% dari harta warisan keluarga.</p>`:""}
        <button class="life-secondary" type="button" data-child-bond="${escapeHtml(child.id)}">Luangkan waktu bersama</button>
      </article>`;
    }).join("");
    const relationshipRows=life.family.friends.filter(friend=>friend.alive).map(friend=>{
      const status=friend.relationshipStatus==="married"?"Pasangan":friend.relationshipStatus==="dating"?"Sedang dekat":"Teman";
      const isPartner=friend.id===life.family.partnerId;
      return `<article class="relationship-card">
        <div class="relationship-person">${characterPortrait(friend.age,"",friend.id===life.family.partnerId?"friend":"friend",friend.name)}<div><span class="eyebrow">${status.toUpperCase()}</span><strong>${escapeHtml(friend.name)}</strong><small>${escapeHtml(friend.occupation)} • ${friend.age} tahun • ${escapeHtml(friend.region)}</small></div></div>
        <div class="relationship-score"><span>Ikatan ${Math.round(friend.bond)}/100</span><div class="life-progress"><span style="width:${Math.round(friend.bond)}%"></span></div><small>${escapeHtml(friend.recentChange||friend.personality)}</small></div>
        <div class="relationship-actions">
          <button class="life-secondary" type="button" data-friend-contact="${escapeHtml(friend.id)}">Hubungi</button>
          ${!partner&&!isPartner?`<button class="life-secondary" type="button" data-friend-date="${escapeHtml(friend.id)}" ${friend.bond<35||life.age<18?"disabled":""}>Ajak lebih dekat</button>`:""}
        </div>
      </article>`;
    }).join("");
    let partnership;
    if(partner&&life.family.marriedAt) {
      const chance=Math.round(conceptionChance(life,partner)*100);
      partnership=`<div class="partnership-summary"><div><span class="eyebrow">PASANGAN HIDUP</span><h4>${escapeHtml(partner.name)}</h4><p>Menikah sejak ${escapeHtml(formatMonthStamp(life.family.marriedAt))} • Ikatan ${Math.round(partner.bond)}/100</p><small>${escapeHtml(partner.occupation)} • ${escapeHtml(partner.region)} • aktivitas karier NPC terus berjalan</small></div>
        <div class="partnership-actions">${life.family.pregnancy?`<span class="sim-badge">KEHAMILAN • ${Math.max(0,life.family.pregnancy.dueMonth-monthOrdinal())} BULAN MENUJU KELAHIRAN</span>`:`<button class="life-primary" type="button" data-conceive ${life.age<18||life.cash<300000?"disabled":""}>Mencoba memiliki anak <span>→</span></button><small>Peluang simulasi bulan ini: ${chance}% • hasil tidak dijamin</small>`}</div></div>`;
    } else if(partner) {
      partnership=`<div class="partnership-summary"><div><span class="eyebrow">HUBUNGAN</span><h4>${escapeHtml(partner.name)}</h4><p>Hubungan mulai terjalin • Ikatan ${Math.round(partner.bond)}/100</p><small>${escapeHtml(partner.occupation)} • ${escapeHtml(partner.region)}</small></div><button class="life-primary" type="button" data-propose ${partner.bond<50?"disabled":""}>Melamar pasangan <span>→</span></button></div>`;
    } else {
      partnership=`<div class="life-inline-note">Hubungan tumbuh dari pertemanan dan kepercayaan. Kenalan dapat berkembang menjadi pasangan; pernikahan dan keputusan keluarga memerlukan persetujuan NPC.</div>`;
    }
    const siblingRows=life.family.siblings.map(sibling=>`<div class="family-sibling-row"><strong>${escapeHtml(sibling.name)}</strong><span>${sibling.age} tahun • ${escapeHtml(sibling.career.title||childSchoolStage(sibling.age))}</span><small>Bagian warisan ${sibling.inheritance?formatMoney(sibling.inheritance.netValue):"tercatat pada generasi sebelumnya"}</small></div>`).join("");
    const history=life.family.history.slice().reverse().slice(0,5).map(item=>`<div class="family-sibling-row"><strong>${escapeHtml(item.name)}</strong><span>${item.age} tahun • ${escapeHtml(item.title)}</span><small>${escapeHtml(item.date)} • ${item.childCount} anak berhak menerima bagian yang sama</small></div>`).join("");
    return `<div class="life-panel">
      <div class="life-panel-heading"><div><span class="eyebrow">KELUARGA &amp; HUBUNGAN</span><h3>Orang tua, anak, dan generasi</h3></div><span class="sim-badge">GENERASI ${life.generation}</span></div>
      <div class="family-parent-summary"><div><span class="eyebrow">ORANG TUA</span><strong>${escapeHtml(life.profile.parents||"Data keluarga tersimpan")}</strong><small>${escapeHtml(life.profile.home||"Tempat tinggal keluarga")}</small></div>${life.profile.parentsAlive===false?`<div><span>Status</span><strong>Telah wafat</strong></div>`:`<div><span>Hubungan</span><strong>${Math.round(life.profile.parentRelationship||0)}/100</strong></div><div><span>Kesejahteraan</span><strong>${Math.round(life.profile.parentWellbeing||0)}/100</strong></div>`}<div><span>Reputasi keluarga</span><strong>${Math.round(life.family.reputation)}/100</strong></div></div>
      ${life.generationReport?`<div class="home-generation-report"><span class="eyebrow">RINGKASAN GENERASI SEBELUMNYA</span><p>${escapeHtml(life.generationReport.message)}</p><small>${escapeHtml(life.generationReport.inheritanceText||"")}</small></div>`:""}
      <div class="family-section-heading"><div><span class="eyebrow">JEJARING SOSIAL</span><h4>Teman, relasi, dan pasangan</h4></div><span class="sim-badge">RATA-RATA IKATAN ${relationshipScore(life)}/100</span></div>
      <p class="life-intro">Teman dan kolega menjalani kehidupan serta kariernya sendiri. Relasi yang terawat membuka rekomendasi, pengalaman, dan peluang karier; hubungan pasangan berkembang lewat interaksi berulang.</p>
      ${partnership}
      <div class="relationship-grid">${relationshipRows||`<p class="home-empty-note">Jejaring baru akan terbentuk sepanjang perjalanan.</p>`}</div>
      <div class="family-section-heading"><div><span class="eyebrow">KETURUNAN</span><h4>Anak kandung (${children.length})</h4></div><span class="family-cost-note">Biaya keluarga ${formatMoney(childCost(life))}/bulan</span></div>
      <div class="family-member-grid">${childRows||`<p class="home-empty-note">${life.family.pregnancy?"Keluarga sedang menantikan kelahiran; anak akan tercatat otomatis setelah masa kehamilan simulasi.":"Anak hanya dapat hadir setelah pasangan menikah dan upaya memiliki anak berhasil. Tanggal lahir dibuat oleh simulasi."}</p>`}</div>
      ${siblingRows?`<div class="milestone-list"><div class="life-panel-heading"><div><span class="eyebrow">SAUDARA</span><h4>Keluarga besar</h4></div></div>${siblingRows}</div>`:""}
      ${history?`<div class="milestone-list"><div class="life-panel-heading"><div><span class="eyebrow">RIWAYAT GENERASI</span><h4>Warisan keluarga</h4></div></div>${history}</div>`:""}
      <p class="life-footnote">Saat karakter meninggal, seluruh anak yang masih hidup memperoleh bagian sama atas saldo, nilai aset, usaha, reputasi keluarga, dan kewajiban simulasi. Jabatan orang tua tidak diwariskan.</p>
    </div>`;
  }
  function renderFinance(life) {
    const income=totalIncome(),partnerIncome=monthlyPartnerContribution(life),support=monthlyParentSupport(life),kip=monthlyKipAllowance(life);
    const lifestyle=lifestyles.find(item=>item.id===life.lifestyle)||lifestyles[0];
    const parent=life.profile;
    return `<div class="life-panel">
      <div class="life-panel-heading"><div><span class="eyebrow">KEUANGAN PRIBADI</span><h3>Arus kas dan kewajiban</h3></div><span class="sim-badge">SIMULASI</span></div>
      <div class="wealth-grid"><article><span>Saldo</span><strong>${formatMoney(life.cash)}</strong><small>Saldo pribadi saat ini</small></article><article><span>Pemasukan/bulan</span><strong>${formatMoney(income+partnerIncome+support+kip)}</strong><small>Karier, pasangan, keluarga dan KIP-K</small></article><article><span>Utang</span><strong>${formatMoney(life.debt)}</strong><small>Kewajiban tercatat</small></article><article><span>Kekayaan bersih</span><strong>${formatMoney(netWorth())}</strong><small>Saldo + aset − utang</small></article></div>
      <div class="salary-breakdown">${[["Penghasilan karier dan jabatan",income],["Kontribusi pasangan",partnerIncome],["Uang bulanan orang tua",support],["Bantuan biaya hidup KIP-K",kip],["Gaya hidup",lifestyle.cost*1000000],["Biaya pendidikan",life.education.enrolled?750000:0],["Biaya keluarga",childCost(life)],["Pajak penghasilan simulasi",income*.1]].map(([label,value])=>`<div><span>${label}</span><b>${formatMoney(value)}</b></div>`).join("")}</div>
      <section class="parent-support-card"><div class="life-panel-heading"><div><span class="eyebrow">DUKUNGAN KELUARGA</span><h4>Bantu orang tua</h4></div><span class="sim-badge">${parent.parentSupportActive?"DUKUNGAN AKTIF":"MANDIRI"}</span></div>
        <p class="life-inline-note">${parent.parentsAlive===false?"Orang tua telah wafat; dukungan rutin dan aksi bantuan sudah tidak tersedia.":parent.parentSupportActive?`Orang tua memberi ${formatMoney(parent.parentMonthlySupport)} per bulan; dukungan rutin berhenti saat karakter mulai bekerja.`:`Dukungan rutin orang tua sudah berhenti${parent.parentSupportStoppedAt?` sejak ${escapeHtml(formatMonthStamp(parent.parentSupportStoppedAt))}`:""}. Bantuan satu kali masih tersedia.`}</p>
        ${parent.parentsAlive===false?"":`<div class="parent-wellbeing-grid"><div><span>Kesejahteraan orang tua</span><strong>${Math.round(parent.parentWellbeing)}/100</strong><div class="life-progress"><span style="width:${Math.round(parent.parentWellbeing)}%"></span></div></div><div><span>Hubungan keluarga</span><strong>${Math.round(parent.parentRelationship)}/100</strong><div class="life-progress"><span style="width:${Math.round(parent.parentRelationship)}%"></span></div></div></div>
        <form class="life-form compact-form" data-form="parent-help"><label>Bantuan satu kali<select name="amount"><option value="250000">Rp 250.000</option><option value="500000">Rp 500.000</option><option value="1000000">Rp 1 juta</option><option value="2000000">Rp 2 juta</option></select></label><button class="life-secondary" type="submit" ${life.cash<250000?"disabled":""}>Kirim bantuan</button></form>`}
      </section>
      <div class="life-panel-heading"><div><span class="eyebrow">ANGGARAN BULANAN</span><h4>Gaya hidup</h4></div></div>
      <div class="lifestyle-grid">${lifestyles.map(item=>`<button class="lifestyle-card ${life.lifestyle===item.id?"selected":""}" data-lifestyle="${item.id}"><strong>${item.name}</strong><span>${formatMoney(item.cost*1000000)}/bulan</span><small>${item.detail}</small></button>`).join("")}</div>
      <div class="life-inline-form"><form class="life-form compact-form" data-form="loan"><label>Pinjaman simulasi (Rp juta)<input name="amount" type="number" min="1" max="500" step="1" required></label><button class="life-secondary" type="submit">Ajukan pinjaman</button></form><button class="life-secondary" data-action="repay">Bayar cicilan pokok</button></div>
      <p class="life-footnote">Nilai penghasilan, pajak, bunga dan biaya hidup adalah angka simulasi, bukan nasihat keuangan.</p>
    </div>`;
  }
  function renderProperty(life) {
    return `<div class="life-panel">
      <div class="life-panel-heading"><div><span class="eyebrow">PROPERTI &amp; KENDARAAN</span><h3>Aset pribadi</h3></div><span class="sim-badge">${life.assets.length} ASET</span></div>
      <p class="life-intro">Aset pribadi tersimpan terpisah dari fasilitas jabatan. Nilainya bergerak mengikuti asumsi simulasi; jual aset untuk mendapatkan saldo.</p>
      <div class="asset-shop">${market.map(item=>`<article class="asset-card">${scene(item.art,item.name)}<div><span class="eyebrow">${item.category.toUpperCase()}</span><strong>${item.name}</strong><small>${item.description}</small><b>${formatMoney(item.price*1000000)}</b><button class="life-secondary" data-buy="${item.id}">Beli dari uang tunai</button><button class="life-secondary" data-buy-bank="${item.id}" ${life.phone.bankBalance<item.price*1000000?"disabled":""}>Bayar dari bank</button></div></article>`).join("")}</div>
      <div class="asset-inventory"><div class="life-panel-heading"><div><span class="eyebrow">DIMILIKI</span><h4>Daftar aset dan bagian warisan</h4></div></div>
        ${life.assets.length?life.assets.map((item,index)=>`<div class="asset-row">${scene(item.art,item.name)}<div><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.category)} • Nilai kini ${formatMoney(item.value)}${item.inheritanceShare?` • Bagian warisan ${Math.round(item.inheritanceShare*100)}%`:""}</small></div><button class="life-secondary" data-sell="${index}">Jual</button></div>`).join(""):`<p class="life-inline-note">Belum ada aset pribadi.</p>`}
      </div>
      ${life.office.active?`<div class="office-facilities"><strong>Fasilitas jabatan</strong><div class="facility-list">${life.office.facilities.map(item=>`<span>${escapeHtml(item)}</span>`).join("")}</div><p class="life-footnote">Fasilitas negara tidak dapat diwariskan dan tidak dihitung sebagai milik pribadi.</p></div>`:""}
    </div>`;
  }
  function recordBankTransaction(life,label,amount) {
    life.phone.transactions.push({label,amount,date:stamp()});
    life.phone.transactions=life.phone.transactions.slice(-40);
  }
  function renderPhone(life) {
    const phone=life.phone,transactions=phone.transactions.slice().reverse().slice(0,8);
    const ledger=transactions.map(item=>`<div class="phone-transaction"><div><strong>${escapeHtml(item.label)}</strong><small>${escapeHtml(formatMonthStamp(item.date))}</small></div><b class="${item.amount>=0?"credit":"debit"}">${item.amount>0?"+":""}${formatMoney(item.amount)}</b></div>`).join("");
    const recipients=[...(life.profile.parentsAlive!==false?[{value:"parent",name:"Orang tua"}]:[]),...life.family.friends.filter(friend=>friend.alive).map(friend=>({value:friend.id,name:friend.name}))];
    const recipientOptions=recipients.map(item=>`<option value="${escapeHtml(item.value)}">${escapeHtml(item.name)}</option>`).join("");
    const maxBet=Math.min(phone.bankBalance,Math.max(10000,Math.floor(Math.max(0,netWorth())*.05)));
    let appContent="";
    if(phone.activeApp==="home") {
      appContent=`<div class="phone-home-balance"><span>Uang tunai</span><strong>${formatMoney(life.cash)}</strong><span>Saldo Bank Nusantara</span><strong>${formatMoney(phone.bankBalance)}</strong></div>
        <div class="phone-app-grid">
          <button type="button" class="phone-app-icon app-bank" data-phone-open="bank"><span>Rp</span><strong>Bank</strong><small>Tabungan &amp; transfer</small></button>
          <button type="button" class="phone-app-icon app-games" data-phone-open="games"><span>?</span><strong>Judi online</strong><small>Simulasi uang game</small></button>
        </div>
        <p class="life-footnote">Ponsel dan seluruh transaksi hanya berada di dalam simulasi. Tidak terhubung ke bank, jaringan pembayaran, atau uang sungguhan.</p>`;
    } else if(phone.activeApp==="bank") {
      appContent=`<div class="phone-app-heading"><button type="button" data-phone-home aria-label="Kembali ke layar utama ponsel">←</button><div><span class="eyebrow">APLIKASI KEUANGAN</span><h3>Bank Nusantara</h3></div></div>
        <div class="phone-account-card"><span>Saldo rekening simulasi</span><strong>${formatMoney(phone.bankBalance)}</strong><small>Dompet tunai pemain: ${formatMoney(life.cash)}</small></div>
        <div class="phone-forms">
          <form class="life-form compact-form" data-form="bank-deposit"><label>Setor dari uang tunai<input name="amount" type="number" min="10000" max="${Math.floor(life.cash)}" step="10000" required ${life.cash<10000?"disabled":""}></label><button class="life-secondary" type="submit" ${life.cash<10000?"disabled":""}>Setor</button></form>
          <form class="life-form compact-form" data-form="bank-withdraw"><label>Tarik ke uang tunai<input name="amount" type="number" min="10000" max="${Math.floor(phone.bankBalance)}" step="10000" required ${phone.bankBalance<10000?"disabled":""}></label><button class="life-secondary" type="submit" ${phone.bankBalance<10000?"disabled":""}>Tarik</button></form>
          <form class="life-form phone-transfer-form" data-form="bank-transfer"><label>Transfer kepada<select name="recipient" ${recipients.length?"":"disabled"}>${recipientOptions||`<option value="">Belum ada penerima</option>`}</select></label><label>Jumlah transfer<input name="amount" type="number" min="10000" max="${Math.floor(phone.bankBalance)}" step="10000" required ${phone.bankBalance<10000?"disabled":""}></label><button class="life-secondary" type="submit" ${phone.bankBalance<10000||phone.transfersThisMonth>=3?"disabled":""}>Transfer (${Math.max(0,3-phone.transfersThisMonth)} kali tersisa bulan ini)</button></form>
        </div>
        <section class="phone-ledger"><div class="life-panel-heading"><div><span class="eyebrow">RIWAYAT</span><h4>Transaksi terakhir</h4></div></div>${ledger||`<p class="life-inline-note">Belum ada transaksi rekening.</p>`}</section>
        <p class="life-footnote">Transfer keluar bersumber dari saldo bank. Kirim ke orang tua menggunakan satu aksi keluarga; transfer ke teman meningkatkan ikatan secara kecil.</p>`;
    } else {
      const lastGame=phone.gamblingHistory[phone.gamblingHistory.length-1];
      appContent=`<div class="phone-app-heading"><button type="button" data-phone-home aria-label="Kembali ke layar utama ponsel">←</button><div><span class="eyebrow">PERMAINAN BERISIKO</span><h3>Judi Online • Simulasi</h3></div></div>
        <div class="phone-gamble-card"><span class="eyebrow">SALDO REKENING</span><strong>${formatMoney(phone.bankBalance)}</strong><p>Taruhan memakai uang simulasi di rekening. Peluang menang 25%; hadiah kotor 3× taruhan saat menang (nilai harapan kembali 75%). Hasil bisa kalah.</p>
        <form class="life-form" data-form="phone-gamble"><label>Taruhan (maksimal ${formatMoney(maxBet)})<input name="stake" type="number" min="10000" max="${Math.floor(maxBet)}" step="10000" required ${maxBet<10000||phone.lastBetMonth===stamp()?"disabled":""}></label><button class="life-primary" type="submit" ${maxBet<10000||phone.lastBetMonth===stamp()?"disabled":""}>${phone.lastBetMonth===stamp()?"Sudah bermain bulan ini":"Pasang taruhan"}</button></form>
        ${lastGame?`<p class="phone-last-game">Hasil terakhir: ${lastGame.won?"MENANG":"KALAH"} • ${lastGame.net>0?"+":""}${formatMoney(lastGame.net)} • ${escapeHtml(formatMonthStamp(lastGame.date))}</p>`:""}</div>
        <p class="phone-warning">Judi online ilegal dan berisiko merugikan. Ini hanya permainan fiktif tanpa uang sungguhan, tanpa pembayaran, dan dibatasi satu taruhan per bulan serta maksimal 5% kekayaan bersih.</p>
        <section class="phone-ledger"><div class="life-panel-heading"><div><span class="eyebrow">RIWAYAT PERMAINAN</span><h4>Menang dan kalah tercatat</h4></div></div>${phone.gamblingHistory.slice().reverse().slice(0,8).map(item=>`<div class="phone-transaction"><div><strong>${item.won?"Menang":"Kalah"}</strong><small>${escapeHtml(formatMonthStamp(item.date))} • taruhan ${formatMoney(item.stake)}</small></div><b class="${item.net>=0?"credit":"debit"}">${item.net>0?"+":""}${formatMoney(item.net)}</b></div>`).join("")||`<p class="life-inline-note">Belum ada hasil permainan.</p>`}</section>`;
    }
    return `<div class="life-panel phone-panel"><div class="life-panel-heading"><div><span class="eyebrow">PERANGKAT PRIBADI</span><h3>Ponsel ${escapeHtml(life.profile.name)}</h3></div><span class="sim-badge">${monthNames[game.state.month]} ${game.state.year}</span></div><div class="phone-device"><div class="phone-camera"></div><div class="phone-screen">${appContent}</div></div></div>`;
  }
  function renderCalendar(life) {
    const current=game.state;
    const birth=parseBirthDate(life.profile.birthDate);
    const birthdayMonth=birth?birth.getMonth():-1;
    const months=monthNames.map((name,index)=>`<div class="calendar-month ${index===current.month?"current":index===birthdayMonth?"birthday":""}"><span>${name.slice(0,3)}</span><small>${index===current.month?"Sekarang":index===birthdayMonth?"Ulang tahun":" "}</small></div>`).join("");
    const upcoming=life.family.children.filter(child=>child.alive&&parseBirthDate(child.birthDate).getMonth()===current.month).map(child=>`${escapeHtml(child.name)} • ulang tahun ke-${child.age+1}`).join(" • ");
    const birthdays=birthdayMonth===current.month?`Ulang tahun ${escapeHtml(life.profile.name)} berlangsung pada bulan ini.`:`Ulang tahun berikutnya pada ${monthNames[birthdayMonth]}.`;
    return `<div class="life-panel"><div class="life-panel-heading"><div><span class="eyebrow">KALENDER KEHIDUPAN</span><h3>${monthNames[current.month]} ${current.year}</h3></div><span class="sim-badge">USIA ${life.age}</span></div>
      <div class="calendar-year-grid">${months}</div><div class="calendar-event-card"><span class="eyebrow">ULANG TAHUN &amp; PERISTIWA</span><strong>${birthdays}</strong><p>${upcoming?`Ulang tahun keluarga bulan ini: ${upcoming}.`:"Tidak ada ulang tahun anak bulan ini."}</p><small>Usia karakter dihitung berdasarkan tanggal lahir dan kalender simulasi.</small></div>
      <div class="study-actions"><button class="life-primary" type="button" data-time-advance>Lanjutkan satu bulan <span>→</span></button><span class="life-inline-note">Peristiwa, keuangan, usia, dan karier anak diperbarui setiap bulan.</span></div>
    </div>`;
  }
  function renderNews(life) {
    const world=game.state.news.map(item=>`<article class="news-story"><span class="eyebrow">${escapeHtml(item.tag)} • ${escapeHtml(item.time)}</span><h4>${escapeHtml(item.title)}</h4><p>${escapeHtml(item.text)}</p></article>`).join("");
    const personal=life.chronicle.slice().reverse().map(item=>`<article class="news-story"><span class="eyebrow">${escapeHtml(item.tag)} • ${escapeHtml(formatMonthStamp(item.date))}</span><h4>${escapeHtml(item.title)}</h4><p>${escapeHtml(item.text)}</p></article>`).join("");
    return `<div class="life-panel"><div class="life-panel-heading"><div><span class="eyebrow">BERITA &amp; PERISTIWA</span><h3>Catatan simulasi</h3></div><span class="sim-badge">TERBARU</span></div>
      <div class="news-story-grid"><section><div class="life-panel-heading"><h4>Berita nasional</h4></div>${world||`<p class="home-empty-note">Belum ada berita nasional.</p>`}</section><section><div class="life-panel-heading"><h4>Riwayat pribadi</h4></div>${personal||`<p class="home-empty-note">Peristiwa pribadi akan dicatat di sini.</p>`}</section></div></div>`;
  }
  function renderMap(life) {
    const regions=[
      ["Sumatra","Medan","Palembang"],["Jawa","Jakarta","Yogyakarta"],["Bali & Nusa Tenggara","Denpasar","Kupang"],
      ["Kalimantan","Balikpapan","Pontianak"],["Sulawesi","Makassar","Manado"],["Maluku & Papua","Ambon","Jayapura"]
    ];
    return `<div class="life-panel"><div class="life-panel-heading"><div><span class="eyebrow">PETA INDONESIA</span><h3>Wilayah perjalanan simulasi</h3></div><span class="sim-badge">${escapeHtml(life.profile.placement||life.profile.region)}</span></div>
      <p class="life-intro">Pilih wilayah penempatan untuk memperbarui lokasi karakter. Perjalanan antardaerah memerlukan biaya simulasi dan dapat dilakukan satu kali per bulan.</p>
      <div class="region-map" role="group" aria-label="Wilayah Indonesia">${regions.map(([region,...cities],index)=>`<article class="region-card region-${index}"><span class="eyebrow">WILAYAH ${String(index+1).padStart(2,"0")}</span><h4>${region}</h4><div>${cities.map(city=>`<button class="life-secondary" type="button" data-region="${city}" ${life.profile.placement===city?"disabled":""}>${city}</button>`).join("")}</div></article>`).join("")}</div>
      <p class="life-footnote">Peta wilayah ini adalah representasi lokasi untuk gameplay, bukan peta batas administratif resmi. Biaya pindah/penugasan simulasi: Rp 500.000.</p></div>`;
  }
  function renderActivities(life) {
    const history=life.career.history.slice().reverse().slice(0,8).map(item=>`<div class="activity-row"><span class="home-chronicle-mark"></span><div><strong>${escapeHtml(item.title||"Peristiwa karier")}</strong><small>${escapeHtml(formatMonthStamp(item.date))}</small></div></div>`).join("");
    const actions=life.actions.slice().reverse().slice(0,8).map(item=>`<div class="activity-row"><span class="home-chronicle-mark"></span><div><strong>${escapeHtml(item.split(":").slice(1).join(":")||"Aktivitas")}</strong><small>${escapeHtml(formatMonthStamp(item.split(":")[0]))}</small></div></div>`).join("");
    return `<div class="life-panel"><div class="life-panel-heading"><div><span class="eyebrow">AKTIVITAS</span><h3>Agenda dan kemajuan</h3></div><span class="sim-badge">${monthNames[game.state.month]} ${game.state.year}</span></div>
      <div class="activity-columns"><section><div class="life-panel-heading"><h4>Karier &amp; pendidikan</h4></div>${history||`<p class="home-empty-note">Belum ada aktivitas karier.</p>`}</section><section><div class="life-panel-heading"><h4>Aksi bulan berjalan</h4></div>${actions||`<p class="home-empty-note">Belum ada aksi bulan ini.</p>`}</section></div>
      <div class="study-actions"><button class="life-secondary" type="button" data-goto-view="life">Buka profil &amp; karier</button><button class="life-secondary" type="button" data-goto-view="family">Buka keluarga</button><button class="life-secondary" type="button" data-goto-view="calendar">Buka kalender</button></div>
    </div>`;
  }
  function renderSettings() {
    return `<div class="life-panel"><div class="life-panel-heading"><div><span class="eyebrow">PENGATURAN &amp; PENYIMPANAN</span><h3>Progres di perangkat ini</h3></div><span class="sim-badge">LOKAL</span></div>
      <p class="life-intro">Permainan berjalan tanpa server. Data profil, keluarga, aset, keputusan, dan riwayat disimpan di penyimpanan lokal browser ini.</p>
      <section class="pwa-settings-card" aria-label="Status aplikasi">
        <div><span class="eyebrow">APLIKASI PERANGKAT</span><strong id="pwaStatusText">Memeriksa status...</strong><small id="pwaStatusDetail">Pemeriksaan dukungan instalasi dan jaringan.</small></div>
        <button class="life-primary" type="button" data-pwa-install hidden>Pasang aplikasi <span>→</span></button>
      </section>
      <div class="study-actions"><button class="life-primary" type="button" data-settings-save>Simpan progres <span>→</span></button><button class="life-secondary" type="button" data-settings-reset>Mulai permainan baru</button></div>
      <div class="life-inline-note">Mulai permainan baru akan menghapus simpanan lokal saat ini setelah konfirmasi. Buat salinan simpanan jika ingin menyimpan progres.</div>
      <p class="life-footnote">Semua angka karakter, karier, keluarga, dan ekonomi adalah simulasi fiktif.</p>
    </div>`;
  }
  function renderProfileForm(life) {
    if(life.profile) return `
      <div class="life-panel">
        <div class="life-panel-heading"><div><span class="eyebrow">IDENTITAS WARGA</span><h3>Profil pemain</h3></div><span class="sim-badge">USIA ${life.age}</span></div>
        <div class="identity-grid">
          ${[["Nama",life.profile.name],["Tanggal lahir",life.profile.birthDate],["Jenis kelamin",life.profile.gender],["Daerah asal",life.profile.region],["Latar keluarga",life.profile.family==="berada"?"Berkecukupan":life.profile.family==="menengah"?"Menengah":"Sederhana"],["Pekerjaan orang tua",life.profile.parents],["Kondisi ekonomi",life.profile.economy],["Tempat tinggal",life.profile.home],["Penghasilan orang tua / bulan",formatMoney(life.profile.parentIncomeMonthly)],["Uang bulanan orang tua",monthlyParentSupport(life)?formatMoney(monthlyParentSupport(life)):"Berhenti saat bekerja"],["Penugasan saat ini",life.profile.placement||life.profile.region]].map(([label,value])=>`<div><small>${label}</small><strong>${escapeHtml(value)}</strong></div>`).join("")}
        </div>
        <p class="life-footnote">${life.generation>1?`Generasi ${life.generation} • lahir ${escapeHtml(formatDate(life.profile.birthDate))} • karakter melanjutkan usia dan riwayat yang sudah berjalan.`:`Mulai ${monthNames[game.state.month]} ${game.state.year} pada usia 18 tahun.`} Modal awal generasi ${formatMoney(life.initialCash)} • Nilai uang dan penghasilan adalah estimasi simulasi.</p>
        ${life.office.active?`<div class="office-strip">${scene("government",life.office.title)}<div><strong>${escapeHtml(life.office.title)}</strong><small>${life.office.termLength?`Masa tugas simulasi ${life.office.termMonths}/${life.office.termLength} bulan`:"Jabatan pengangkatan"} • fasilitas negara terpisah dari aset pribadi</small></div></div>`:""}
      </div>`;
    return `
      <form class="life-panel life-form" data-form="profile">
        <div class="life-panel-heading"><div><span class="eyebrow">MULAI DARI LULUSAN SMA/SMK</span><h3>Buat identitas pemain</h3></div><span class="sim-badge">USIA AWAL 18</span></div>
        <p class="life-intro">Isi empat data diri. Tahun awal otomatis dihitung dari tanggal ulang tahun ke-18; latar keluarga dan kondisi keuangan dibuat acak oleh sistem.</p>
        <div class="life-form-grid">
          <label>Nama<input name="name" maxlength="60" required placeholder="Nama pemain"></label>
          <label>Tanggal lahir<input name="birthDate" type="date" value="2005-09-08" required></label>
          <label>Jenis kelamin<select name="gender"><option>Perempuan</option><option>Laki-laki</option><option>Tidak ingin menyebutkan</option></select></label>
          <label>Daerah asal<input name="region" maxlength="50" required placeholder="Kabupaten / kota"></label>
        </div>
        <button class="life-primary" type="submit">Simpan profil &amp; mulai perjalanan <span>→</span></button>
      </form>`;
  }

  function renderTrackCards(life) {
    return `<div class="track-grid">${careerTracks.map(track=>`
      <button class="track-card ${life.track===track.id?"selected":""}" data-track="${track.id}" type="button">
        ${scene(track.art,track.name)}<span class="eyebrow">${track.name.toUpperCase()}</span><strong>${track.name}</strong><small>${track.detail}</small>
      </button>`).join("")}</div>`;
  }
  function renderEducation(life) {
    const education=life.education;
    if(life.age<18) return `<div class="life-panel"><div class="life-panel-heading"><div><span class="eyebrow">PENDIDIKAN</span><h3>${escapeHtml(childSchoolStage(life.age))}</h3></div><span class="sim-badge">USIA ${life.age}</span></div><p class="life-intro">Karakter masih berada pada tahap pendidikan dasar/menengah. Pendidikan tinggi dan seleksi jalur karier terbuka setelah berusia 18 tahun.</p></div>`;
    const selectionScore=Math.round(life.career.skill+life.education.achievements*2);
    const kipEligible=!!(life.profile&&life.profile.kipEligible);
    if(!education.enrolled) return `
      <div class="life-panel">
        <div class="life-panel-heading"><div><span class="eyebrow">PENDIDIKAN</span><h3>Pilih pendidikan tinggi</h3></div><span class="sim-badge">SMA/SMK</span></div>
        <p class="life-intro">Pilih jenjang, jurusan, kampus, dan sumber biaya. Orang tua dapat menanggung sebagian UKT sesuai kondisi keluarga; KIP-K simulasi tersedia untuk keluarga dengan ekonomi terbatas; beasiswa prestasi membutuhkan skor minimal 70 (potongan 50%) atau 85 (potongan 100%).</p>
        <form class="life-form" data-form="education">
          <div class="life-form-grid">
            <label>Jenjang<select name="degree">${degrees.map(d=>`<option value="${d.id}">${d.name} • ${d.months/12} tahun</option>`).join("")}</select></label>
            <label>Universitas<select name="university">${universities.map(u=>`<option value="${u.id}">${u.name} (${u.type})</option>`).join("")}</select></label>
            <label>Jurusan<select name="major">${degrees[0].majors.map(m=>`<option>${m}</option>`).join("")}</select></label>
            <label>Jalur biaya<select name="funding">
              <option value="parents">UKT dibantu orang tua (${Math.round((life.profile.parentTuitionCoverage||0)*100)}%)</option>
              <option value="kipk" ${kipEligible?"":"disabled"}>KIP-K ${kipEligible?"• memenuhi kriteria simulasi":"• tidak memenuhi kriteria simulasi"}</option>
              <option value="merit" ${selectionScore>=70?"":"disabled"}>Beasiswa prestasi • skor minimal 70</option>
              <option value="self">Biaya mandiri</option>
            </select></label>
          </div>
          <div class="life-inline-note">Seleksi masuk: nilai akademik ${selectionScore}/100. KIP-K disimulasikan dengan bantuan biaya pendidikan dan Rp ${kipMonthlyAllowance.toLocaleString("id-ID")}/bulan untuk biaya hidup. FAQ resmi menyebut rentang Rp ${kipMonthlyAllowanceRange.min.toLocaleString("id-ID")}–Rp ${kipMonthlyAllowanceRange.max.toLocaleString("id-ID")}/bulan sesuai wilayah; nilai dalam game adalah perkiraan, bukan penetapan resmi daerah.</div>
          <div class="study-actions">
            ${selectionScore<70?`<button class="life-secondary" type="button" data-action="admission-prep">Persiapan akademik (+5 skor)</button>`:`<span class="life-success-note">Skor minimum beasiswa prestasi terpenuhi.</span>`}
            <button class="life-primary" type="submit">Ikuti seleksi masuk <span>→</span></button>
          </div>
        </form>
      </div>`;
    const degree=degrees.find(d=>d.id===education.degree)||degrees[0];
    const university=universities.find(u=>u.id===education.university)||universities[0];
    const progress=Math.min(100,Math.round(education.months/Math.max(1,education.duration)*100));
    return `
      <div class="life-panel">
        <div class="life-panel-heading"><div><span class="eyebrow">PENDIDIKAN TINGGI</span><h3>${degree.name} • ${escapeHtml(education.major)}</h3></div><span class="sim-badge">${education.enrolled?"AKTIF":"LULUS"}</span></div>
        <div class="study-card">
          ${scene(university.art,university.name)}
          <div><strong>${university.name}</strong><small>${university.type} • UKT ${money(education.tuition)} / semester</small><small>IPK ${education.gpa.toFixed(2)} • Beasiswa ${education.scholarship}% • Semester ${Math.ceil(education.months/6)} / ${Math.ceil(education.duration/6)}</small><small>Pembiayaan: ${education.aidType||"Biaya mandiri"} • Bantuan bulanan ${formatMoney(monthlyKipAllowance(life))}</small></div>
        </div>
        <div class="life-progress"><span style="width:${progress}%"></span></div>
        <div class="study-actions">
          ${education.enrolled?`<button class="life-secondary" data-action="study">Fokus belajar bulan ini</button><button class="life-secondary" data-action="student-org">Ikut organisasi mahasiswa</button><button class="life-secondary" data-action="scholarship">Ajukan beasiswa</button>`:`<div class="life-success-note">Pendidikan selesai. Gunakan kualifikasi ini untuk membuka jalur kerja yang sesuai.</div>`}
          <button class="life-secondary" data-action="academic-achievement">Ikuti prestasi akademik</button>
        </div>
        ${education.repeats?`<p class="life-alert">Semester diulang ${education.repeats} kali karena IPK belum memenuhi syarat kelulusan.</p>`:""}
      </div>`;
  }

  function renderCareer(life) {
    if(life.age<18) return `<div class="life-panel"><div class="life-panel-heading"><div><span class="eyebrow">PERJALANAN SESUAI USIA</span><h3>${escapeHtml(childSchoolStage(life.age))}</h3></div><span class="sim-badge">USIA ${life.age}</span></div><p class="life-intro">Jalur kerja dan jabatan belum dibuka untuk karakter di bawah 18 tahun. Pendidikan, kesehatan, kepribadian, dan hubungan keluarga tetap berkembang setiap bulan.</p><div class="wealth-grid"><article><span>Pendidikan</span><strong>${escapeHtml(life.education.stage||childSchoolStage(life.age))}</strong></article><article><span>Kepribadian</span><strong>${escapeHtml(life.profile.personality||"Berkembang")}</strong></article><article><span>Kesehatan</span><strong>${Math.round(life.health)}/100</strong></article></div></div>`;
    const track=careerTracks.find(item=>item.id===life.track);
    const activeRoles=availablePositions();
    const positionOptions=activeRoles.map(position=>`<option value="${position.id}">${position.title} • syarat terpenuhi</option>`).join("");
    const firstAvailableRole=activeRoles[0];
    const campaignFieldsInitiallyVisible=!!firstAvailableRole&&executiveCampaignPositions.has(firstAvailableRole.id);
    const portfolioFieldsInitiallyVisible=!!firstAvailableRole&&firstAvailableRole.id==="minister";
    const roleList=positions.filter(position=>position.track===life.track);
    const milestoneRows=roleList.map(position=>{
      const reasons=positionEligibility(position);
      const done=life.career.completed.includes(position.id) || life.career.history.some(item=>item.positionId===position.id);
      const status=done?"Tercapai":reasons.length?reasons[0]:"Siap diajukan";
      return `<div class="milestone-row ${done?"complete":reasons.length?"locked":"ready"}"><span>${done?"✓":reasons.length?"·":"→"}</span><div><strong>${position.title}</strong><small>${status}</small></div></div>`;
    }).join("");
    const asnTools=life.track==="asn" && life.career.salary>0?`
      <div class="career-tools"><div class="life-panel-heading"><div><span class="eyebrow">MANAJEMEN ASN</span><h4>Kinerja, diklat dan penugasan</h4></div><span class="sim-badge">${escapeHtml(life.career.grade||"Golongan simulasi")}</span></div>
        <div class="study-actions"><button class="life-secondary" data-action="career-training">Ikuti pendidikan dan pelatihan</button></div>
        <form class="life-form mutation-form" data-form="mutate"><label>Lokasi penugasan<select name="placement">${[life.profile.region,"Jakarta","Bandung","Surabaya","Makassar","Medan","Kota lain"].map(location=>`<option ${life.profile.placement===location?"selected":""}>${escapeHtml(location)}</option>`).join("")}</select></label><button class="life-secondary" type="submit">Ajukan mutasi</button></form>
      </div>`:"";
    const militaryTools=life.track==="military"&&life.career.activeDuty?`<div class="career-tools"><div class="life-panel-heading"><div><span class="eyebrow">DINAS TNI</span><h4>Karier militer aktif</h4></div><span class="sim-badge">${escapeHtml(life.career.branch||"TNI")}</span></div><div class="study-actions"><button class="life-secondary" data-action="military-training">Pendidikan / latihan karier</button><button class="life-secondary" data-action="military-assignment">Terima penugasan simulasi</button></div></div>`:"";
    const performanceTools=life.career.salary>0||life.office.active||life.business?`
      <div class="career-tools"><div class="life-panel-heading"><div><span class="eyebrow">REKAM KINERJA</span><h4>Evaluasi dan kesiapan promosi</h4></div><span class="sim-badge">${Math.round(life.career.performance)}/100</span></div>
        <p class="life-inline-note">Evaluasi tercatat ${life.career.performanceReviews} kali • ${life.career.successfulReviews}/2 evaluasi baik berturut-turut untuk promosi jabatan.</p>
        <div class="study-actions"><button class="life-secondary" data-action="career-performance">Jalani evaluasi kinerja</button>${life.track==="professional"&&life.career.salary>0?`<button class="life-secondary" data-action="career-training">Pelatihan profesional</button>`:""}</div>
      </div>`:"";
    const officeDuties={
      president:["Menetapkan arah kebijakan nasional dan mengoordinasikan kementerian.","Mengajukan rancangan undang-undang dan APBN untuk dibahas bersama DPR.","Melaksanakan undang-undang serta menjalankan hubungan luar negeri sesuai kewenangan.","Tidak dapat mengesahkan undang-undang sendirian; persetujuan DPR tetap diperlukan."],
      vice_president:["Membantu Presiden dan menjalankan penugasan yang diberikan.","Mengkoordinasikan tindak lanjut lintas lembaga sesuai mandat.","Tidak menggantikan pemungutan suara DPR."],
      regent_mayor:["Mengelola layanan dan urusan pemerintahan kabupaten/kota sesuai kewenangan.","Menyusun prioritas pembangunan dan anggaran daerah bersama DPRD.","Mengkoordinasikan layanan publik serta respons keadaan darurat daerah."],
      vice_regent_mayor:["Membantu kepala daerah dan menjalankan tugas yang didelegasikan.","Mengkoordinasikan program daerah sesuai pembagian tugas.","Tidak menetapkan kebijakan di luar mandat kepala daerah."],
      governor:["Mengoordinasikan urusan pemerintahan dan pembangunan tingkat provinsi.","Menyusun kebijakan dan anggaran provinsi bersama DPRD provinsi.","Membina koordinasi kabupaten/kota sesuai pembagian kewenangan."],
      vice_governor:["Membantu gubernur dan menjalankan tugas yang didelegasikan.","Mengawal koordinasi program provinsi sesuai pembagian tugas."],
      dpr_ri:["Membentuk undang-undang bersama Presiden melalui usul, pembahasan, dan persetujuan.","Membahas serta menyetujui APBN bersama pemerintah.","Menjalankan fungsi pengawasan dan menyerap aspirasi; tidak mengelola kementerian."],
      dprd_city:["Membahas peraturan daerah dan anggaran bersama kepala daerah.","Mengawasi pelaksanaan kebijakan daerah serta menyalurkan aspirasi warga."],
      dprd_province:["Membahas peraturan daerah dan anggaran provinsi bersama gubernur.","Mengawasi kebijakan provinsi serta menyalurkan aspirasi daerah."],
      minister:["Memimpin kementerian dan melaksanakan kebijakan sesuai portofolio.","Mengelola program dan anggaran kementerian serta melaporkan hasil kepada Presiden."]
    };
    const duties=life.office.active?officeDuties[life.office.positionId]||(
      life.office.kind==="legislative"?officeDuties.dpr_ri:
      life.office.kind==="regional"?officeDuties.regent_mayor:
      life.office.kind==="executive"?officeDuties.minister:[]
    ):[];
    const officeDutyPanel=duties.length?`<section class="career-tools office-duty-panel"><div class="life-panel-heading"><div><span class="eyebrow">MANDAT &amp; BATAS KEWENANGAN</span><h4>${escapeHtml(life.office.title)}</h4></div></div><ul>${duties.map(duty=>`<li>${escapeHtml(duty)}</li>`).join("")}</ul></section>`:"";
    const partyList=game.politicalParties||[];
    const party=partyList.find(item=>item.id===life.career.partyId);
    const partyOptions=partyList.map(item=>`<option value="${escapeHtml(item.id)}" ${life.career.partyId===item.id?"selected":""}>${escapeHtml(item.abbr)} — ${escapeHtml(item.name)}</option>`).join("");
    const partyTenure=Math.max(0,monthOrdinal()-(life.career.partyJoinedAt||monthOrdinal()));
    const partySide=party&&game.state.politicalCoalition.governmentPartyIds.includes(party.id)?"government":party&&game.state.politicalCoalition.oppositionPartyIds.includes(party.id)?"opposition":"swing";
    const partyActionUsed=life.actions.includes(`${stamp()}:career`);
    const partyPanel=life.track==="politics"?`
      <section class="career-tools party-career-tools"><div class="life-panel-heading"><div><span class="eyebrow">ORGANISASI & PARTAI</span><h4>Keanggotaan dan keputusan politik</h4></div><span class="sim-badge">${life.career.partyRole==="chair"?"PIMPINAN":life.career.partyJoined?"KADER":"BELUM BERGABUNG"}</span></div>
        ${partyActionUsed?`<p class="life-inline-note">Aksi karier bulan ini sudah digunakan; keputusan organisasi berikutnya tersedia setelah bulan berganti.</p>`:""}
        ${!life.career.partyJoined?`<form class="life-form party-membership-form" data-form="party-join"><label>Pilih partai<select name="partyId" required>${partyOptions}</select></label><button class="life-secondary" type="submit" ${partyActionUsed?"disabled":""}>Bergabung sebagai kader</button></form>`:
          !party?`<form class="life-form party-membership-form" data-form="party-affiliation"><p class="life-inline-note">Simpanan lama mencatat keanggotaan tanpa afiliasi. Pilih partai untuk melanjutkan karier politik.</p><label>Afiliasi partai<select name="partyId" required>${partyOptions}</select></label><button class="life-secondary" type="submit" ${partyActionUsed?"disabled":""}>Tetapkan afiliasi</button></form>`:
          `<div class="party-membership-summary"><strong>${escapeHtml(party.name)}</strong><small>${escapeHtml(party.abbr)} • ${party.seats} kursi pada hasil Pemilu 2024 • ${life.career.partyRole==="chair"?"Ketua/pimpinan simulasi partai":"Kader"} • ${Math.floor(partyTenure/12)} tahun berorganisasi</small></div>
            ${life.career.partyRole==="chair"?`<form class="life-form party-coalition-form" data-form="party-coalition"><label>Sikap partai terhadap pemerintahan<select name="side"><option value="government" ${partySide==="government"?"selected":""}>Bergabung dengan koalisi pemerintah</option><option value="opposition" ${partySide==="opposition"?"selected":""}>Menjadi oposisi</option><option value="swing" ${partySide==="swing"?"selected":""}>Belum menentukan sikap</option></select></label><button class="life-secondary" type="submit" ${partyActionUsed?"disabled":""}>Tetapkan sikap partai</button></form><form class="life-form party-nomination-form" data-form="party-nomination"><label>Jabatan yang akan diikuti<select name="position">${positions.filter(item=>item.track==="politics"&&item.elected).map(item=>`<option value="${escapeHtml(item.id)}" ${life.career.partyNomination&&life.career.partyNomination.positionId===item.id?"selected":""}>${escapeHtml(item.title)}</option>`).join("")}</select></label><label>Calon partai<select name="candidate"><option value="player" ${life.career.partyNomination&&life.career.partyNomination.candidate==="player"?"selected":""}>Saya mencalonkan diri</option><option value="npc" ${life.career.partyNomination&&life.career.partyNomination.candidate==="npc"?"selected":""}>Usulkan kader lain (simulasi)</option></select></label><button class="life-secondary" type="submit" ${partyActionUsed?"disabled":""}>Tetapkan calon partai</button></form><p class="life-inline-note">Pencalonan bukan jaminan terpilih. Pemain yang dipilih sebagai calon tetap harus memenuhi syarat dan melewati seleksi/pemilu. Visi/program hanya diminta untuk jabatan eksekutif terpilih.</p>`:
            `<p class="life-inline-note">${partyTenure>=24&&life.career.reputation>=60&&life.career.skill>=55?"Syarat pemilihan internal terpenuhi. Hasil ditentukan secara acak dan dapat gagal.":`Untuk ikut pemilihan pimpinan partai diperlukan minimal 2 tahun keanggotaan, reputasi 60, dan kompetensi 55. Saat ini ${Math.floor(partyTenure/12)} tahun, reputasi ${Math.round(life.career.reputation)}, kompetensi ${Math.round(life.career.skill)}.`}</p><button class="life-secondary" type="button" data-action="party-leadership" ${partyActionUsed||partyTenure<24||life.career.reputation<60||life.career.skill<55?"disabled":""}>Ikuti pemilihan pimpinan internal</button>`}
          `}
      </section>`:"";
    return `
      <div class="life-panel">
        <div class="life-panel-heading"><div><span class="eyebrow">PILIH JALUR HIDUP</span><h3>${track?track.name:"Tentukan perjalananmu"}</h3></div><span class="sim-badge">PENGALAMAN ${Math.floor(life.career.experienceMonths/12)} TH</span></div>
        ${renderTrackCards(life)}
        ${!life.track?`<p class="life-inline-note">Pilih satu jalur fokus. Kamu tetap dapat berpindah jalur jika memenuhi syarat dan tidak sedang menjalani dinas aktif.</p>`:`<div class="career-summary">${scene(track.art,track.name)}<div><strong>${track.name}</strong><small>${track.detail}</small><small>Keahlian ${Math.round(life.career.skill)}/100 • Reputasi ${Math.round(life.career.reputation)}/100 • Penghasilan pekerjaan ${formatMoney(life.career.salary)}${life.career.grade?` • ${escapeHtml(life.career.grade)}`:""}${life.career.branch?` • ${escapeHtml(life.career.branch)}`:""}</small></div></div>`}
        ${life.track==="education"?`<div class="life-inline-note">Pendidikan dapat berjalan bersamaan dengan pekerjaan. Gunakan tab Profil untuk mengelola kuliah.</div>`:""}
        ${partyPanel}
        ${life.track==="asn"&&!life.career.completed.includes("asn_cpns")?`<div class="party-join-box"><div><strong>Persiapan seleksi CPNS</strong><small>Latihan meningkatkan kompetensi untuk seleksi simulasi. Persyaratan jabatan dapat berbeda.</small></div><button class="life-secondary" data-action="prepare-cpns">Mulai persiapan</button></div>`:""}
        ${life.track==="military"&&!life.career.activeDuty?`<div class="party-join-box"><div><strong>Persiapan penerimaan TNI</strong><small>Perkuat kebugaran, pendidikan dan kompetensi untuk jalur penerimaan simulasi.</small></div><button class="life-secondary" data-action="prepare-military">Mulai persiapan</button></div>`:""}
        ${life.track==="professional"&&!life.business?`<form class="life-form business-start" data-form="business"><label>Nama usaha<input name="businessName" maxlength="60" required placeholder="Contoh: Karya Nusantara"></label><label>Modal awal simulasi (Rp juta)<select name="capital"><option value="25">25</option><option value="50">50</option><option value="100">100</option></select></label><button class="life-secondary" type="submit">Dirikan usaha</button></form>`:""}
        ${life.business?`<div class="business-summary"><strong>${escapeHtml(life.business.name)}</strong><span>Usaha aktif • laba bulanan simulasi ${formatMoney(life.business.monthlyProfit*1000000)}</span><button class="life-secondary" data-action="grow-business">Kembangkan usaha</button></div>`:""}
        ${asnTools}${militaryTools}${performanceTools}${officeDutyPanel}
        ${activeRoles.length?`
          <form class="life-form application-form" data-form="application">
            <div class="life-panel-heading"><div><span class="eyebrow">${life.track==="military"?"PENERIMAAN / PROMOSI":"SELEKSI / PENCALONAN"}</span><h4>Langkah berikutnya</h4></div></div>
            <label>Peluang yang tersedia<select name="position">${positionOptions}</select></label>
            ${life.track==="military"?`<label>Matra<select name="branch"><option>TNI AD</option><option>TNI AL</option><option>TNI AU</option></select></label>`:""}
            <div data-portfolio-fields ${portfolioFieldsInitiallyVisible?"":"hidden"}><label>Portofolio kementerian<select name="portfolio"><option value="coordination">Koordinasi lintas sektor</option><option value="education">Pendidikan</option><option value="health">Kesehatan</option><option value="infrastructure">Infrastruktur</option><option value="finance">Keuangan</option><option value="industry">Industri</option><option value="social">Sosial</option><option value="agriculture">Pertanian</option><option value="justice">Hukum dan integritas</option><option value="economy">UMKM dan ekonomi</option></select></label></div>
            <div data-campaign-fields ${campaignFieldsInitiallyVisible?"":"hidden"}><label>Visi dan rencana kerja<textarea name="vision" minlength="20" maxlength="500" placeholder="Jelaskan prioritas, penerima manfaat, dan cara menjalankannya."></textarea></label>
            <label>Program utama<select name="program">${programs.map(program=>`<option value="${program.id}">${program.name}</option>`).join("")}</select></label>
            <p class="life-inline-note">Visi dan program utama digunakan untuk pencalonan kepala/wakil kepala daerah serta Presiden/Wakil Presiden. Seleksi karier dan jabatan lain dinilai sesuai rekam kinerja, kompetensi, pengalaman, dan syarat jabatan.</p></div>
            <p class="life-inline-note">Kenaikan jabatan tidak otomatis; sejumlah promosi mensyaratkan dua evaluasi kinerja baik berturut-turut selain masa kerja dan kualifikasi.</p>
            <button class="life-primary" type="submit">Ajukan / ikuti seleksi <span>→</span></button>
          </form>`:`<div class="life-inline-note">Belum ada peluang yang memenuhi seluruh syarat. Lihat daftar jenjang di bawah, lanjutkan waktu, tingkatkan pendidikan/pengalaman, atau pilih jalur lain.</div>`}
        ${life.track==="military"&&life.career.activeDuty?`<div class="military-notice">${lawRules.military}<button class="life-secondary" data-action="leave-service">Ajukan pensiun / pengunduran diri</button></div>`:""}
        ${life.track==="asn"&&life.career.salary>0?`<div class="military-notice">PNS aktif tidak berpindah langsung ke jalur yang tidak sesuai status ASN.<button class="life-secondary" data-action="leave-service">Ajukan pensiun / pengunduran diri</button></div>`:""}
        ${life.track==="military"&&life.career.activeDuty?`<div class="life-inline-note">Pangkat dan penugasan aktif dicatat di karier. Tidak semua jabatan sipil terbuka bagi prajurit aktif.</div>`:""}
        <div class="milestone-list"><div class="life-panel-heading"><div><span class="eyebrow">PETA KEMAJUAN</span><h4>Jenjang yang tersedia</h4></div></div>${milestoneRows}</div>
      </div>`;
  }

  function renderProgramTab(life) {
    if(!life.profile) return `<div class="life-panel"><h3>Buat profil untuk memulai</h3>${renderProfileForm(life)}</div>`;
    const canImplement=canImplementPrograms(life);
    return `
      <div class="life-panel">
        <div class="life-panel-heading"><div><span class="eyebrow">VISI • INOVASI • PROGRAM KERJA</span><h3>${canImplement?"Program sesuai kewenangan jabatan":"Rancang program sebelum menjabat"}</h3></div><span class="sim-badge">${canImplement?"OTORITAS AKTIF":"DRAF"}</span></div>
        <p class="life-intro">Dampak program dihitung dari biaya, sumber dana, dukungan, kapasitas pelaksana dan risiko. Program tidak otomatis berhasil hanya karena dipilih.</p>
        <div class="program-impact-grid"><span>Indeks pendidikan <b>${Math.round(life.educationIndex)}/100</b></span><span>Indeks kesehatan <b>${Math.round(life.health)}/100</b></span><span>Pengangguran <b>${game.state.unemployment.toFixed(1)}%</b></span><span>Kemiskinan <b>${game.state.poverty.toFixed(1)}%</b></span></div>
        ${!canImplement?`<div class="life-inline-note">Kamu belum memegang jabatan eksekutif. Simpan ide sebagai draf; program baru dapat dijalankan setelah kewenangan yang sesuai diperoleh.</div>`:""}
        <div class="program-grid">${programs.filter(program=>!canImplement||programAuthorized(program,life)).map(program=>`
          <article class="program-card">${scene(program.art,program.name)}<div class="program-card-copy"><span class="eyebrow">ANGGARAN SIMULASI • ${program.cost} T / TAHUN</span><h4>${program.name}</h4><p>${program.target}</p><small>${program.duration} bulan • Risiko pelaksanaan ${program.risk}%</small><button class="life-secondary" data-program="${program.id}">Pilih program</button></div></article>`).join("")}</div>
        <form class="life-form custom-program-form" data-form="custom-program">
          <div class="life-panel-heading"><div><span class="eyebrow">INOVASI BUATAN PEMAIN</span><h4>Buat inovasi sendiri</h4></div></div>
          <div class="life-form-grid">
            <label>Nama program<input name="name" maxlength="70" required></label>
            <label>Sasaran masyarakat<input name="target" maxlength="90" required></label>
            <label>Wilayah pelaksanaan<input name="region" maxlength="60" required></label>
            <label>Anggaran tahunan (Rp triliun)<input name="cost" type="number" min="0.1" max="100" step="0.1" required></label>
            <label>Sumber pendanaan<select name="funding"><option value="reprioritize">Realokasi belanja</option><option value="revenue">Pendapatan negara/daerah</option><option value="debt">Pembiayaan/utang</option></select></label>
            <label>Tingkat pelaksanaan<select name="scope"><option value="shared">Pusat dan daerah</option><option value="national">Nasional</option><option value="regional">Daerah</option></select></label>
            <label>Bidang kewenangan<select name="domain"><option value="shared">Lintas sektor</option><option value="education">Pendidikan</option><option value="health">Kesehatan</option><option value="infrastructure">Infrastruktur</option><option value="finance">Keuangan</option><option value="industry">Industri</option><option value="social">Sosial</option><option value="agriculture">Pertanian</option><option value="justice">Hukum dan integritas</option><option value="economy">UMKM dan ekonomi</option></select></label>
            <label>Jangka waktu (bulan)<input name="duration" type="number" min="6" max="120" step="6" value="24" required></label>
            <label>Indikator dampak utama<select name="impactMetric"><option value="education">Akses pendidikan</option><option value="health">Kesehatan</option><option value="unemployment">Pengangguran</option><option value="poverty">Kemiskinan</option><option value="economy">Pertumbuhan ekonomi</option><option value="investor">Investasi</option><option value="fiscal">Kesehatan fiskal</option><option value="public">Kepuasan publik</option></select></label>
            <label>Target keberhasilan<input name="targetMetric" maxlength="90" required placeholder="Contoh: akses layanan meningkat"></label>
            <label>Instansi pelaksana<input name="agency" maxlength="90" required></label>
          </div>
          <label>Tujuan program<textarea name="objective" minlength="20" maxlength="400" required></textarea></label>
          <button class="life-primary" type="submit">Evaluasi kelayakan &amp; simpan <span>→</span></button>
        </form>
        ${life.drafts.length?`<div class="milestone-list"><div class="life-panel-heading"><div><span class="eyebrow">DRAF TERSIMPAN</span><h4>Program yang diusulkan</h4></div></div>${life.drafts.map((draft,index)=>`<div class="draft-row"><div><strong>${escapeHtml(draft.name)}</strong><small>${escapeHtml(draft.target)} • Rp ${draft.cost} T/tahun • ${draft.score}/100 kelayakan</small></div>${canImplement?`<button class="life-secondary" data-launch-draft="${index}">Mulai program</button>`:`<span class="sim-badge">DRAF</span>`}</div>`).join("")}</div>`:""}
        ${life.programs.length?`<div class="milestone-list"><div class="life-panel-heading"><div><span class="eyebrow">PELAKSANAAN</span><h4>Program aktif dan evaluasi</h4></div></div>${life.programs.map(program=>`<div class="program-status-row"><div><strong>${escapeHtml(program.name)}</strong><small>${program.status==="active"?`Berjalan ${program.monthsRun}/${program.duration} bulan`:program.status==="success"?"Selesai • berhasil sebagian/baik":program.status==="failed"?"Selesai • target utama tidak tercapai":"Selesai • dampak di bawah target"} • target: ${escapeHtml(program.targetMetric||"Manfaat terukur")}</small></div><div class="life-progress"><span style="width:${Math.min(100,Math.round(program.monthsRun/Math.max(1,program.duration)*100))}%"></span></div><b>${program.score}/100</b></div>`).join("")}</div>`:""}
      </div>`;
  }

  function renderAssets(life) {
    if(!life.profile) return `<div class="life-panel"><h3>Buat profil untuk memulai</h3>${renderProfileForm(life)}</div>`;
    const activeOffice=life.office.active;
    const facilities=activeOffice?life.office.facilities:[];
    const income=totalIncome();
    const expense=(lifestyles.find(item=>item.id===life.lifestyle)||lifestyles[0]).cost*1000000;
    const careerPay=life.career.payBreakdown||{base:life.career.salary*.7,position:life.career.salary*.2,performance:life.career.salary*.1};
    const familyAllowance=monthlyParentSupport(life);
    const partnerAllowance=monthlyPartnerContribution(life);
    const kipAllowance=monthlyKipAllowance(life);
    const parentWellbeing=Math.round(life.profile.parentWellbeing);
    const parentRelationship=Math.round(life.profile.parentRelationship);
    return `
      <div class="life-panel">
        <div class="life-panel-heading"><div><span class="eyebrow">KEUANGAN PRIBADI</span><h3>Penghasilan, aset dan fasilitas</h3></div><span class="sim-badge">SIMULASI</span></div>
        <div class="wealth-grid">
          <article><span>Penghasilan bruto / bulan</span><strong>${formatMoney(income)}</strong><small>Gaji, tunjangan dan laba usaha</small></article>
          <article><span>Biaya gaya hidup / bulan</span><strong>${formatMoney(expense)}</strong><small>Belum termasuk biaya pendidikan dan cicilan</small></article>
          <article><span>Utang pribadi</span><strong>${formatMoney(life.debt)}</strong><small>Bunga bulanan mengikuti model simulasi</small></article>
          <article><span>Kekayaan bersih</span><strong>${formatMoney(netWorth())}</strong><small>Aset pribadi dikurangi kewajiban</small></article>
        </div>
        <div class="salary-breakdown">${[
          ["Gaji pokok",careerPay.base+(activeOffice?life.office.basePay:0)],
          ["Tunjangan jabatan",careerPay.position+(activeOffice?life.office.allowance:0)],
          ["Tunjangan kinerja (simulasi)",careerPay.performance],
          ["Uang bulanan orang tua",familyAllowance],
          ["Kontribusi pasangan",partnerAllowance],
          ["Bantuan biaya hidup KIP-K",kipAllowance],
          ["Pendapatan usaha",life.business?life.business.monthlyProfit*1000000:0],
          ["Pajak penghasilan (simulasi)",income*.1]
        ].map(([label,value])=>`<div><span>${label}</span><b>${formatMoney(value)}</b></div>`).join("")}</div>
        <section class="parent-support-card">
          <div class="life-panel-heading"><div><span class="eyebrow">DUKUNGAN KELUARGA</span><h4>Bantu orang tua</h4></div><span class="sim-badge">${life.profile.parentSupportActive?"DUKUNGAN AKTIF":"MANDIRI"}</span></div>
          <p class="life-inline-note">${life.profile.parentsAlive===false?"Orang tua telah wafat; bantuan keluarga tidak lagi tersedia.":life.profile.parentSupportActive?`Orang tua memberi ${formatMoney(life.profile.parentMonthlySupport)} per bulan; dukungan rutin berhenti saat kamu mulai bekerja.`:`Uang bulanan orang tua sudah berhenti${life.profile.parentSupportStoppedAt?` sejak ${escapeHtml(formatMonthStamp(life.profile.parentSupportStoppedAt))}`:""}. Kamu masih dapat membantu mereka satu kali setiap bulan.`}</p>
          ${life.profile.parentsAlive===false?"":`<div class="parent-wellbeing-grid">
            <div><span>Kesejahteraan orang tua</span><strong>${parentWellbeing}/100</strong><div class="life-progress" role="meter" aria-label="Kesejahteraan orang tua" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${parentWellbeing}"><span style="width:${parentWellbeing}%"></span></div></div>
            <div><span>Hubungan keluarga</span><strong>${parentRelationship}/100</strong><div class="life-progress" role="meter" aria-label="Hubungan keluarga" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${parentRelationship}"><span style="width:${parentRelationship}%"></span></div></div>
          </div>
          <form class="life-form compact-form" data-form="parent-help">
            <label>Bantuan satu kali<select name="amount"><option value="250000" ${life.cash<250000?"disabled":""}>Rp 250.000</option><option value="500000" ${life.cash<500000?"disabled":""}>Rp 500.000</option><option value="1000000" ${life.cash<1000000?"disabled":""}>Rp 1 juta</option><option value="2000000" ${life.cash<2000000?"disabled":""}>Rp 2 juta</option></select></label>
            <button class="life-secondary" type="submit" ${life.cash<250000?"disabled":""}>Kirim bantuan</button>
          </form>
          <small class="life-footnote">Bantuan mengurangi saldo dan meningkatkan kesejahteraan serta hubungan keluarga. Satu aksi bantuan tersedia per bulan.</small>`}
        </section>
        <div class="life-panel-heading"><div><span class="eyebrow">GAYA HIDUP</span><h4>Pilih anggaran rumah tangga</h4></div></div>
        <div class="lifestyle-grid">${lifestyles.map(item=>`<button class="lifestyle-card ${life.lifestyle===item.id?"selected":""}" data-lifestyle="${item.id}"><strong>${item.name}</strong><span>${formatMoney(item.cost*1000000)}/bulan</span><small>${item.detail}</small></button>`).join("")}</div>
        <div class="life-panel-heading"><div><span class="eyebrow">ASET PRIBADI</span><h4>Kendaraan, rumah dan investasi</h4></div></div>
        <div class="asset-shop">${market.map(item=>`<article class="asset-card">${scene(item.art,item.name)}<div><span class="eyebrow">${item.category.toUpperCase()}</span><strong>${item.name}</strong><small>${item.description}</small><b>${formatMoney(item.price*1000000)}</b><button class="life-secondary" data-buy="${item.id}">Beli dari uang tunai</button><button class="life-secondary" data-buy-bank="${item.id}" ${life.phone.bankBalance<item.price*1000000?"disabled":""}>Bayar dari bank</button></div></article>`).join("")}</div>
        <div class="asset-inventory"><div class="life-panel-heading"><div><span class="eyebrow">DIMILIKI</span><h4>Aset pribadi</h4></div></div>
          ${life.assets.length?life.assets.map((item,index)=>`<div class="asset-row">${scene(item.art,item.name)}<div><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.category)} • Harga beli ${formatMoney(item.purchasePrice)} • Nilai kini ${formatMoney(item.value)}</small></div><button class="life-secondary" data-sell="${index}">Jual</button></div>`).join(""):`<p class="life-inline-note">Belum ada aset pribadi. Fasilitas jabatan tidak masuk ke dalam daftar kekayaan.</p>`}
        </div>
        <div class="life-inline-form">
          <form class="life-form compact-form" data-form="loan"><label>Pinjaman simulasi (Rp juta)<input name="amount" type="number" min="1" max="500" step="1" required></label><button class="life-secondary" type="submit">Ajukan pinjaman</button></form>
          <button class="life-secondary" data-action="repay">Bayar cicilan pokok</button>
          <button class="life-secondary" data-action="declare">${life.lastDeclarationYear===game.state.year?"LHKPN dilaporkan tahun ini":"Laporkan LHKPN"}</button>
        </div>
        <div class="office-facilities"><div class="life-panel-heading"><div><span class="eyebrow">FASILITAS JABATAN</span><h4>${activeOffice?"Fasilitas negara yang harus dikembalikan":"Tidak ada fasilitas jabatan aktif"}</h4></div></div>${activeOffice?`<div class="facility-list">${facilities.map(item=>`<span>${item}</span>`).join("")}</div><p class="life-footnote">Rumah, kendaraan, keamanan dan fasilitas kerja tidak dihitung sebagai milik pribadi.</p><button class="life-secondary" data-action="resign">Akhiri jabatan / kembalikan fasilitas</button>`:`<p class="life-inline-note">Fasilitas hanya tersedia sesuai jabatan; tidak menjadi kekayaan pemain.</p>`}</div>
        <p class="life-footnote">Nilai penghasilan, harga aset, pajak, bunga dan biaya hidup adalah angka simulasi yang dapat disesuaikan. Bukan tarif resmi atau nasihat keuangan.</p>
      </div>`;
  }

  function renderLaw(life) {
    const rules=[
      ["Masa jabatan terpilih",lawRules.electedTerms],
      ["Persyaratan usia calon presiden","Usia minimum 40 tahun atau pernah/sedang menduduki jabatan yang dipilih melalui pemilu, termasuk pilkada (Putusan MK 90/PUU-XXI/2023)."],
      ["DPR / DPRD","Siklus masa jabatan dimodelkan 5 tahun; umur minimum pencalonan legislatif disetel 21 tahun. Jalur seleksi lainnya disederhanakan."],
      ["ASN","UU 20/2023 menetapkan BUP 60 tahun untuk pimpinan tinggi utama/madya/pratama, 58 tahun untuk administrator/pengawas/pelaksana; jabatan fungsional mengikuti aturan tersendiri."],
      ["TNI",lawRules.military],
      ["Fasilitas & kekayaan","Fasilitas jabatan dipisahkan dari aset pribadi. Pemegang jabatan tertentu perlu membuat pelaporan kekayaan."],
      ["Pembaruan aturan",lawRules.note]
    ];
    return `
      <div class="life-panel">
        <div class="life-panel-heading"><div><span class="eyebrow">MASA JABATAN • HUKUM • PELAPORAN</span><h3>Aturan dan akuntabilitas</h3></div><span class="sim-badge">VERSI ${lawRules.edition}</span></div>
        <div class="law-grid">${rules.map(([title,text])=>`<article class="law-card"><strong>${title}</strong><p>${text}</p></article>`).join("")}</div>
        <div class="law-sources"><strong>Sumber hukum resmi (BPK/JDIH)</strong><small>${escapeHtml(lawRules.updated)}</small>${lawRules.sources.map(([label,url])=>`<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} ↗</a>`).join("")}</div>
        <div class="life-panel-heading"><div><span class="eyebrow">LHKPN & KEWAJARAN</span><h4>Pemeriksaan kekayaan simulasi</h4></div></div>
        <p class="life-intro">${life.office.active?"Jabatan saat ini tercatat untuk pelaporan. Isi LHKPN tahunan; pemeriksaan membandingkan asal penghasilan, aset dan kewajiban.":"Pelaporan aktif ketika pemain menempati jabatan yang ditentukan model."}</p>
        <div class="audit-status"><span>Risiko pemeriksaan simulasi</span><strong>${Math.round(life.auditRisk)}%</strong><div class="life-progress"><span style="width:${Math.min(100,life.auditRisk)}%"></span></div><small>${life.auditRisk>=65?"Perlu audit dan penjelasan sumber harta.":life.auditRisk>=35?"Dokumen penghasilan perlu disiapkan.":"Catatan harta konsisten dengan penghasilan tercatat."}</small></div>
        <div class="life-inline-note">${escapeHtml(lawRules.military)} Aturan hukum dan gaji wajib diperbarui dari sumber resmi sebelum rilis komersial.</div>
      </div>`;
  }

  function submitProfile(form) {
    const life=ensureLife(),data=new FormData(form);
    const name=String(data.get("name")||"").trim();
    const birthDate=String(data.get("birthDate")||"");
    const region=String(data.get("region")||"").trim();
    const startDate=startDateForBirth(birthDate);
    if(!name||!region||!startDate) {
      game.toast(!startDate?"Tanggal lahir tidak valid.":"Isi nama dan daerah asal untuk memulai.");
      return;
    }
    const background=familyScenario();
    game.state.year=startDate.year;
    game.state.month=startDate.month;
    game.state.actionsUsed=[];
    life.profile={
      name,birthDate,gender:String(data.get("gender")||"Tidak ingin menyebutkan"),
      region,family:background.family,parents:background.parents,economy:background.economy,home:background.home,placement:region,children:0,
      parentIncomeMonthly:background.parentIncomeMonthly,parentMonthlySupport:background.parentMonthlySupport,
      parentTuitionCoverage:background.parentTuitionCoverage,parentSupportActive:true,parentSupportStoppedAt:"",
      parentWellbeing:55+Math.floor(Math.random()*21),parentRelationship:55+Math.floor(Math.random()*21),kipEligible:background.kipEligible
    };
    life.age=18;
    life.cash=background.initialCash;
    life.initialCash=background.initialCash;
    life.lifestyle=background.family==="berada"?"comfortable":"simple";
    life.monthsAlive=0;
    life.monthStamp=stamp();
    life.actions=[];
    life.activeTab="career";
    notify("KARIER","Perjalanan hidup dimulai",`${name} memulai perjalanan pada usia 18 tahun dari ${region}, pada ${monthNames[startDate.month]} ${startDate.year}. Latar keluarga, pekerjaan orang tua dan dukungan finansial ditentukan secara acak.`);
    preserve(true);
  }

  function submitEducation(form) {
    const life=ensureLife(),data=new FormData(form);
    if(life.age<18) {game.toast("Pendidikan tinggi simulasi tersedia mulai usia 18 tahun.");return;}
    const degree=degrees.find(item=>item.id===String(data.get("degree")));
    const university=universities.find(item=>item.id===String(data.get("university")));
    if(!degree || !university) return;
    if(degree.rank>=3 && life.education.highestRank<2) {
      game.toast("Selesaikan D4 atau S1 sebelum mendaftar ke S2/S3.");
      return;
    }
    if(degree.rank===4 && life.education.highestRank<3) {
      game.toast("Selesaikan S2 sebelum mendaftar ke S3.");
      return;
    }
    const selectionScore=Math.round(life.career.skill+life.education.achievements*2);
    if(selectionScore<35) {
      life.career.skill=Math.min(100,life.career.skill+5);
      notify("PENDIDIKAN","Seleksi kampus belum berhasil",`${life.profile.name} belum lolos seleksi. Nilai persiapan meningkat setelah evaluasi.`);
      preserve(true);
      return;
    }
    const funding=String(data.get("funding"));
    if(!["parents","kipk","merit","self"].includes(funding)) {
      game.toast("Pilih jalur pembiayaan pendidikan yang tersedia.");
      return;
    }
    if(funding==="kipk"&&!life.profile.kipEligible) {
      game.toast("Skenario keluarga tidak memenuhi kriteria KIP-K simulasi.");
      return;
    }
    if(funding==="merit"&&selectionScore<70) {
      game.toast("Beasiswa prestasi simulasi memerlukan skor seleksi minimal 70.");
      return;
    }
    let scholarship=0;
    if(funding==="kipk") scholarship=100;
    if(funding==="merit") scholarship=selectionScore>=85?100:50;
    const tuition=degree.tuition*(university.type==="Swasta"?1.5:1);
    const aidType={parents:"Dibantu orang tua",kipk:"KIP-K",merit:"Beasiswa prestasi",self:"Biaya mandiri"}[funding];
    life.education={...life.education,enrolled:true,degree:degree.id,major:String(data.get("major")||degree.majors[0]),university:university.id,months:0,duration:degree.months,gpa:Math.max(2,Math.min(4,2.4+selectionScore/100)),studyMonths:0,studyThisTerm:0,tuition,scholarship,funding,aidType,kipMonthlyAllowance:funding==="kipk"?kipMonthlyAllowance:0,repeats:0};
    life.track=life.track||"education";
    life.activeTab="profile";
    notify("PENDIDIKAN",`${life.profile.name} diterima di ${university.name}`,`Program ${degree.name} ${life.education.major} dimulai melalui ${aidType}. Potongan UKT awal ${scholarship}%; progres bergantung pada kegiatan belajar.`);
    preserve(true);
  }

  function submitParentHelp(form) {
    const life=ensureLife(),data=new FormData(form);
    if(!life.profile||life.profile.parentsAlive===false) {game.toast("Bantuan hanya dapat dikirim kepada orang tua yang masih hidup.");return;}
    const amount=Number(data.get("amount"));
    const effects={250000:{wellbeing:1,relationship:2},500000:{wellbeing:2,relationship:4},1000000:{wellbeing:4,relationship:6},2000000:{wellbeing:7,relationship:9}}[amount];
    if(!life.profile||!effects) {
      game.toast("Pilih jumlah bantuan yang tersedia.");
      return;
    }
    if(life.cash<amount) {
      game.toast("Saldo tidak cukup untuk bantuan tersebut.");
      return;
    }
    if(!useAction("family")) return;
    life.cash-=amount;
    life.profile.parentWellbeing=Math.min(100,life.profile.parentWellbeing+effects.wellbeing);
    life.profile.parentRelationship=Math.min(100,life.profile.parentRelationship+effects.relationship);
    notify("KELUARGA","Kamu membantu orang tua",`Bantuan ${formatMoney(amount)} mengurangi saldo dan meningkatkan kesejahteraan serta hubungan keluarga dalam simulasi.`);
    preserve(true);
  }

  function contactFriend(id) {
    const life=ensureLife(),friend=life.family.friends.find(item=>item.id===id&&item.alive);
    if(!friend) {game.toast("Relasi tidak ditemukan.");return;}
    if(!useAction("relationship")) return;
    const response=Math.random()<.75?6:2;
    friend.bond=Math.min(100,friend.bond+response);
    friend.recentChange=response>3?"Pertemanan makin erat":"Tetap saling terhubung";
    if(friend.bond>=65&&life.track) {
      life.career.reputation=Math.min(100,life.career.reputation+1);
      if(Math.random()<.3) {
        life.career.skill=Math.min(100,life.career.skill+1);
        friend.recentChange="Berbagi kabar membuka wawasan karier";
      }
    }
    notify("RELASI",`Menghubungi ${friend.name}`,`${friend.recentChange}. Ikatan pertemanan kini ${friend.bond}/100.`);
    preserve(true);
  }
  function startRelationship(id) {
    const life=ensureLife(),friend=life.family.friends.find(item=>item.id===id&&item.alive);
    if(!friend||life.family.partnerId) {game.toast("Pilih teman yang tersedia untuk membangun hubungan.");return;}
    if(life.age<18||friend.bond<35) {game.toast("Bangun kepercayaan terlebih dahulu dan pastikan karakter dewasa.");return;}
    if(!useAction("relationship")) return;
    const personalityBonus=life.profile.personality==="Ramah" ? .08 : life.profile.personality==="Tenang" ? .04 : 0;
    const chance=Math.max(.2,Math.min(.9,.25+friend.bond*.006+life.career.reputation*.001+personalityBonus));
    if(Math.random()<chance) {
      life.family.partnerId=friend.id;
      friend.relationshipStatus="dating";
      friend.bond=Math.min(100,friend.bond+8);
      friend.recentChange="Menerima ajakan untuk membangun hubungan";
      notify("RELASI",`${friend.name} menerima ajakanmu`,`Hubungan mulai terjalin di ${friend.region}. Komunikasi dan kepercayaan akan memengaruhi masa depan hubungan ini.`);
    } else {
      friend.bond=Math.max(0,friend.bond-4);
      friend.recentChange="Meminta waktu untuk mengenalmu lebih jauh";
      notify("RELASI",`${friend.name} belum siap`,`Ajakanmu ditanggapi dengan baik, tetapi ia ingin mengenalmu lebih lama. Ikatan kini ${friend.bond}/100.`);
    }
    preserve(true);
  }
  function proposeMarriage() {
    const life=ensureLife(),partner=currentPartner(life);
    if(!partner||life.family.marriedAt) {game.toast("Belum ada pasangan yang dapat diajak menikah.");return;}
    if(partner.bond<50) {game.toast("Perkuat kepercayaan sebelum melamar.");return;}
    if(!useAction("relationship")) return;
    const stableIncome=totalIncome()+partner.salary*.25;
    const stabilityBonus=stableIncome>=5000000 ? .12 : stableIncome>=2000000 ? .05 : 0;
    const chance=Math.max(.2,Math.min(.92,.12+partner.bond*.007+stabilityBonus));
    if(Math.random()<chance) {
      life.family.marriedAt=stamp();
      partner.relationshipStatus="married";
      partner.bond=Math.min(100,partner.bond+10);
      partner.recentChange="Menerima lamaran dan membangun rumah tangga bersama";
      notify("KELUARGA",`${partner.name} menerima lamaran`,`Kalian menikah pada ${formatMonthStamp(stamp())}. Keputusan rumah tangga dan dukungan pasangan kini menjadi bagian perjalanan.`);
    } else {
      partner.bond=Math.max(0,partner.bond-7);
      partner.recentChange="Meminta waktu sebelum mengambil keputusan";
      notify("RELASI","Lamaran belum diterima",`${partner.name} ingin menunggu hingga hubungan dan rencana bersama lebih matang. Ikatan kini ${partner.bond}/100.`);
    }
    preserve(true);
  }
  function tryConceive() {
    const life=ensureLife(),partner=currentPartner(life);
    if(!partner||!life.family.marriedAt) {game.toast("Mencoba memiliki anak tersedia setelah menikah.");return;}
    if(life.family.pregnancy) {game.toast("Keluarga sedang menantikan kelahiran.");return;}
    if(life.age<18||partner.age<18) {game.toast("Kedua pasangan harus berusia dewasa dalam simulasi.");return;}
    const cost=300000;
    if(life.cash<cost) {game.toast(`Pemeriksaan dan persiapan keluarga memerlukan ${formatMoney(cost)}.`);return;}
    if(!useAction("family")) return;
    const chance=conceptionChance(life,partner);
    life.cash-=cost;
    if(Math.random()<chance) {
      life.family.pregnancy={id:`pregnancy-${Date.now()}-${Math.floor(Math.random()*100000)}`,dueMonth:monthOrdinal()+9,partnerId:partner.id};
      partner.bond=Math.min(100,partner.bond+2);
      notify("KELUARGA","Kabar kehamilan","Upaya memiliki anak berhasil dalam simulasi. Perkiraan kelahiran sekitar sembilan bulan lagi; kondisi keluarga akan terus berkembang.");
    } else {
      notify("KELUARGA","Upaya memiliki anak belum berhasil","Peluang kehamilan bersifat acak. Kalian dapat mencoba kembali pada bulan berikutnya; tidak ada penalti hubungan.");
    }
    preserve(true);
  }

  function joinParty(partyId) {
    const life=ensureLife();
    if(!life.profile || life.track!=="politics") return;
    if(life.career.partyJoined){game.toast("Keanggotaan organisasi/partai sudah tercatat.");return;}
    const party=(game.politicalParties||[]).find(item=>item.id===partyId);
    if(!party){game.toast("Pilih partai yang tersedia terlebih dahulu.");return;}
    if(!useAction("career")) return;
    life.career.partyJoined=true;
    life.career.partyId=party.id;
    life.career.partyRole="member";
    life.career.partyJoinedAt=monthOrdinal();
    life.career.title=`Kader ${party.abbr}`;
    life.career.skill=Math.min(100,life.career.skill+3);
    life.career.history.push({positionId:"party_member",title:`Kader ${party.abbr}`,date:stamp(),elected:false});
    notify("POLITIK","Memulai perjalanan organisasi",`${life.profile.name} bergabung dengan ${party.name} sebagai kader. Keanggotaan ini bukan jabatan negara.`);
    preserve(true);
  }

  function choosePartyAffiliation(form) {
    const life=ensureLife(),data=new FormData(form);
    const party=(game.politicalParties||[]).find(item=>item.id===String(data.get("partyId")));
    if(!life.career.partyJoined||!party){game.toast("Afiliasi partai tidak valid.");return;}
    if(!useAction("career")) return;
    life.career.partyId=party.id;
    life.career.partyRole="member";
    life.career.partyJoinedAt=monthOrdinal();
    life.career.title=`Kader ${party.abbr}`;
    notify("POLITIK","Afiliasi partai dicatat",`Keanggotaan lama dilanjutkan dengan afiliasi ${party.name}.`);
    preserve(true);
  }

  function attemptPartyLeadership() {
    const life=ensureLife();
    const party=(game.politicalParties||[]).find(item=>item.id===life.career.partyId);
    const tenure=Math.max(0,monthOrdinal()-(life.career.partyJoinedAt||monthOrdinal()));
    if(!party||!life.career.partyJoined||tenure<24||life.career.reputation<60||life.career.skill<55) {
      game.toast("Syarat pemilihan pimpinan partai belum terpenuhi.");
      return;
    }
    if(life.career.partyRole==="chair"){game.toast("Kamu sudah menjadi pimpinan partai dalam simulasi.");return;}
    if(!useAction("career")) return;
    life.career.partyLeadershipAttempts++;
    const chance=Math.min(.75,Math.max(.15,(life.career.reputation*.45+life.career.skill*.35+life.family.reputation*.2)/100));
    if(Math.random()<chance) {
      life.career.partyRole="chair";
      life.career.title=`Ketua ${party.abbr}`;
      life.career.reputation=Math.min(100,life.career.reputation+2);
      life.career.history.push({positionId:"party_chair",title:`Terpilih sebagai pimpinan ${party.abbr}`,date:stamp(),elected:false});
      notify("POLITIK","Pemilihan pimpinan internal",`Kader terpilih memimpin ${party.name} dalam simulasi. Kini dapat menetapkan posisi koalisi atau oposisi.`);
    } else {
      life.career.skill=Math.min(100,life.career.skill+1);
      notify("POLITIK","Pemilihan internal belum berhasil",`Hasil pemilihan pimpinan ${party.name} belum berpihak. Reputasi dan jejaring organisasi dapat dibangun sebelum mencoba kembali.`);
    }
    preserve(true);
  }

  function submitPartyCoalition(form) {
    const life=ensureLife(),party=(game.politicalParties||[]).find(item=>item.id===life.career.partyId);
    const side=String(new FormData(form).get("side")||"");
    if(!party||life.career.partyRole!=="chair"||!["government","opposition","swing"].includes(side)) {
      game.toast("Hanya pimpinan partai yang dapat menetapkan sikap koalisi.");
      return;
    }
    if(!useAction("career")) return;
    if(!game.setPartyCoalition(party.id,side)){game.toast("Sikap koalisi tidak dapat disimpan.");return;}
    const seats=(game.state.partyElectionResults.find(item=>item.id===party.id)||{seats:0}).seats;
    game.state.parliament=Math.max(0,Math.min(100,game.state.parliament+(side==="government"?Math.min(3,seats/100):side==="opposition"?-Math.min(2,seats/120):0)));
    const label=side==="government"?"koalisi pemerintah":side==="opposition"?"oposisi":"belum menentukan sikap";
    notify("POLITIK",`${party.abbr} menetapkan posisi`,`${party.name} memilih ${label}. Dampak pada dukungan parlemen dihitung dari komposisi kursi simulasi.`);
    preserve(true);
  }

  function submitPartyNomination(form) {
    const life=ensureLife(),data=new FormData(form);
    const party=(game.politicalParties||[]).find(item=>item.id===life.career.partyId);
    const position=positions.find(item=>item.id===String(data.get("position")));
    const candidate=String(data.get("candidate")||"");
    if(!party||life.career.partyRole!=="chair"||!position||!position.elected||!["player","npc"].includes(candidate)) {
      game.toast("Hanya pimpinan partai yang dapat menetapkan calon untuk jabatan terpilih.");
      return;
    }
    if(!useAction("career")) return;
    life.career.partyNomination={positionId:position.id,candidate,year:game.state.year};
    if(candidate==="npc") {
      const result=game.state.partyElectionResults.find(item=>item.id===party.id);
      if(result) result.support=Math.min(30,result.support+.5);
      notify("PEMILU","Partai menetapkan calon",`${party.name} mengusulkan kader lain untuk ${position.title}. Dukungan partai pada pemilu simulasi berikutnya sedikit meningkat; hasil tidak dijamin.`);
    } else {
      notify("PEMILU","Pimpinan partai mengusulkan pencalonanmu",`${party.name} menetapkanmu sebagai calon untuk ${position.title}. Kamu tetap harus memenuhi syarat dan mengikuti seleksi.`);
    }
    preserve(true);
  }

  function submitApplication(form) {
    const life=ensureLife(),data=new FormData(form);
    if(life.age<18) {game.toast("Pencalonan dan seleksi karier tersedia mulai usia 18 tahun.");return;}
    const position=positions.find(item=>item.id===String(data.get("position")));
    const vision=String(data.get("vision")||"").trim();
    if(!position) {game.toast("Pilih peluang yang tersedia.");return;}
    if(position.elected&&life.career.partyRole==="chair"&&(!life.career.partyNomination||life.career.partyNomination.positionId!==position.id||life.career.partyNomination.candidate!=="player")) {
      game.toast("Sebagai pimpinan partai, tetapkan dirimu sebagai calon untuk jabatan ini terlebih dahulu.");
      return;
    }
    if(executiveCampaignPositions.has(position.id)&&vision.length<20) {game.toast("Lengkapi visi pencalonan minimal 20 karakter.");return;}
    const reasons=positionEligibility(position);
    if(reasons.length) {game.toast(`Belum memenuhi syarat: ${reasons[0]}.`);return;}
    if(!useAction("career")) return;
    const score=positionScore(position,vision);
    const passed=score>=position.threshold;
    const previousTitle=life.career.title;
    if(!passed) {
      life.career.reputation=Math.max(0,life.career.reputation-1);
      if(position.elected) game.state.public=Math.max(0,game.state.public-.5);
      const improvement=executiveCampaignPositions.has(position.id)?"Visi, rekam jejak, dan dukungan publik dapat diperkuat.":"Kinerja, kompetensi, pengalaman, dan kualifikasi dapat ditingkatkan.";
      notify("KARIER",`Pengajuan ${position.title} belum berhasil`,`Nilai seleksi ${score}/100 belum mencapai ambang simulasi ${position.threshold}. ${improvement}`);
      game.toast(`Seleksi belum berhasil • skor ${score}/100`);
      preserve(false);
      return;
    }
    if(!position.elected&&(position.requiresPosition||position.requiresAnyPositions||position.requiresOffice)) life.career.successfulReviews=0;
    life.career.title=position.title;
    life.career.salary=(Number(position.salary)||0)*1000000;
    life.career.payBreakdown={base:life.career.salary*.7,position:life.career.salary*.2,performance:life.career.salary*.1};
    life.career.grade=position.track==="asn"?(position.id==="asn_cpns"?"CPNS (masa percobaan)":position.id==="asn_entry"?"II/b":position.title.includes("III/a")?"III/a":position.title.includes("III/b")?"III/b":position.title.includes("IV/a")?"IV/a":life.career.grade||"IV/b"):position.track==="military"?position.title:"";
    life.career.branch=position.track==="military"?(position.branch||String(data.get("branch")||"TNI AD")):life.career.branch||"";
    life.career.reputation=Math.min(100,life.career.reputation+2);
    life.career.skill=Math.min(100,life.career.skill+2);
    life.career.completed.push(position.id);
    life.career.history.push({positionId:position.id,title:position.title,date:stamp(),elected:!!position.elected});
    if(position.activeDuty) {
      life.career.activeDuty=true;
      life.career.serviceMonths=0;
    }
    if(position.elected) {
      if(position.office==="legislative") {
        game.state.parliament=Math.min(100,game.state.parliament+Math.max(.5,(score-position.threshold)/12));
      } else {
        game.state.public=Math.min(100,game.state.public+Math.max(.5,(score-position.threshold)/10));
        game.state.political=Math.min(100,game.state.political+1);
      }
      const pay=compensation(position);
      const facilities=position.office==="national"?["Kantor jabatan","Pengamanan sesuai kebutuhan","Perjalanan dinas","Rumah jabatan sesuai aturan"]:position.office==="regional"?["Kantor jabatan","Kendaraan dinas","Rumah jabatan sesuai aturan","Perjalanan dinas"]:["Kantor lembaga","Perjalanan dinas sesuai tugas"];
      life.office={active:true,title:position.title,positionId:position.id,basePosition:position.id,kind:position.office,portfolio:position.id==="minister"?String(data.get("portfolio")||"coordination"):"",termMonths:0,termLength:position.term||0,basePay:pay.basePay,allowance:pay.allowance,salary:0,facilities};
      life.terms[position.id]=(life.terms[position.id]||0)+1;
    } else if(position.office==="executive" || position.office==="regional" || position.office==="national") {
      const pay=compensation(position);
      life.office={active:true,title:position.title,positionId:position.id,basePosition:position.id,kind:position.office,portfolio:position.id==="minister"?String(data.get("portfolio")||"coordination"):"",termMonths:0,termLength:0,basePay:pay.basePay,allowance:pay.allowance,salary:0,facilities:["Kantor jabatan","Perjalanan dinas sesuai tugas"]};
    } else if(position.requiresOffice && life.office.active) {
      const pay=compensation(position);
      life.office.title=position.title;
      life.office.positionId=position.id;
      life.office.basePay=pay.basePay;
      life.office.allowance=pay.allowance;
    }
    if(stopParentSupportIfEmployed(life)) {
      notify("KELUARGA","Uang bulanan orang tua berhenti",`${life.profile.name} mulai bekerja; dukungan rutin orang tua dihentikan. Bantuan satu kali kepada orang tua tetap tersedia.`);
    }
    const program=programs.find(item=>item.id===String(data.get("program")));
    if(program&&executiveCampaignPositions.has(position.id)) {
      const draft=createDraft(program,vision);
      if(!life.drafts.some(item=>item.templateId===draft.templateId && item.name===draft.name)) life.drafts.push(draft);
    }
    life.activeTab="career";
    const appointmentTag=position.elected?"PEMILU":position.office?"JABATAN":"KARIER";
    const context=executiveCampaignPositions.has(position.id)?"Visi dan program kampanye tersimpan sebagai komitmen yang dapat dievaluasi.":position.appointment?"Penunjukan simulasi mengikuti kewenangan lembaga dan rekam kinerja.":"Tahap karier mengikuti syarat, masa kerja, kompetensi, dan evaluasi.";
    notify(appointmentTag,`${life.profile.name} mencapai tahap baru`,`${previousTitle} → ${position.title}. Skor seleksi ${score}/100. ${context}`);
    game.toast(`${position.title} berhasil • skor ${score}/100`);
    preserve(false);
  }

  function submitBusiness(form) {
    const life=ensureLife(),data=new FormData(form);
    if(life.age<18) {game.toast("Usaha simulasi dapat dimulai setelah usia 18 tahun.");return;}
    const name=String(data.get("businessName")||"").trim();
    const capital=Number(data.get("capital"))*1000000;
    if(!name || !Number.isFinite(capital) || life.cash<capital) {
      game.toast("Modal awal usaha melebihi uang yang tersedia.");
      return;
    }
    if(!useAction("career")) return;
    life.cash-=capital;
    life.business={name,capital,monthlyProfit:1.2,level:1};
    life.career.title="Pemilik usaha";
    life.career.salary=0;
    if(stopParentSupportIfEmployed(life)) {
      notify("KELUARGA","Uang bulanan orang tua berhenti",`${life.profile.name} mulai menjalankan usaha; dukungan rutin orang tua dihentikan. Bantuan satu kali kepada orang tua tetap tersedia.`);
    }
    game.state.economy=Math.min(15,game.state.economy+.05);
    game.state.unemployment=Math.max(0,game.state.unemployment-.05);
    game.state.society.businesses=Math.min(100,game.state.society.businesses+1);
    notify("USAHA",`${name} mulai beroperasi`,`Usaha dimulai dengan modal simulasi ${formatMoney(capital)}. Pendapatan dapat berubah mengikuti pengembangan usaha dan kondisi ekonomi.`);
    preserve(true);
  }

  function submitMutation(form) {
    const life=ensureLife(),data=new FormData(form);
    if(life.track!=="asn" || life.career.salary<=0) {game.toast("Mutasi tersedia untuk pemain yang sedang bertugas sebagai ASN.");return;}
    if(!useAction("career")) return;
    const destination=String(data.get("placement")||"").trim();
    if(!destination || destination===life.profile.placement) {game.toast("Pilih lokasi penugasan yang berbeda.");return;}
    const previous=life.profile.placement||life.profile.region;
    life.profile.placement=destination;
    life.career.reputation=Math.min(100,life.career.reputation+1);
    notify("ASN","Mutasi penugasan diproses",`Penugasan berpindah dari ${previous} ke ${destination}; layanan dan pengalaman karier tetap tercatat.`);
    preserve(true);
  }

  function createDraft(template,vision) {
    const s=game.state,life=ensureLife();
    const planned=String(vision||template.objective||template.name);
    const capacity=(s.fiscal*.25)+(s.parliament*.08)+(life.career.reputation*.08);
    const risk=Number(template.risk)||12;
    const cost=Number(template.cost)||1;
    const score=Math.round(Math.max(0,Math.min(100,40+capacity+Math.min(12,planned.length/20)-cost*.7-risk*.2)));
    const id=template.id||"custom";
    return {templateId:id,name:String(template.name),target:String(template.target||"Masyarakat"),region:String(template.region||life.profile.region),agency:String(template.agency||"Instansi sesuai kewenangan"),objective:planned,targetMetric:String(template.targetMetric||"Manfaat terukur"),cost,duration:Number(template.duration)||24,funding:String(template.funding||"reprioritize"),impact:{...(template.impact||{})},risk,score,status:"draft",monthsRun:0,vision:planned,scope:template.scope||(regionalProgramIds.has(id)?"shared":"national"),domain:template.domain||programDomains[id]||"shared"};
  }
  function launchDraft(draft,index) {
    const life=ensureLife();
    const canImplement=canImplementPrograms(life);
    if(!canImplement || !programAuthorized(draft,life)) {game.toast("Program ini memerlukan kewenangan yang sesuai; draf tetap tersimpan.");return;}
    if(!useAction("program")) return;
    const copy={...draft,status:"active",monthsRun:0,successFactor:draft.score>=70?1:draft.score>=50?.55:-.2};
    life.programs.push(copy);
    if(index>=0) life.drafts.splice(index,1);
    notify("PROGRAM",`Program dimulai: ${copy.name}`,`Kelayakan ${copy.score}/100 • Anggaran Rp ${copy.cost} T/tahun • ${copy.agency}. Dampak akan ditinjau bulanan.`);
    preserve(true);
  }
  function selectTemplate(id) {
    const life=ensureLife(),template=programs.find(item=>item.id===id);
    if(!template) return;
    const draft=createDraft(template,template.name);
    if(life.office.active && programAuthorized(draft,life)) launchDraft(draft,-1);
    else {
      if(life.office.active) {game.toast("Program tidak sesuai tingkat pemerintahan atau portofolio jabatan.");return;}
      if(!useAction("program")) return;
      life.drafts.push(draft);
      notify("PROGRAM",`Draf inovasi disusun: ${draft.name}`,`Sasaran: ${draft.target}. Kelayakan awal ${draft.score}/100; program menunggu jabatan dan kewenangan yang sesuai.`);
      preserve(true);
    }
  }
  function submitCustomProgram(form) {
    const life=ensureLife(),data=new FormData(form);
    const metric=String(data.get("impactMetric")||"public");
    const impacts={
      education:{education:4,public:1},health:{health:4,public:1},unemployment:{unemployment:-.7,economy:.1},
      poverty:{poverty:-.6,public:1},economy:{economy:.25,investor:1},investor:{investor:2,economy:.1},
      fiscal:{fiscal:2,public:.5},public:{public:2}
    };
    const draft=createDraft({
      id:"custom",name:String(data.get("name")||"").trim(),target:String(data.get("target")||"").trim(),
      region:String(data.get("region")||"").trim(),agency:String(data.get("agency")||"").trim(),
      cost:Number(data.get("cost")),funding:String(data.get("funding")),duration:Number(data.get("duration")),
      scope:String(data.get("scope")),domain:String(data.get("domain")),
      targetMetric:String(data.get("targetMetric")||"").trim(),objective:String(data.get("objective")||"").trim(),
      risk:15,impact:impacts[metric]||impacts.public
    },String(data.get("objective")||""));
    if(!draft.name || !draft.target || !draft.agency || draft.cost<.1 || draft.duration<6) {
      game.toast("Lengkapi detail program dengan nilai yang valid.");
      return;
    }
    if(!useAction("program")) return;
    life.drafts.push(draft);
    notify("INOVASI",`Usulan inovasi: ${draft.name}`,`Sasaran ${draft.target} • Wilayah ${draft.region} • Kelayakan awal ${draft.score}/100. Sistem menilai kapasitas, biaya dan dukungan.`);
    game.toast(`Kelayakan program ${draft.score}/100 • tersimpan sebagai draf`);
    preserve(false);
  }

  function buyAsset(id,payment="cash") {
    const life=ensureLife(),item=market.find(asset=>asset.id===id);
    if(!item) return;
    const price=item.price*1000000;
    const available=payment==="bank"?life.phone.bankBalance:life.cash;
    if(available<price) {game.toast(`Saldo ${payment==="bank"?"bank":"tunai"} belum cukup untuk membeli ${item.name}.`);return;}
    if(!useAction("finance")) return;
    if(payment==="bank") {
      life.phone.bankBalance-=price;
      recordBankTransaction(life,`Pembelian ${item.name}`,-price);
    } else life.cash-=price;
    life.assets.push({id:`${item.id}-${Date.now()}`,name:item.name,category:item.category,art:item.art,purchasePrice:price,value:price,growth:item.growth,monthsOwned:0});
    notify("KEKAYAAN",`${item.name} dibeli sebagai aset pribadi`,`Transaksi ${formatMoney(price)} dibayar ${payment==="bank"?"dari rekening bank simulasi":"dari uang tunai"} dan dicatat sebagai aset pribadi, bukan fasilitas jabatan.`);
    preserve(true);
  }
  function sellAsset(index) {
    const life=ensureLife(),asset=life.assets[index];
    if(!asset) return;
    if(!useAction("finance")) return;
    const proceeds=Math.max(0,asset.value*.9);
    life.cash+=proceeds;
    life.assets.splice(index,1);
    notify("KEKAYAAN",`${asset.name} dijual`,`Hasil penjualan simulasi ${formatMoney(proceeds)} masuk ke saldo pribadi.`);
    preserve(true);
  }
  function setLifestyle(id) {
    const life=ensureLife();
    if(!lifestyles.some(item=>item.id===id)) return;
    if(!useAction("finance")) return;
    life.lifestyle=id;
    notify("KEUANGAN","Gaya hidup diperbarui",`Anggaran pengeluaran bulanan berubah menjadi ${(lifestyles.find(item=>item.id===id).name)}.`);
    preserve(true);
  }
  function submitBankDeposit(form) {
    const life=ensureLife(),amount=Math.floor(Number(new FormData(form).get("amount")));
    if(!Number.isSafeInteger(amount)||amount<=0||amount>life.cash) {game.toast("Jumlah setoran tidak valid atau uang tunai tidak mencukupi.");return;}
    life.cash-=amount;
    life.phone.bankBalance+=amount;
    recordBankTransaction(life,"Setoran uang tunai",amount);
    notify("BANK","Setoran berhasil",`${formatMoney(amount)} dipindahkan dari uang tunai ke rekening simulasi.`);
    preserve(true);
  }
  function submitBankWithdraw(form) {
    const life=ensureLife(),amount=Math.floor(Number(new FormData(form).get("amount")));
    if(!Number.isSafeInteger(amount)||amount<=0||amount>life.phone.bankBalance) {game.toast("Jumlah penarikan tidak valid atau saldo bank tidak mencukupi.");return;}
    life.phone.bankBalance-=amount;
    life.cash+=amount;
    recordBankTransaction(life,"Penarikan ke uang tunai",-amount);
    notify("BANK","Penarikan berhasil",`${formatMoney(amount)} dipindahkan dari rekening simulasi ke uang tunai.`);
    preserve(true);
  }
  function submitBankTransfer(form) {
    const life=ensureLife(),data=new FormData(form),recipientId=String(data.get("recipient")||"");
    const amount=Math.floor(Number(data.get("amount")));
    if(!Number.isSafeInteger(amount)||amount<10000||amount>life.phone.bankBalance) {game.toast("Jumlah transfer tidak valid atau saldo bank tidak mencukupi.");return;}
    if(life.phone.transfersMonth!==stamp()) {life.phone.transfersMonth=stamp();life.phone.transfersThisMonth=0;}
    if(life.phone.transfersThisMonth>=3) {game.toast("Batas tiga transfer simulasi bulan ini sudah tercapai.");return;}
    const parent=recipientId==="parent";
    const friend=life.family.friends.find(item=>item.id===recipientId&&item.alive);
    if(parent&&life.profile.parentsAlive===false||!parent&&!friend) {game.toast("Penerima transfer tidak tersedia.");return;}
    if(parent&&!useAction("family")) return;
    life.phone.bankBalance-=amount;
    life.phone.transfersThisMonth++;
    if(parent) {
      life.profile.parentBankBalance=(Number(life.profile.parentBankBalance)||0)+amount;
      life.profile.parentWellbeing=Math.min(100,life.profile.parentWellbeing+(amount>=1000000?3:1));
      life.profile.parentRelationship=Math.min(100,life.profile.parentRelationship+(amount>=1000000?3:1));
      recordBankTransaction(life,"Transfer kepada orang tua",-amount);
      notify("BANK","Transfer kepada orang tua berhasil",`${formatMoney(amount)} ditransfer dari rekening dan dicatat pada saldo bantuan orang tua.`);
    } else {
      friend.bankBalance=(Number(friend.bankBalance)||0)+amount;
      friend.bond=Math.min(100,friend.bond+1);
      recordBankTransaction(life,`Transfer kepada ${friend.name}`,-amount);
      notify("BANK","Transfer berhasil",`${formatMoney(amount)} dikirim kepada ${friend.name}. Ikatan hubungan bertambah sedikit.`);
    }
    preserve(true);
  }
  function submitPhoneGame(form) {
    const life=ensureLife(),stake=Math.floor(Number(new FormData(form).get("stake")));
    const netWorthBeforeBet=netWorth();
    const phone=life.phone;
    const maxBet=Math.min(phone.bankBalance,Math.max(10000,Math.floor(Math.max(0,netWorthBeforeBet)*.05)));
    if(phone.lastBetMonth===stamp()) {game.toast("Permainan dibatasi satu taruhan per bulan simulasi.");return;}
    if(!Number.isSafeInteger(stake)||stake<10000||stake>maxBet) {game.toast("Taruhan di luar batas saldo atau batas 5% kekayaan bersih.");return;}
    phone.bankBalance-=stake;
    const won=Math.random()<.25;
    const payout=won?stake*3:0;
    if(payout) phone.bankBalance+=payout;
    phone.lastBetMonth=stamp();
    const net=payout-stake;
    phone.gamblingHistory.push({date:stamp(),stake,net,won});
    phone.gamblingHistory=phone.gamblingHistory.slice(-30);
    recordBankTransaction(life,"Taruhan permainan simulasi",-stake);
    if(payout) recordBankTransaction(life,"Hadiah permainan simulasi",payout);
    notify("PERMAINAN SIMULASI",won?"Kemenangan acak":"Taruhan kalah",won?`Hadiah ${formatMoney(payout)} masuk ke rekening. Hasil tetap acak dan kemenangan tidak dijamin.`:`Taruhan ${formatMoney(stake)} hilang. Permainan memiliki peluang kalah dan dibatasi satu kali per bulan.`);
    preserve(true);
  }
  function submitLoan(form) {
    const life=ensureLife(),data=new FormData(form);
    const amount=Number(data.get("amount"))*1000000;
    if(!Number.isFinite(amount) || amount<=0 || amount>500000000) {game.toast("Nilai pinjaman berada di luar batas simulasi.");return;}
    if(!useAction("finance")) return;
    life.cash+=amount;
    life.debt+=amount;
    notify("KEUANGAN","Pinjaman pribadi tercatat",`Kewajiban ${formatMoney(amount)} ditambahkan. Cicilan dan bunga mengurangi arus kas bulanan.`);
    preserve(true);
  }
  function repayDebt() {
    const life=ensureLife(),amount=Math.min(life.debt,life.cash,5000000);
    if(amount<=0){game.toast("Tidak ada saldo atau utang yang dapat dibayar.");return;}
    if(!useAction("finance")) return;
    life.cash-=amount;
    life.debt-=amount;
    notify("KEUANGAN","Cicilan pokok dibayar",`${formatMoney(amount)} digunakan untuk mengurangi utang pribadi.`);
    preserve(true);
  }
  function declareWealth() {
    const life=ensureLife(),year=game.state.year;
    if(!life.office.active){game.toast("Pelaporan kekayaan tersedia untuk jabatan yang diwajibkan model.");return;}
    if(life.lastDeclarationYear===year){game.toast("Pelaporan simulasi tahun ini sudah dilakukan.");return;}
    if(!useAction("finance")) return;
    const expected=life.initialCash+life.earnedTotal;
    const wealth=life.cash+life.assets.reduce((sum,item)=>sum+item.value,0);
    const gap=Math.max(0,wealth-expected);
    life.auditRisk=Math.min(100,Math.max(5,Math.round(gap/Math.max(1,wealth)*100)+life.debt/Math.max(1,wealth)*5));
    life.lastDeclarationYear=year;
    if(life.auditRisk>=65) {
      life.career.reputation=Math.max(0,life.career.reputation-5);
      game.state.political=Math.max(0,game.state.political-1);
      notify("PENGAWASAN","Pemeriksaan kewajaran harta dimulai",`Ketidaksesuaian catatan penghasilan dan kekayaan memicu klarifikasi/audit simulasi. Risiko ${life.auditRisk}%.`);
    } else {
      life.career.reputation=Math.min(100,life.career.reputation+1);
      notify("AKUNTABILITAS","Laporan kekayaan tercatat",`Aset pribadi dan kewajiban dicatat untuk pelaporan tahunan. Risiko pemeriksaan simulasi ${life.auditRisk}%.`);
    }
    preserve(true);
  }
  function endOffice() {
    const life=ensureLife();
    if(!life.office.active) {game.toast("Tidak ada jabatan aktif untuk diakhiri.");return;}
    const oldTitle=life.office.title;
    life.office={...createLife().office};
    life.career.title=`Mantan ${oldTitle}`;
    life.career.salary=0;
    life.career.payBreakdown={base:0,position:0,performance:0};
    notify("JABATAN",`${oldTitle} berakhir`,`Fasilitas negara dikembalikan; aset pribadi tetap terpisah dari jabatan.`);
    preserve(true);
  }
  function leaveService() {
    const life=ensureLife();
    if(!life.career.activeDuty) {game.toast("Tidak ada dinas aktif.");return;}
    if(!useAction("career")) return;
    life.career.activeDuty=false;
    life.career.title="Purnatugas / beralih ke jalur sipil";
    life.career.salary=0;
    life.career.payBreakdown={base:0,position:0,performance:0};
    life.career.history.push({positionId:"service_exit",title:"Pensiun / pengunduran diri dari dinas aktif",date:stamp(),elected:false});
    life.track="politics";
    notify("KARIER","Masa dinas aktif diakhiri",`${life.profile.name} dapat mengejar jalur pemerintahan sipil sesuai proses dan persyaratan yang berlaku.`);
    preserve(true);
  }

  function monthlyProgram(program,state) {
    if(program.status!=="active") return;
    const life=ensureLife();
    program.monthsRun++;
    const monthlyCost=(Number(program.cost)||0)/12;
    if(program.funding==="debt") {
      state.spending+=monthlyCost;
      state.debtRatio=Math.max(0,state.debtRatio+monthlyCost/17600*100);
    } else if(program.funding==="revenue") {
      state.spending+=monthlyCost;
      state.revenue+=monthlyCost*.65;
    } else {
      state.spending+=monthlyCost*.35;
    }
    const progressFactor=(Number(program.successFactor)||0)/Math.max(1,Number(program.duration)||24);
    Object.entries(program.impact||{}).forEach(([key,total])=>{
      const change=Number(total)*progressFactor;
      if(Number.isFinite(state[key])) state[key]=Math.max(0,Math.min(key==="inflation"?20:100,state[key]+change));
      else if(key==="health") state.life.health=Math.max(0,Math.min(100,state.life.health+change));
      else if(key==="education") state.life.educationIndex=Math.max(0,Math.min(100,state.life.educationIndex+change));
    });
    life.auditRisk=Math.min(100,life.auditRisk+Math.max(0,program.risk-10)*.01);
    if(program.monthsRun>=program.duration) {
      program.status=program.successFactor>=.8?"success":program.successFactor<0?"failed":"partial";
      const result=program.status==="success"?"mencapai sebagian besar target":program.status==="partial"?"mencapai sebagian target dengan kendala":"tidak mencapai target utama";
      if(program.status==="success") {
        state.public=Math.min(100,state.public+1);
        state.parliament=Math.min(100,state.parliament+.5);
      } else {
        state.public=Math.max(0,state.public-(program.status==="failed"?2:.5));
        state.parliament=Math.max(0,state.parliament-(program.status==="failed"?1:.3));
        state.activePetitions=Math.min(12,state.activePetitions+(program.status==="failed"?2:1));
      }
      if(program.status==="failed") life.auditRisk=Math.min(100,life.auditRisk+10);
      notify(program.status==="failed"?"PENGAWASAN":"EVALUASI",`Evaluasi program: ${program.name}`,`Program ${result}. Kelayakan awal ${program.score}/100; belanja, kritik publik, dukungan parlemen dan risiko pengawasan tercatat.`);
    }
  }
  function monthlyDeathRisk(age,health) {
    if(age<75) return 0;
    return Math.min(.25,.002+(age-75)*.0025+(100-Math.max(0,Math.min(100,health)))*.0005);
  }
  function renderSuccession(life) {
    const report=life.pendingSuccession?life.pendingSuccession.summary:life.gameOver;
    const children=life.pendingSuccession?life.family.children.filter(child=>life.pendingSuccession.childIds.includes(child.id)&&child.alive):[];
    if(life.gameOver) return `<div class="succession-card"><span class="eyebrow">AKHIR PERJALANAN</span><h1 id="successionTitle">Tidak ada penerus hidup</h1><p>${escapeHtml(report.message)}</p><div class="succession-summary"><strong>${escapeHtml(report.name)}</strong><span>${report.age} tahun • ${escapeHtml(report.title)}</span><span>Harta bersih terakhir ${formatMoney(report.netWorth)}</span></div><p>Riwayat keluarga dan permainan tersimpan sampai kamu memulai permainan baru.</p><button class="life-primary" type="button" data-new-game>Mulai permainan baru <span>→</span></button></div>`;
    return `<div class="succession-card"><span class="eyebrow">PERGANTIAN GENERASI • ${escapeHtml(report.date)}</span><h1 id="successionTitle">Kehidupan ${escapeHtml(report.name)} berakhir</h1><p>${escapeHtml(report.message)}</p>
      <div class="succession-summary"><strong>${report.age} tahun • ${escapeHtml(report.title)}</strong><span>Kekayaan bersih ${formatMoney(report.netWorth)}</span><span>Warisan dibagi rata kepada ${children.length} anak yang masih hidup</span></div>
      <h2>Pilih karakter penerus</h2><p>Setiap anak menerima bagian yang sama. Karier dan pendidikan anak tetap berjalan; jabatan orang tua tidak diwariskan.</p>
      <div class="successor-grid">${children.map(child=>`<button class="successor-card" type="button" data-successor="${escapeHtml(child.id)}"><span class="eyebrow">${child.age<18?"DI BAWAH 18 TAHUN":"DEWASA"}</span><strong>${escapeHtml(child.name)}</strong><span>${child.age} tahun • ${escapeHtml(child.office.active?child.office.title:child.education.enrolled?`Mahasiswa ${child.education.degree.toUpperCase()}`:child.business?`Pengusaha • ${child.business.name}`:child.career.title||childSchoolStage(child.age))}</span><small>Pendidikan: ${escapeHtml(child.education.stage||childSchoolStage(child.age))} • Kesehatan ${Math.round(child.health)}/100</small><b>Bagian bersih ${formatMoney(child.inheritance?child.inheritance.netValue:0)}</b><span class="successor-select">Lanjutkan sebagai penerus →</span></button>`).join("")}</div>
    </div>`;
  }
  function createInheritanceShare(life,heirCount) {
    const percent=1/heirCount;
    const assets=life.assets.map(asset=>({...asset,name:`${asset.name} • bagian warisan`,value:(Number(asset.value)||0)*percent,purchasePrice:(Number(asset.purchasePrice)||0)*percent,inheritanceShare:percent,monthsOwned:0}));
    const business=life.business?{...life.business,capital:(Number(life.business.capital)||0)*percent,monthlyProfit:(Number(life.business.monthlyProfit)||0)*percent,ownershipShare:percent}:null;
    const cash=(Number(life.cash)||0)*percent;
    const debt=(Number(life.debt)||0)*percent;
    const assetValue=assets.reduce((sum,asset)=>sum+asset.value,0);
    const netValue=cash+assetValue+(business?business.capital:0)-debt;
    return {percent,cash,debt,assets,business,netValue,familyReputation:life.family.reputation||life.career.reputation||50};
  }
  function mergeBusinesses(current,inherited) {
    if(!current) return inherited?{...inherited}:null;
    if(!inherited) return {...current};
    return {
      name:`${current.name} & ${inherited.name} (bagian warisan)`,
      capital:(Number(current.capital)||0)+(Number(inherited.capital)||0),
      monthlyProfit:(Number(current.monthlyProfit)||0)+(Number(inherited.monthlyProfit)||0),
      level:Math.max(Number(current.level)||1,Number(inherited.level)||1),
      ownershipShare:Math.min(1,(Number(current.ownershipShare)||1)+(Number(inherited.ownershipShare)||0))
    };
  }
  function chooseSuccessor(id) {
    const life=ensureLife();
    if(!life.pendingSuccession) {game.toast("Tidak ada pergantian generasi yang menunggu.");return;}
    const child=life.family.children.find(item=>item.id===id&&item.alive);
    if(!child||!life.pendingSuccession.childIds.includes(id)) {game.toast("Penerus yang dipilih tidak ditemukan.");return;}
    const report=life.pendingSuccession.summary;
    const deceased={...life.profile};
    const siblings=life.family.children.filter(item=>item.id!==id&&item.alive);
    const inherited=child.inheritance||{cash:0,debt:0,assets:[],business:null,netValue:0,percent:0,familyReputation:50};
    const ownCash=child.cash,ownDebt=child.debt;
    const ownAssets=child.assets.map(asset=>({...asset}));
    const ownBusiness=child.business?{...child.business}:null;
    life.generation=(life.generation||1)+1;
    life.family={
      children:child.children.map(item=>normalizeChild(item)),
      siblings:siblings.map(item=>normalizeChild(item)),
      friends:[],partnerId:"",marriedAt:"",pregnancy:null,
      history:life.family.history.slice(),
      generation:life.generation,
      reputation:Math.min(100,Math.max(child.familyReputation||50,inherited.familyReputation||50))
    };
    life.profile={
      name:child.name,birthDate:child.birthDate,gender:child.gender,
      region:child.region||deceased.region,placement:child.region||deceased.region,
      family:inherited.netValue>100000000?"berada":"menengah",
      parents:`${deceased.name} (almarhum/almarhumah)`,
      economy:inherited.netValue>100000000?"Stabil":"Menengah",
      home:"Hunian keluarga • warisan tercatat",
      children:life.family.children.length,
      parentIncomeMonthly:0,parentMonthlySupport:0,parentTuitionCoverage:0,
      parentSupportActive:false,parentSupportStoppedAt:stamp(),parentsAlive:false,
      parentWellbeing:0,parentRelationship:child.relationship||50,kipEligible:false,
      personality:child.personality,familyReputation:life.family.reputation
    };
    life.age=child.age;
    life.health=child.health;
    life.cash=ownCash+inherited.cash;
    life.debt=ownDebt+inherited.debt;
    life.assets=ownAssets.concat(inherited.assets.map(asset=>({...asset})));
    life.business=mergeBusinesses(ownBusiness,inherited.business);
    life.career={...createLife().career,...child.career,completed:child.career.completed.slice(),history:child.career.history.slice()};
    life.education={...createLife().education,...child.education};
    life.office={...createLife().office,...child.office,facilities:child.office.facilities.slice()};
    life.track=child.career.track||"";
    life.initialCash=life.cash;
    life.monthsAlive=Math.max(0,(life.age-18)*12);
    life.monthStamp=stamp();
    life.actions=[];
    life.eventSystem=createLife().eventSystem;
    life.activeTab="profile";
    life.family.reputation=Math.min(100,life.family.reputation+Math.round(inherited.familyReputation*.05));
    life.generationReport={
      name:report.name,age:report.age,title:report.title,date:report.date,netWorth:report.netWorth,
      message:`${report.name} wafat pada usia ${report.age} tahun. ${child.name} melanjutkan generasi ke-${life.generation} dengan bagian warisan ${Math.round(inherited.percent*100)}% (${formatMoney(inherited.netValue)} bersih).`,
      inheritanceText:`Saldo ${formatMoney(inherited.cash)} • aset ${formatMoney(inherited.assets.reduce((sum,item)=>sum+item.value,0))} • usaha ${formatMoney(inherited.business?inherited.business.capital:0)} • kewajiban ${formatMoney(inherited.debt)}.`
    };
    life.pendingSuccession=null;
    life.gameOver=null;
    notify("REGENERASI",`${child.name} melanjutkan perjalanan`,life.generationReport.message);
    const saved=game.save();
    game.render();
    game.toast(saved?"Generasi baru dimulai dan pembagian warisan tersimpan.":"Generasi baru dimulai, tetapi simpanan gagal diperbarui.");
  }
  function handleCharacterDeath(life) {
    const children=life.family.children.filter(child=>child.alive);
    const title=life.office.active?life.office.title:life.career.title;
    const totalAssets=life.assets.reduce((sum,asset)=>sum+(Number(asset.value)||0),0)+(life.business?Number(life.business.capital)||0:0);
    const summary={
      name:life.profile.name,age:life.age,title,date:formatMonthStamp(stamp()),
      netWorth:life.cash+totalAssets-life.debt,
      message:`${life.profile.name} meninggal dunia pada usia ${life.age} tahun setelah risiko kesehatan meningkat seiring usia.`
    };
    life.family.history.push({name:summary.name,age:summary.age,title:summary.title,date:summary.date,childCount:children.length,netWorth:summary.netWorth});
    life.family.history=life.family.history.slice(-30);
    notify("KELUARGA",`Kabar duka: ${summary.name}`,`${summary.message} Kekayaan bersih tercatat ${formatMoney(summary.netWorth)}.`);
    life.office={...createLife().office};
    if(!children.length) {
      life.gameOver={...summary,message:`${summary.message} Tidak ada anak kandung yang masih hidup untuk melanjutkan generasi. Riwayat dan harta bersih terakhir (${formatMoney(summary.netWorth)}) tetap tersimpan.`};
      life.pendingSuccession=null;
      return;
    }
    const share=createInheritanceShare(life,children.length);
    children.forEach(child=>{child.inheritance=JSON.parse(JSON.stringify(share));});
    if(children.length===1) {
      life.pendingSuccession={childIds:[children[0].id],summary};
      chooseSuccessor(children[0].id);
      return;
    }
    life.pendingSuccession={childIds:children.map(child=>child.id),summary};
  }
  function updateSocialWorld(life,state) {
    const system=life.eventSystem;
    life.family.friends.forEach(friend=>{
      if(!friend.alive) return;
      friend.experienceMonths++;
      if(state.month===friend.birthMonth&&system.monthKey!==stamp()) friend.age++;
      if(Math.random()<.045) {
        const oldOccupation=friend.occupation;
        friend.occupation=randomItem(socialJobs.filter(job=>job!==oldOccupation));
        friend.salary=Math.max(3000000,Math.round(friend.salary*(.92+Math.random()*.24)));
        friend.careerReputation=Math.min(100,friend.careerReputation+1+Math.floor(Math.random()*3));
        friend.recentChange=`Karier berkembang sebagai ${friend.occupation}`;
        system.npcPulse.push({text:`${friend.name} berpindah peran menjadi ${friend.occupation}`,month:stamp(),friendId:friend.id});
      } else if(Math.random()<.025) {
        friend.bond=Math.max(0,friend.bond-1);
        friend.recentChange="Sedang sibuk dengan urusan pribadi";
      } else if(Math.random()<.08) {
        friend.bond=Math.min(100,friend.bond+1);
        friend.recentChange="Mengirim kabar dan tetap menjaga pertemanan";
      }
    });
    const partner=currentPartner(life);
    if(partner&&life.family.marriedAt) {
      if(life.cash<1000000) partner.bond=Math.max(0,partner.bond-1);
      else if(Math.random()<.45) partner.bond=Math.min(100,partner.bond+1);
      if(Math.random()<.035) {
        partner.salary=Math.round(partner.salary*(1.01+Math.random()*.04));
        partner.careerReputation=Math.min(100,partner.careerReputation+1);
        partner.recentChange="Mendapat tanggung jawab baru dalam pekerjaan";
        system.npcPulse.push({text:`Karier ${partner.name} berkembang; kontribusi rumah tangga berubah`,month:stamp(),friendId:partner.id});
      }
    }
    system.npcPulse=system.npcPulse.slice(-8);
    const pregnancy=life.family.pregnancy;
    if(pregnancy&&pregnancy.dueMonth<=monthOrdinal()) {
      const gender=Math.random()<.5?"Perempuan":"Laki-laki";
      const firstName=randomItem(childNames[gender]);
      const surname=String(life.profile.name).trim().split(/\s+/).slice(-1)[0];
      let name=`${firstName} ${surname}`;
      let suffix=2;
      while(life.family.children.some(child=>child.name===name)) name=`${firstName} ${surname} ${suffix++}`;
      const birth=currentMonthEnd();
      const birthDate=`${birth.getFullYear()}-${String(birth.getMonth()+1).padStart(2,"0")}-${String(birth.getDate()).padStart(2,"0")}`;
      life.family.children.push(createChildRecord(name,birthDate,gender,life.profile.placement||life.profile.region,life));
      life.profile.children=life.family.children.filter(child=>child.alive).length;
      life.family.pregnancy=null;
      notify("KELUARGA",`Kelahiran ${name}`,`${life.profile.name} dan ${partner?partner.name:"pasangannya"} menyambut anggota keluarga baru. Tahap tumbuh kembang dan pendidikan akan berjalan otomatis.`);
    }
  }
  function monthAdvanced(event) {
    const life=ensureLife(),state=event.detail.state;
    if(life.pendingSuccession||life.gameOver) return;
    const oldAge=life.age;
    const studiedLastMonth=life.actions.includes(`${life.monthStamp}:study`);
    const kipSupport=monthlyKipAllowance(life);
    life.monthsAlive++;
    life.age=currentAge();
    life.family.children.forEach(updateChildLife);
    updateSocialWorld(life,state);
    life.profile.children=life.family.children.filter(child=>child.alive).length;
    if(life.age<18) life.education.stage=childSchoolStage(life.age);
    if(life.age>=18&&oldAge<18) notify("KEHIDUPAN",`${life.profile.name} telah berusia 18 tahun`,"Pendidikan tinggi dan pilihan jalur karier kini tersedia. Pilih jalur yang sesuai untuk memulai fase dewasa.");
    if(life.age>=60) life.health=Math.max(0,life.health-(life.age>=75?.08:.025));
    life.career.experienceMonths+=life.career.salary>0 || life.office.active || life.business || life.career.partyJoined?1:0;
    if(life.career.activeDuty) life.career.serviceMonths++;
    if(life.office.active && life.office.termLength) {
      life.office.termMonths++;
      if(life.office.termMonths>=life.office.termLength) {
        const title=life.office.title;
        life.office={...createLife().office};
        life.career.title=`Mantan ${title}`;
        notify("PEMILU",`Masa tugas berakhir: ${title}`,`Periode simulasi berakhir setelah 5 tahun. Fasilitas jabatan dikembalikan; pemilihan ulang harus memenuhi syarat.`);
      }
    }
    if(life.education.enrolled) {
      life.education.months++;
      life.education.studyMonths++;
      if(studiedLastMonth) life.education.studyThisTerm++;
      if(life.education.months%6===0) {
        const tuition=life.education.tuition*1000000*(1-life.education.scholarship/100);
        const parentShare=life.education.funding==="parents"&&life.profile?tuition*Math.max(0,Math.min(1,life.profile.parentTuitionCoverage||0)):0;
        const studentTuition=Math.max(0,tuition-parentShare);
        if(life.cash>=studentTuition) life.cash-=studentTuition;
        else {life.debt+=studentTuition-life.cash;life.cash=0;}
        if(life.education.studyThisTerm>=2) {
          life.education.gpa=Math.min(4,life.education.gpa+.12+(life.education.organization?.04:0));
          if(life.education.achievements>0) life.education.gpa=Math.min(4,life.education.gpa+.03);
          life.education.months+=life.education.months>=life.education.duration?0:0;
        } else {
          life.education.months-=6;
          life.education.repeats++;
          life.education.gpa=Math.max(0,life.education.gpa-.12);
          notify("PENDIDIKAN","Semester perlu diulang",`${life.profile?life.profile.name:"Pemain"} belum mengumpulkan kegiatan belajar yang cukup; progres semester ditahan.`);
        }
        life.education.studyThisTerm=0;
        if(life.education.months>=life.education.duration && life.education.gpa>=2) {
          const degree=degrees.find(item=>item.id===life.education.degree)||degrees[0];
          const university=universities.find(item=>item.id===life.education.university);
          if(!life.education.degreesEarned.some(item=>item.id===degree.id&&item.date===stamp()&&item.major===life.education.major)) {
            life.education.degreesEarned.push({id:degree.id,name:degree.name,major:life.education.major,university:university?university.name:life.education.university||"",gpa:life.education.gpa,rank:degree.rank,date:stamp()});
          }
          life.education.enrolled=false;
          life.education.highestRank=Math.max(life.education.highestRank,degree.rank);
          life.career.skill=Math.min(100,life.career.skill+6);
          life.career.reputation=Math.min(100,life.career.reputation+2);
          notify("PENDIDIKAN",`${degree.name} berhasil diselesaikan`,`${life.profile?life.profile.name:"Pemain"} lulus ${life.education.major} dengan IPK ${life.education.gpa.toFixed(2)}. Kualifikasi membuka peluang karier baru.`);
        } else if(life.education.months>=life.education.duration && life.education.gpa<2) {
          life.education.months=Math.max(0,life.education.duration-6);
          life.education.repeats++;
        }
      }
    }
    if(stopParentSupportIfEmployed(life)) {
      notify("KELUARGA","Uang bulanan orang tua berhenti",`${life.profile.name} mulai bekerja; dukungan rutin orang tua dihentikan. Bantuan satu kali kepada orang tua tetap tersedia.`);
    }
    const lifestyle=lifestyles.find(item=>item.id===life.lifestyle)||lifestyles[0];
    const gross=totalIncome();
    const tax=gross*.1;
    const familySupport=monthlyParentSupport(life);
    const household=lifestyle.cost*1000000;
    const childExpenses=childCost(life);
    const assetMaintenance=life.assets.reduce((sum,item)=>sum+(item.category==="Kendaraan"?250000:item.category==="Properti"?400000:0),0);
    const educationCost=(life.education.enrolled?750000:0)+childExpenses;
    life.cash+=gross-tax+familySupport+kipSupport+monthlyPartnerContribution(life)-household-educationCost-assetMaintenance;
    life.earnedTotal+=Math.max(0,gross-tax);
    if(life.cash<0){life.debt+=Math.abs(life.cash);life.cash=0;}
    if(life.debt>0) life.debt*=1.006;
    life.assets.forEach(asset=>{
      const growth=Number(asset.growth)||0;
      const marketShift=asset.category==="Investasi"?Math.max(-.03,Math.min(.03,state.economy/1000+growth)):growth;
      asset.value=Math.max(0,asset.value*(1+marketShift));
      asset.monthsOwned++;
    });
    life.auditRisk=Math.max(0,life.auditRisk-(life.lastDeclarationYear===state.year?2:0));
    life.programs.forEach(program=>monthlyProgram(program,state));
    if(life.age>oldAge) notify("KEHIDUPAN",`Selamat ulang tahun, ${life.profile?life.profile.name:"Pemain"}`,`Usia kini ${life.age} tahun. Pendidikan, pekerjaan dan pilihan karier membentuk peluang berikutnya.`);
    if(life.age>=75&&oldAge<75) notify("KESEHATAN","Risiko kesehatan usia lanjut meningkat","Mulai usia 75 tahun, kesehatan karakter memengaruhi peluang kematian bulanan. Periksa kondisi karakter dan siapkan data keluarga.");
    if(life.profile && state.month===11 && life.office.active && life.lastDeclarationYear<state.year) {
      life.auditRisk=Math.min(100,life.auditRisk+10);
      life.career.reputation=Math.max(0,life.career.reputation-1);
      notify("AKUNTABILITAS","Pelaporan kekayaan belum tercatat","Kewajiban pelaporan tahunan terlewat dalam simulasi; risiko pengawasan dan reputasi meningkat.");
    }
    const maxRetirement=life.track==="military"?58:life.track==="asn"?(life.career.title.startsWith("Pimpinan tinggi ")?60:58):100;
    if(life.age>=maxRetirement && (life.career.activeDuty||life.track==="asn") && life.career.salary>0) {
      life.career.salary=0;
      life.career.activeDuty=false;
      life.career.title=`Purnatugas • ${life.career.title}`;
      life.career.payBreakdown={base:0,position:0,performance:0};
      if(life.office.active) life.office={...createLife().office};
      notify("PURNATUGAS","Masa tugas karier berakhir",`Batas usia pensiun simulasi tercapai pada usia ${life.age}. Fasilitas jabatan dikembalikan.`);
    }
    if(Math.random()<monthlyDeathRisk(life.age,life.health)) handleCharacterDeath(life);
    life.monthStamp=stamp();
    life.actions=[];
  }

  appShell.addEventListener("click",event=>{
    const phoneApp=event.target.closest("[data-phone-open]");
    if(phoneApp) {
      const app=phoneApp.dataset.phoneOpen;
      if(!["bank","games"].includes(app)) throw new Error(`Aplikasi ponsel ${app} tidak dikenal.`);
      ensureLife().phone.activeApp=app;
      preserve(false);
      return;
    }
    if(event.target.closest("[data-phone-home]")) {
      ensureLife().phone.activeApp="home";
      preserve(false);
      return;
    }
    const tab=event.target.closest("[data-life-tab]");
    if(tab){ensureLife().activeTab=tab.dataset.lifeTab;render();return;}
    const friendContact=event.target.closest("[data-friend-contact]");
    if(friendContact){contactFriend(friendContact.dataset.friendContact);return;}
    const friendDate=event.target.closest("[data-friend-date]");
    if(friendDate){startRelationship(friendDate.dataset.friendDate);return;}
    if(event.target.closest("[data-propose]")){proposeMarriage();return;}
    if(event.target.closest("[data-conceive]")){tryConceive();return;}
    const childBond=event.target.closest("[data-child-bond]");
    if(childBond){
      const life=ensureLife();
      const child=life.family.children.find(item=>item.id===childBond.dataset.childBond);
      if(!child||!child.alive){game.toast("Data anak tidak ditemukan.");return;}
      if(!useAction("family")) return;
      child.relationship=Math.min(100,child.relationship+5);
      life.family.reputation=Math.min(100,life.family.reputation+1);
      notify("KELUARGA",`Waktu bersama ${child.name}`,`Hubungan keluarga meningkat menjadi ${Math.round(child.relationship)}/100.`);
      preserve(true);
      return;
    }
    const destination=event.target.closest("[data-region]");
    if(destination){
      const life=ensureLife(),cost=500000;
      if(life.cash<cost){game.toast(`Pindah lokasi simulasi memerlukan ${formatMoney(cost)}.`);return;}
      if(!useAction("travel")) return;
      life.cash-=cost;
      life.profile.placement=destination.dataset.region;
      life.career.history.push({positionId:"regional_movement",title:`Penempatan simulasi ke ${destination.dataset.region}`,date:stamp(),elected:false});
      notify("PERJALANAN",`Lokasi diperbarui: ${destination.dataset.region}`,`Biaya perpindahan simulasi ${formatMoney(cost)} dicatat.`);
      preserve(true);
      return;
    }
    const destinationView=event.target.closest("[data-goto-view]");
    if(destinationView){
      const button=document.querySelector(`.nav-item[data-view="${destinationView.dataset.gotoView}"]`);
      if(!button) throw new Error(`Menu ${destinationView.dataset.gotoView} tidak ditemukan.`);
      button.click();
      return;
    }
    if(event.target.closest("[data-time-advance]")) { document.getElementById("advanceTime").click();return; }
    if(event.target.closest("[data-settings-save]")) { document.getElementById("saveButton").click();return; }
    if(event.target.closest("[data-settings-reset]")) { document.getElementById("resetButton").click();return; }
    if(event.target.closest("[data-pwa-install]")) { document.getElementById("installAppButton").click();return; }
    const track=event.target.closest("[data-track]");
    if(track){
      const life=ensureLife();
      if(life.age<18){game.toast("Jalur karier dapat dipilih mulai usia 18 tahun.");return;}
      if(life.career.activeDuty && track.dataset.track!=="military"){game.toast("Prajurit aktif harus purnatugas atau mengundurkan diri sebelum beralih ke jalur sipil.");return;}
      if(life.track==="asn" && life.career.salary>0 && track.dataset.track!=="asn"){game.toast("Akhiri atau pensiunkan status ASN aktif sebelum berpindah ke jalur lain.");return;}
      life.track=track.dataset.track;
      if(life.track==="education" && life.education.enrolled) life.career.title=`Mahasiswa ${life.education.degree.toUpperCase()}`;
      preserve(true);
      return;
    }
    const action=event.target.closest("[data-action]");
    if(action){
      const life=ensureLife();
      if(action.dataset.action==="join-party") {
        const select=action.closest(".party-join-box")?.querySelector("[name='partyId']");
        joinParty(select?select.value:"");
      }
      if(action.dataset.action==="party-leadership") attemptPartyLeadership();
      if(action.dataset.action==="prepare-cpns" || action.dataset.action==="prepare-military"){
        if(!useAction("career")) return;
        life.career.skill=Math.min(100,life.career.skill+5);
        life.career.reputation=Math.min(100,life.career.reputation+1);
        notify(life.track==="asn"?"ASN":"TNI","Persiapan seleksi dilakukan","Kompetensi dan kesiapan seleksi meningkat; hasil penerimaan tetap bergantung pada ambang dan persyaratan.");
        preserve(true);
      }
      if(action.dataset.action==="career-training" || action.dataset.action==="military-training"){
        if(!useAction("career")) return;
        life.career.skill=Math.min(100,life.career.skill+4);
        life.career.reputation=Math.min(100,life.career.reputation+1);
        life.career.performance=Math.min(100,life.career.performance+2);
        notify(life.track==="asn"?"ASN":life.track==="military"?"TNI":"KARIER","Pendidikan dan pelatihan selesai","Kompetensi meningkat dan catatan pengembangan kerja diperbarui; evaluasi kinerja tetap dilakukan terpisah.");
        preserve(true);
      }
      if(action.dataset.action==="career-performance"){
        if(!(life.career.salary>0||life.office.active||life.business)){game.toast("Evaluasi kinerja tersedia setelah mulai bekerja atau menjabat.");return;}
        if(!useAction("career")) return;
        const score=Math.round(life.career.skill*.3+life.career.reputation*.25+life.career.performance*.45);
        life.career.performanceReviews++;
        if(score>=70) {
          life.career.successfulReviews=Math.min(2,life.career.successfulReviews+1);
          life.career.performance=Math.min(100,life.career.performance+4);
          life.career.reputation=Math.min(100,life.career.reputation+1);
        } else {
          life.career.successfulReviews=0;
          life.career.performance=Math.max(0,life.career.performance+(score>=55?1:-3));
          if(score<55) life.career.reputation=Math.max(0,life.career.reputation-1);
        }
        if(score>=75 && life.career.salary>0) {
          life.career.salary=Math.round(life.career.salary*1.01);
          if(life.career.payBreakdown) life.career.payBreakdown={base:life.career.salary*.7,position:life.career.salary*.2,performance:life.career.salary*.1};
        }
        notify("KINERJA",`Evaluasi kinerja memperoleh ${score}/100`,score>=70?`Evaluasi baik ${life.career.successfulReviews}/2 berturut-turut; dua evaluasi baik diperlukan untuk promosi jabatan.`:"Nilai belum memenuhi kategori kinerja baik; evaluasi promosi berturut-turut dimulai kembali.");
        preserve(true);
      }
      if(action.dataset.action==="military-assignment"){
        if(!useAction("career")) return;
        life.career.skill=Math.min(100,life.career.skill+2);
        life.career.experienceMonths+=1;
        notify("TNI","Penugasan militer diselesaikan","Pengalaman dan kompetensi bertambah dalam simulasi; tidak ada rincian operasi atau taktik nyata.");
        preserve(true);
      }
      if(action.dataset.action==="study"){
        if(!life.education.enrolled){game.toast("Belum ada pendidikan aktif.");return;}
        if(!useAction("study")) return;
        life.career.skill=Math.min(100,life.career.skill+.5);
        game.toast("Fokus belajar bulan ini tercatat.");
        preserve(false);
      }
      if(action.dataset.action==="admission-prep"){
        if(life.education.enrolled){game.toast("Persiapan seleksi masuk hanya tersedia sebelum mendaftar.");return;}
        if(life.career.skill>=70){game.toast("Skor minimum beasiswa prestasi sudah terpenuhi.");return;}
        if(!useAction("study")) return;
        life.career.skill=Math.min(70,life.career.skill+5);
        notify("PENDIDIKAN","Persiapan akademik seleksi",`Nilai persiapan meningkat menjadi ${Math.round(life.career.skill)}/100. Persiapan tersedia satu kali per bulan simulasi.`);
        preserve(true);
      }
      if(action.dataset.action==="student-org"){
        if(!life.education.enrolled){game.toast("Organisasi mahasiswa tersedia saat kuliah aktif.");return;}
        if(!useAction("study")) return;
        life.education.organization=true;
        life.career.reputation=Math.min(100,life.career.reputation+1);
        notify("PENDIDIKAN","Mengikuti organisasi mahasiswa","Pengalaman organisasi menambah jejaring dan melatih kepemimpinan.");
        preserve(true);
      }
      if(action.dataset.action==="scholarship"){
        if(!life.education.enrolled){game.toast("Beasiswa hanya dapat diajukan saat kuliah aktif.");return;}
        if(!useAction("study")) return;
        const score=Math.round(life.career.skill+life.education.gpa*10+life.education.achievements*3);
        if(score>=70){life.education.scholarship=Math.min(100,life.education.scholarship+25);life.career.reputation=Math.min(100,life.career.reputation+1);notify("BEASISWA","Beasiswa pendidikan diperoleh",`Nilai evaluasi ${score}/100 menurunkan UKT semester berikutnya.`);game.toast("Beasiswa simulasi berhasil diperoleh.");}
        else {life.career.skill=Math.min(100,life.career.skill+2);notify("BEASISWA","Beasiswa belum diperoleh",`Nilai evaluasi ${score}/100 belum mencukupi; persiapan akademik meningkat.`);game.toast("Perkuat prestasi sebelum mengajukan kembali.");}
        preserve(false);
      }
      if(action.dataset.action==="academic-achievement"){
        if(!life.profile){game.toast("Lengkapi profil terlebih dahulu.");return;}
        if(!useAction("study")) return;
        const score=Math.round(life.career.skill+life.education.gpa*8);
        life.education.achievements+=score>=55?1:0;
        life.career.skill=Math.min(100,life.career.skill+(score>=55?2:1));
        notify("PRESTASI",score>=55?"Prestasi akademik dicatat":"Evaluasi prestasi memberi umpan balik",`Hasil evaluasi simulasi ${score}/100; peluang pendidikan dan kerja dapat berubah.`);
        preserve(true);
      }
      if(action.dataset.action==="grow-business"){
        if(!life.business){game.toast("Belum ada usaha aktif.");return;}
        if(!useAction("career")) return;
        const cost=life.business.level*5000000;
        if(life.cash<cost){game.toast(`Pengembangan usaha memerlukan ${formatMoney(cost)}.`);return;}
        life.cash-=cost;
        life.business.level++;
        life.business.capital+=cost;
        life.business.monthlyProfit+=.7;
        game.state.economy=Math.min(15,game.state.economy+.1);
        game.state.unemployment=Math.max(0,game.state.unemployment-.1);
        game.state.society.businesses=Math.min(100,game.state.society.businesses+1);
        notify("USAHA",`${life.business.name} berkembang`,`Investasi ${formatMoney(cost)} meningkatkan laba bulanan simulasi; hasil usaha tetap bergantung pada ekonomi.`);
        preserve(true);
      }
      if(action.dataset.action==="repay") repayDebt();
      if(action.dataset.action==="declare") declareWealth();
      if(action.dataset.action==="resign") endOffice();
      if(action.dataset.action==="leave-service") leaveService();
    }
    const lifestyle=event.target.closest("[data-lifestyle]");
    if(lifestyle) setLifestyle(lifestyle.dataset.lifestyle);
    const buy=event.target.closest("[data-buy]");
    if(buy) buyAsset(buy.dataset.buy);
    const buyFromBank=event.target.closest("[data-buy-bank]");
    if(buyFromBank) buyAsset(buyFromBank.dataset.buyBank,"bank");
    const sell=event.target.closest("[data-sell]");
    if(sell) sellAsset(Number(sell.dataset.sell));
    const selectedProgram=event.target.closest("[data-program]");
    if(selectedProgram) selectTemplate(selectedProgram.dataset.program);
    const launch=event.target.closest("[data-launch-draft]");
    if(launch) launchDraft(ensureLife().drafts[Number(launch.dataset.launchDraft)],Number(launch.dataset.launchDraft));
  });
  appShell.addEventListener("change",event=>{
    const select=event.target.closest('form[data-form="application"] select[name="position"]');
    if(!select) return;
    const form=select.form,position=positions.find(item=>item.id===select.value);
    const campaignFields=form.querySelector("[data-campaign-fields]");
    const portfolioFields=form.querySelector("[data-portfolio-fields]");
    const campaign=!!position&&executiveCampaignPositions.has(position.id);
    if(campaignFields) {
      campaignFields.hidden=!campaign;
      const vision=campaignFields.querySelector('[name="vision"]');
      if(vision) vision.required=campaign;
    }
    if(portfolioFields) portfolioFields.hidden=!position||position.id!=="minister";
  });
  appShell.addEventListener("submit",event=>{
    event.preventDefault();
    const form=event.target;
    if(form.dataset.form==="profile") submitProfile(form);
    if(form.dataset.form==="education") submitEducation(form);
    if(form.dataset.form==="parent-help") submitParentHelp(form);
    if(form.dataset.form==="bank-deposit") submitBankDeposit(form);
    if(form.dataset.form==="bank-withdraw") submitBankWithdraw(form);
    if(form.dataset.form==="bank-transfer") submitBankTransfer(form);
    if(form.dataset.form==="phone-gamble") submitPhoneGame(form);
    if(form.dataset.form==="application") submitApplication(form);
    if(form.dataset.form==="party-join") joinParty(String(new FormData(form).get("partyId")||""));
    if(form.dataset.form==="party-affiliation") choosePartyAffiliation(form);
    if(form.dataset.form==="party-coalition") submitPartyCoalition(form);
    if(form.dataset.form==="party-nomination") submitPartyNomination(form);
    if(form.dataset.form==="business") submitBusiness(form);
    if(form.dataset.form==="custom-program") submitCustomProgram(form);
    if(form.dataset.form==="loan") submitLoan(form);
    if(form.dataset.form==="mutate") submitMutation(form);
  });
  identityRoot.addEventListener("submit",event=>{
    const form=event.target;
    if(form.dataset.form!=="profile") return;
    event.preventDefault();
    submitProfile(form);
  });
  successionContent.addEventListener("click",event=>{
    const heir=event.target.closest("[data-successor]");
    if(heir) {chooseSuccessor(heir.dataset.successor);return;}
    if(event.target.closest("[data-new-game]")) game.restart();
  });
  rootHome.addEventListener("click",event=>{
    const button=event.target.closest("[data-home-view]");
    if(!button) return;
    const navigationButton=document.querySelector(`.nav-item[data-view="${button.dataset.homeView}"]`);
    if(!navigationButton) throw new Error(`Menu ${button.dataset.homeView} tidak ditemukan.`);
    navigationButton.click();
  });

  window.addEventListener("president:monthadvanced",monthAdvanced);
  window.addEventListener("president:render",render);
  window.presidentExpansion={render,lawRules,monthlyDeathRisk};

  function render() {
    const life=ensureLife();
    const hasProfile=!!life.profile;
    const successionPending=!!(life.pendingSuccession||life.gameOver);
    document.body.classList.toggle("identity-mode",!hasProfile);
    document.body.classList.toggle("game-mode",hasProfile);
    identityScreen.hidden=hasProfile||successionPending;
    identityScreen.style.display=hasProfile||successionPending?"none":"";
    successionScreen.hidden=!successionPending;
    successionScreen.style.display=successionPending?"":"none";
    appShell.hidden=!hasProfile||successionPending;
    appShell.style.display=!hasProfile||successionPending?"none":"";
    if(successionPending) {
      successionContent.innerHTML=renderSuccession(life);
      return;
    }
    if(!hasProfile) {
      identityRoot.innerHTML=renderProfileForm(life);
      return;
    }
    updateNavigation(life);
    identityRoot.innerHTML="";
    rootHome.innerHTML=renderHome(life);
    familyRoot.innerHTML=renderFamily(life);
    financeRoot.innerHTML=renderFinance(life);
    phoneRoot.innerHTML=renderPhone(life);
    propertyRoot.innerHTML=renderProperty(life);
    calendarRoot.innerHTML=renderCalendar(life);
    newsRoot.innerHTML=renderNews(life);
    mapRoot.innerHTML=renderMap(life);
    activitiesRoot.innerHTML=renderActivities(life);
    settingsRoot.innerHTML=renderSettings();
    const tabs=[["profile","Profil & pendidikan"],["career","Karier"],["programs","Inovasi"],["assets","Kekayaan"],["law","Masa jabatan & hukum"]];
    const activeTab=life.activeTab||"profile";
    let content="";
    if(activeTab==="profile") content=`${renderProfileForm(life)}${life.profile?renderEducation(life):""}`;
    if(activeTab==="career") content=life.profile?renderCareer(life):`<div class="life-panel"><h3>Mulai dari identitas</h3>${renderProfileForm(life)}</div>`;
    if(activeTab==="programs") content=renderProgramTab(life);
    if(activeTab==="assets") content=renderAssets(life);
    if(activeTab==="law") content=renderLaw(life);
    root.innerHTML=`
      ${renderHeader(life)}
      <nav class="life-tabs" aria-label="Menu perjalanan hidup">${tabs.map(([id,label])=>`<button type="button" class="${activeTab===id?"active":""}" data-life-tab="${id}">${label}</button>`).join("")}</nav>
      <div class="life-content">${content}</div>
      <div class="life-disclaimer">Simulasi fiktif • Tidak mewakili data resmi atau nasihat hukum, karier, investasi, dan keuangan.</div>`;
  }
  render();
})();
