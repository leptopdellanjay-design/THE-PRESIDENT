const politicalParties2024 = [
  {id:"pdip",abbr:"PDI-P",name:"Partai Demokrasi Indonesia Perjuangan",support:16.72,seats:110,color:"#b33e43"},
  {id:"golkar",abbr:"Golkar",name:"Partai Golongan Karya",support:15.29,seats:102,color:"#d2a33d"},
  {id:"gerindra",abbr:"Gerindra",name:"Partai Gerakan Indonesia Raya",support:13.22,seats:86,color:"#9b3940"},
  {id:"pkb",abbr:"PKB",name:"Partai Kebangkitan Bangsa",support:10.62,seats:68,color:"#39805b"},
  {id:"nasdem",abbr:"NasDem",name:"Partai NasDem",support:9.66,seats:69,color:"#4183ae"},
  {id:"pks",abbr:"PKS",name:"Partai Keadilan Sejahtera",support:8.42,seats:53,color:"#e17c3d"},
  {id:"pan",abbr:"PAN",name:"Partai Amanat Nasional",support:7.24,seats:48,color:"#3d73a3"},
  {id:"demokrat",abbr:"Demokrat",name:"Partai Demokrat",support:7.43,seats:44,color:"#39739d"},
  {id:"ppp",abbr:"PPP",name:"Partai Persatuan Pembangunan",support:3.87,seats:0,color:"#368b61"},
  {id:"psi",abbr:"PSI",name:"Partai Solidaritas Indonesia",support:2.81,seats:0,color:"#d45d60"},
  {id:"perindo",abbr:"Perindo",name:"Partai Persatuan Indonesia",support:1.29,seats:0,color:"#4c7aab"},
  {id:"gelora",abbr:"Gelora",name:"Partai Gelombang Rakyat Indonesia",support:1.38,seats:0,color:"#4089aa"},
  {id:"hanura",abbr:"Hanura",name:"Partai Hati Nurani Rakyat",support:1.07,seats:0,color:"#bd584e"},
  {id:"buruh",abbr:"Buruh",name:"Partai Buruh",support:.64,seats:0,color:"#b34c47"},
  {id:"ummat",abbr:"Ummat",name:"Partai Ummat",support:.84,seats:0,color:"#66906b"},
  {id:"garuda",abbr:"Garuda",name:"Partai Garda Perubahan Indonesia",support:.47,seats:0,color:"#6d7180"},
  {id:"pkn",abbr:"PKN",name:"Partai Kebangkitan Nusantara",support:.34,seats:0,color:"#806c92"},
  {id:"pbb",abbr:"PBB",name:"Partai Bulan Bintang",support:.32,seats:0,color:"#4c8c75"}
];

const initialState = {
  month: 3,
  year: 2027,
  public: 62,
  political: 70,
  economy: 5,
  parliament: 55,
  inflation: 3.2,
  unemployment: 5.5,
  poverty: 9,
  fiscal: 68,
  investor: 60,
  international: 72,
  revenue: 3225,
  spending: 3621,
  debtRatio: 38.7,
  taxCompliance: 68,
  trade: 4.2,
  activePetitions: 4,
  partyElectionYear: 2024,
  partyElectionResults: politicalParties2024.map(party=>({id:party.id,seats:party.seats,support:party.support})),
  politicalCoalition: {
    governmentPartyIds:["gerindra","golkar","pkb","nasdem","pan","demokrat"],
    oppositionPartyIds:["pdip","pks"],
    swingPartyIds:["ppp","psi","perindo","gelora","hanura","buruh","ummat","garuda","pkn","pbb"],
    year:2024
  },
  legislation:[
    {id:"bill-workers",title:"Pelindungan Pekerja Platform Digital",commission:"Komisi IX",sponsor:"Komisi IX",support:52,stage:"Pembahasan"},
    {id:"bill-health",title:"Penguatan Layanan Kesehatan Primer",commission:"Komisi IX",sponsor:"Pemerintah",support:58,stage:"Pembahasan"},
    {id:"bill-procurement",title:"Transparansi Pengadaan Publik",commission:"Komisi III",sponsor:"Anggota DPR",support:43,stage:"Pengumpulan masukan"},
    {id:"bill-food",title:"Ketahanan Pangan dan Rantai Pasok",commission:"Komisi IV",sponsor:"Komisi IV",support:64,stage:"Pembahasan"}
  ],
  society: {students:68,workers:74,businesses:61,farmers:57,women:66,regions:59},
  partners: {japan:76,australia:71,singapore:73,usa:67,china:58,malaysia:70},
  cabinet: [
    {id:"politics",name:"Aditya Wirawan",role:"Koordinator Politik",initials:"AW",competence:82,loyalty:71,reputation:88},
    {id:"finance",name:"Maya Kusuma",role:"Keuangan",initials:"MK",competence:76,loyalty:84,reputation:79},
    {id:"economy",name:"Bima Santoso",role:"Perekonomian",initials:"BS",competence:68,loyalty:72,reputation:81},
    {id:"foreign",name:"Rania Putri",role:"Luar Negeri",initials:"RP",competence:91,loyalty:69,reputation:74},
    {id:"interior",name:"Hendra Pranoto",role:"Dalam Negeri",initials:"HP",competence:73,loyalty:65,reputation:86},
    {id:"energy",name:"Sinta Hartono",role:"Energi & SDA",initials:"SH",competence:64,loyalty:78,reputation:70},
    {id:"labor",name:"Dimas Arya",role:"Ketenagakerjaan",initials:"DA",competence:71,loyalty:70,reputation:77},
    {id:"education",name:"Nadia Lestari",role:"Pendidikan",initials:"NL",competence:85,loyalty:73,reputation:82}
  ],
  actionsUsed: [],
  decisionIndex: 0,
  decisionPending: true,
  lastDecision: "",
  nationalEventHistory: [],
  news: [
    {tag:"EKONOMI", time:"08.40", title:"Investasi manufaktur tumbuh 12 persen", text:"Tiga kawasan industri mencatat peningkatan arus modal baru pada kuartal ini."},
    {tag:"PARLEMEN", time:"07.15", title:"Komisi mempertimbangkan revisi anggaran", text:"Fraksi koalisi membuka konsultasi mengenai prioritas belanja daerah."},
    {tag:"SOSIAL", time:"Kemarin", title:"Aspirasi pangan menjadi sorotan publik", text:"Kelompok konsumen menilai stabilitas harga masih perlu penguatan koordinasi."}
  ]
};

const monthNames = ["JANUARI","FEBRUARI","MARET","APRIL","MEI","JUNI","JULI","AGUSTUS","SEPTEMBER","OKTOBER","NOVEMBER","DESEMBER"];

const events = [
  {
    category:"SOSIAL",
    title:"Tuntutan harga kebutuhan pokok",
    description:"Sejumlah kelompok warga meminta pemerintah mengendalikan kenaikan harga pangan.",
    options:[
      {label:"Perkuat bantuan terarah", detail:"Subsidi tepat sasaran untuk rumah tangga rentan", response:"Kelompok pekerja dan petani menyambut bantuan, sementara ruang fiskal menyempit.", effects:{public:4,inflation:-.3,political:1,fiscal:-2}, society:{workers:4,farmers:3,women:2,regions:1}},
      {label:"Periksa rantai distribusi", detail:"Tinjau stok dan distribusi lintas daerah", response:"Pemerintah daerah dan pelaku usaha diminta membuka data stok serta distribusi.", effects:{public:2,economy:.2,political:2,investor:1}, society:{farmers:5,businesses:2,workers:2}},
      {label:"Adakan dialog publik", detail:"Terbuka pada petani, pedagang, dan konsumen", response:"Perwakilan warga menyampaikan tuntutan langsung kepada kementerian terkait.", effects:{public:3,political:3,parliament:2}, society:{students:2,workers:2,farmers:2,women:2,regions:2}}
    ]
  },
  {
    category:"POLITIK",
    title:"Perdebatan rancangan anggaran",
    description:"Sejumlah fraksi DPR meminta penjelasan atas prioritas belanja pemerintah.",
    options:[
      {label:"Buka konsultasi lintas fraksi", detail:"Cari kompromi dengan koalisi dan oposisi", response:"Fraksi DPR menilai konsultasi memberi ruang pengawasan dan kompromi.", effects:{parliament:5,political:3,public:1}, society:{regions:2,businesses:1,students:1}},
      {label:"Revisi prioritas belanja", detail:"Geser dana menuju program prioritas", response:"Pemerintah mengusulkan perubahan belanja untuk dibahas bersama DPR.", effects:{parliament:3,public:3,fiscal:-1,economy:.2}, society:{workers:2,farmers:2,regions:1}},
      {label:"Terbitkan penjelasan publik", detail:"Komunikasikan tujuan dan dampak rancangan", response:"Fraksi meminta pembahasan berlanjut karena penjelasan belum menggantikan persetujuan anggaran.", effects:{public:2,political:-1,parliament:-1}, society:{students:1,businesses:1}}
    ]
  },
  {
    category:"LUAR NEGERI",
    title:"Tawaran investasi energi bersih",
    description:"Mitra luar negeri menawarkan kerja sama investasi energi terbarukan.",
    options:[
      {label:"Mulai kajian lintas kementerian", detail:"Libatkan ekonomi, lingkungan, dan daerah", response:"Kajian akan melibatkan kementerian dan pemerintah daerah sebelum keputusan investasi.", effects:{investor:3,international:2,economy:.3}, society:{businesses:2,regions:1}, partners:{china:2,singapore:1}},
      {label:"Undang negosiasi resmi", detail:"Buka pembahasan tahapan dan kepastian hukum", response:"Pemerintah membuka negosiasi resmi; kerja sama tetap memerlukan proses dan persetujuan yang relevan.", effects:{investor:5,international:3,parliament:-1}, society:{businesses:3,regions:1}, partners:{china:3,japan:1}},
      {label:"Tunda sambil evaluasi", detail:"Cari mitigasi dampak sosial dan lingkungan", response:"Mitra menerima penundaan sambil menunggu kajian risiko dan dampak daerah.", effects:{investor:-1,international:-1,public:1,political:1}, society:{farmers:1,regions:2}, partners:{china:-2}}
    ]
  },
  {
    category:"DAERAH",
    title:"Distribusi pangan tersendat di jalur antarkabupaten",
    description:"Laporan pasar menunjukkan pengiriman bahan pokok tertahan akibat akses jalan dan jadwal bongkar yang berubah.",
    options:[
      {label:"Koordinasikan stok dan jadwal lintas daerah",detail:"Buka data pasokan kepada pengelola pasar",response:"Pemerintah daerah dan pedagang menyepakati jadwal pasokan sementara.",effects:{inflation:-.2,public:2,economy:.1},society:{farmers:3,workers:2,regions:2}},
      {label:"Bantu biaya angkut sementara",detail:"Prioritaskan wilayah dengan stok terbatas",response:"Pasokan bergerak lebih cepat, tetapi ruang fiskal berkurang.",effects:{inflation:-.3,public:3,fiscal:-2},society:{workers:2,women:2,regions:3}},
      {label:"Umumkan peta pasokan dan pantau harga",detail:"Hindari intervensi sebelum data lengkap",response:"Informasi publik membaik; dampak pada harga perlu waktu.",effects:{public:1,political:1},society:{students:1,businesses:2,regions:1}}
    ]
  },
  {
    category:"EKONOMI",
    title:"Investor lokal menawarkan pabrik pengolahan",
    description:"Konsorsium usaha mengusulkan fasilitas pengolahan hasil pertanian dengan komitmen tenaga kerja dan dampak lingkungan yang belum diuji.",
    options:[
      {label:"Minta kajian tenaga kerja dan lingkungan terbuka",detail:"Libatkan daerah dan warga sekitar",response:"Kajian independen dimulai sebelum komitmen investasi diberikan.",effects:{investor:2,economy:.15,public:1},society:{businesses:2,regions:2,farmers:1}},
      {label:"Buka negosiasi dengan syarat tertulis",detail:"Tetapkan target kerja lokal dan pengawasan",response:"Pembahasan berjalan dengan syarat yang dapat dievaluasi berkala.",effects:{investor:3,economy:.25,political:1},society:{businesses:3,workers:2,regions:1}},
      {label:"Tunda sampai konsultasi warga selesai",detail:"Utamakan penerimaan masyarakat setempat",response:"Konsorsium menunggu hasil konsultasi dan kepastian jadwal.",effects:{investor:-1,public:2,political:1},society:{regions:3,farmers:2}}
    ]
  },
  {
    category:"AKUNTABILITAS",
    title:"Audit menemukan selisih pada laporan program",
    description:"Pemeriksa meminta klarifikasi atas perbedaan nilai antara laporan pelaksanaan dan dokumen pendukung.",
    options:[
      {label:"Serahkan dokumen dan buka proses koreksi",detail:"Tunjukkan jejak keputusan dan tindak lanjut",response:"Pemeriksaan memperoleh bukti tambahan dan koreksi administratif dimulai.",effects:{political:2,public:2,fiscal:1},society:{students:1,regions:1}},
      {label:"Minta waktu untuk menelusuri data",detail:"Berikan tenggat dan penanggung jawab yang jelas",response:"Pemeriksa menyetujui tenggat klarifikasi dengan pengawasan lanjutan.",effects:{political:1,parliament:1,public:1}},
      {label:"Alihkan pembahasan ke capaian program",detail:"Sampaikan manfaat sambil menunda dokumen",response:"Pemeriksa menegaskan bahwa capaian tidak menggantikan pemeriksaan bukti.",effects:{political:-2,public:-1,fiscal:-1}}
    ]
  },
  {
    category:"SOSIAL",
    title:"Perundingan upah terhenti di tengah tekanan biaya",
    description:"Perwakilan pekerja dan pelaku usaha berbeda pendapat tentang penyesuaian upah serta dampaknya pada biaya produksi.",
    options:[
      {label:"Fasilitasi perundingan dengan data terbuka",detail:"Bahas produktivitas, biaya hidup, dan daya usaha",response:"Kedua pihak sepakat melanjutkan perundingan dengan data yang sama.",effects:{political:2,public:2,economy:.1},society:{workers:3,businesses:2}},
      {label:"Perkuat bantuan untuk pekerja rentan",detail:"Lindungi daya beli sambil membuka dialog lanjutan",response:"Pekerja menyambut bantuan, sementara pelaku usaha meminta evaluasi biaya.",effects:{public:3,fiscal:-1},society:{workers:4,women:2,businesses:-1}},
      {label:"Berikan waktu bagi perundingan bipartit",detail:"Jaga jarak pemerintah dari penetapan sepihak",response:"Proses bipartit berlanjut; risiko mogok masih perlu dipantau.",effects:{political:1,public:-1},society:{workers:-1,businesses:1}}
    ]
  },
  {
    category:"WILAYAH",
    title:"Kekeringan mengganggu layanan air dan pertanian",
    description:"Pemerintah daerah meminta dukungan setelah debit air turun dan jadwal tanam mulai terganggu di beberapa kecamatan.",
    options:[
      {label:"Prioritaskan air bersih dan fasilitas umum",detail:"Bagi pasokan berdasarkan kebutuhan dasar",response:"Layanan dasar diprioritaskan, sementara jadwal irigasi ditinjau bersama petani.",effects:{public:3,poverty:-.1,fiscal:-1},society:{regions:3,women:2,farmers:2}},
      {label:"Dukung distribusi pangan dan air bergerak",detail:"Percepat bantuan ke desa yang sulit dijangkau",response:"Bantuan bergerak dikirim dengan pemantauan agar jangkauan merata.",effects:{public:2,inflation:-.1,fiscal:-2},society:{farmers:3,regions:3}},
      {label:"Minta rencana daerah dan buka data dampak",detail:"Tentukan skala respons dengan bukti lapangan",response:"Peta dampak disusun sebelum pendanaan tambahan disepakati.",effects:{fiscal:1,political:1,public:1},society:{regions:1,farmers:1}}
    ]
  },
  {
    category:"PELAYANAN PUBLIK",
    title:"Gangguan layanan digital membatasi akses warga",
    description:"Warga melaporkan layanan daring tidak konsisten, terutama bagi pengguna di wilayah dengan jaringan terbatas.",
    options:[
      {label:"Sediakan layanan luring dan jalur pengaduan",detail:"Pastikan warga tetap dapat mengakses layanan",response:"Kanal luring dibuka sambil tim teknis memperbaiki layanan.",effects:{public:3,fiscal:-1,political:1},society:{regions:3,women:1,students:1}},
      {label:"Audit penyedia dan keamanan sistem",detail:"Periksa kontrak, akses, dan perlindungan data",response:"Evaluasi teknis dan pengadaan dimulai dengan pengawasan lintas lembaga.",effects:{public:2,political:2,investor:1},society:{businesses:1,regions:2}},
      {label:"Umumkan status dan waktu pemulihan",detail:"Berikan informasi yang terverifikasi",response:"Warga mendapat pembaruan rutin, meski akses belum pulih sepenuhnya.",effects:{public:1,political:1},society:{students:1,regions:1}}
    ]
  },
  {
    category:"POLITIK",
    title:"Komisi meminta pembahasan lintas fraksi",
    description:"Pimpinan komisi mengusulkan rapat bersama untuk membahas dampak rancangan aturan terhadap daerah dan pelaku usaha.",
    options:[
      {label:"Setujui pembahasan dan undang kelompok terdampak",detail:"Berikan waktu untuk masukan sebelum keputusan",response:"Pembahasan meluas dan jadwal legislasi menyesuaikan proses konsultasi.",effects:{parliament:4,political:2,public:1},society:{businesses:1,regions:2,students:1}},
      {label:"Bentuk tim kecil lintas fraksi",detail:"Cari titik temu lebih cepat dengan catatan terbuka",response:"Tim menemukan sejumlah kompromi dan melaporkan perbedaan yang tersisa.",effects:{parliament:3,political:2}},
      {label:"Minta komisi menyusun daftar isu terlebih dahulu",detail:"Batasi rapat awal pada pertanyaan yang belum terjawab",response:"Daftar isu disusun; kelompok masyarakat meminta akses pada tahap selanjutnya.",effects:{parliament:1,public:-1,political:1}}
    ]
  },
  {
    category:"DIPLOMASI",
    title:"Mitra kawasan menawarkan kerja sama energi",
    description:"Delegasi menawarkan proyek jaringan energi lintas wilayah dengan skema pendanaan dan pembagian manfaat yang belum disepakati.",
    options:[
      {label:"Mulai kajian teknis dan konsultasi daerah",detail:"Pastikan biaya dan dampak dapat ditinjau publik",response:"Kajian lintas kementerian dan konsultasi daerah disepakati sebelum negosiasi final.",effects:{international:2,investor:2,economy:.1},partners:{japan:1,australia:1}},
      {label:"Negosiasikan syarat alih teknologi",detail:"Ukur manfaat bagi pekerja dan industri lokal",response:"Mitra bersedia membahas alih teknologi dan pelatihan tenaga kerja.",effects:{international:3,investor:2,parliament:1},society:{workers:2,businesses:2}},
      {label:"Tunda komitmen hingga analisis risiko selesai",detail:"Jaga ruang kebijakan dan kepastian hukum",response:"Mitra memberi waktu untuk kajian dan meminta jadwal tindak lanjut.",effects:{international:-1,public:1},partners:{china:-1}}
    ]
  }
];

let state = loadState();

function freshState(){
  return {
    ...initialState,
    news:initialState.news.map(item=>({...item})),
    society:{...initialState.society},
    partners:{...initialState.partners},
    cabinet:initialState.cabinet.map(minister=>({...minister})),
    nationalEventHistory:[],
    partyElectionResults:initialState.partyElectionResults.map(item=>({...item})),
    politicalCoalition:{
      governmentPartyIds:[...initialState.politicalCoalition.governmentPartyIds],
      oppositionPartyIds:[...initialState.politicalCoalition.oppositionPartyIds],
      swingPartyIds:[...initialState.politicalCoalition.swingPartyIds],
      year:initialState.politicalCoalition.year
    },
    legislation:initialState.legislation.map(bill=>({...bill})),
    actionsUsed:[]
  };
}

function loadState(){
  try {
    const saved = JSON.parse(localStorage.getItem("president-save"));
    if (!saved) return freshState();
    const numericKeys=["month","year","public","political","economy","parliament","inflation","unemployment","poverty","fiscal","investor","international","decisionIndex"];
    const valid=saved && typeof saved==="object" && numericKeys.every(key=>Number.isFinite(saved[key])) &&
      Number.isInteger(saved.month) && saved.month>=0 && saved.month<12 &&
      Number.isInteger(saved.year) && saved.year>=0 &&
      Number.isInteger(saved.decisionIndex) && saved.decisionIndex>=0 && saved.decisionIndex<events.length &&
      ["revenue","spending","debtRatio","taxCompliance","trade","activePetitions"].every(key=>saved[key]===undefined || Number.isFinite(saved[key])) &&
      (saved.activePetitions===undefined || (saved.activePetitions>=0 && saved.activePetitions<=12)) &&
      (saved.decisionPending===undefined || typeof saved.decisionPending==="boolean") &&
      (saved.lastDecision===undefined || typeof saved.lastDecision==="string") &&
      (saved.nationalEventHistory===undefined || (Array.isArray(saved.nationalEventHistory) && saved.nationalEventHistory.every(item=>item&&Number.isInteger(item.index)&&item.index>=0&&item.index<events.length&&Number.isFinite(item.monthIndex)&&typeof item.category==="string"))) &&
      (saved.partyElectionYear===undefined || (Number.isInteger(saved.partyElectionYear)&&saved.partyElectionYear>=2024&&saved.partyElectionYear<=saved.year)) &&
      (saved.partyElectionResults===undefined || (Array.isArray(saved.partyElectionResults)&&saved.partyElectionResults.length===politicalParties2024.length&&saved.partyElectionResults.every(item=>item&&politicalParties2024.some(party=>party.id===item.id)&&Number.isFinite(item.seats)&&item.seats>=0&&item.seats<=580&&Number.isFinite(item.support)&&item.support>=0)&&new Set(saved.partyElectionResults.map(item=>item.id)).size===politicalParties2024.length&&saved.partyElectionResults.reduce((sum,item)=>sum+item.seats,0)===580)) &&
      (saved.politicalCoalition===undefined || (saved.politicalCoalition&&typeof saved.politicalCoalition==="object"&&!Array.isArray(saved.politicalCoalition))) &&
      (saved.legislation===undefined || (Array.isArray(saved.legislation)&&saved.legislation.every(bill=>bill&&typeof bill.id==="string"&&typeof bill.title==="string"&&typeof bill.commission==="string"&&typeof bill.sponsor==="string"&&Number.isFinite(bill.support)&&typeof bill.stage==="string"))) &&
      Array.isArray(saved.news) && saved.news.every(item=>item && ["tag","time","title","text"].every(key=>typeof item[key]==="string")) &&
      validScoreMap(saved.society,initialState.society) &&
      validScoreMap(saved.partners,initialState.partners) &&
      (saved.cabinet===undefined || (Array.isArray(saved.cabinet) && saved.cabinet.every(minister=>minister && ["id","name","role","initials"].every(key=>typeof minister[key]==="string") && ["competence","loyalty","reputation"].every(key=>Number.isFinite(minister[key]) && minister[key]>=0 && minister[key]<=100)))) &&
      (saved.actionsUsed===undefined || (Array.isArray(saved.actionsUsed) && saved.actionsUsed.every(action=>typeof action==="string")));
    if (!valid) throw new Error("Format simpanan tidak valid.");
    const restored={...freshState(),...saved};
    restored.news=saved.news.map(item=>({...item}));
    restored.society={...initialState.society,...saved.society};
    restored.partners={...initialState.partners,...saved.partners};
    restored.cabinet=saved.cabinet?saved.cabinet.map(minister=>({...minister})):freshState().cabinet;
    restored.actionsUsed=saved.actionsUsed?[...saved.actionsUsed]:[];
    restored.nationalEventHistory=Array.isArray(saved.nationalEventHistory)?saved.nationalEventHistory.slice(-48):[];
    restored.partyElectionYear=Number.isInteger(saved.partyElectionYear)?saved.partyElectionYear:initialState.partyElectionYear;
    const savedPartyResults=Array.isArray(saved.partyElectionResults)?saved.partyElectionResults:[];
    const savedSeatTotal=savedPartyResults.reduce((sum,item)=>sum+item.seats,0);
    restored.partyElectionResults=politicalParties2024.map((party,index)=>{
      const savedResult=Array.isArray(saved.partyElectionResults)?saved.partyElectionResults.find(item=>item.id===party.id):null;
      return savedSeatTotal===580&&savedResult?{...savedResult}:{...initialState.partyElectionResults[index]};
    });
    const coalition=saved.politicalCoalition&&typeof saved.politicalCoalition==="object"?saved.politicalCoalition:initialState.politicalCoalition;
    const isPartyId=id=>politicalParties2024.some(party=>party.id===id);
    const governmentPartyIds=Array.isArray(coalition.governmentPartyIds)?coalition.governmentPartyIds.filter(id=>isPartyId(id)):[...initialState.politicalCoalition.governmentPartyIds];
    const governmentSet=new Set(governmentPartyIds);
    const oppositionPartyIds=Array.isArray(coalition.oppositionPartyIds)?coalition.oppositionPartyIds.filter(id=>isPartyId(id)&&!governmentSet.has(id)):[...initialState.politicalCoalition.oppositionPartyIds];
    const assignedPartyIds=new Set([...governmentPartyIds,...oppositionPartyIds]);
    restored.politicalCoalition={
      governmentPartyIds,
      oppositionPartyIds,
      swingPartyIds:politicalParties2024.map(party=>party.id).filter(id=>!assignedPartyIds.has(id)),
      year:Number.isInteger(coalition.year)?coalition.year:initialState.politicalCoalition.year
    };
    restored.legislation=Array.isArray(saved.legislation)?saved.legislation.slice(-12).map(bill=>({...bill,support:clamp(bill.support)})):initialState.legislation.map(bill=>({...bill}));
    restored.decisionPending=saved.decisionPending===undefined?true:saved.decisionPending;
    restored.lastDecision=saved.lastDecision||"";
    return restored;
  } catch (error) {
    console.error("Simpanan simulasi tidak dapat dibaca.",error);
    showToast("Simpanan tidak dapat dibaca. Simulasi baru dimulai.");
    return freshState();
  }
}

function validScoreMap(saved,defaults){
  return saved===undefined || (saved && typeof saved==="object" && Object.keys(defaults).every(key=>saved[key]===undefined || (Number.isFinite(saved[key]) && saved[key]>=0 && saved[key]<=100)));
}

function saveState(show=true){
  try {
    localStorage.setItem("president-save", JSON.stringify(state));
    if(show) showToast("Progres pemerintahan berhasil disimpan");
    return true;
  } catch(error) {
    console.error("Progres simulasi tidak dapat disimpan.",error);
    if(show) showToast("Progres gagal disimpan di perangkat ini.");
    return false;
  }
}

function clamp(v,min=0,max=100){ return Math.max(min,Math.min(max,v)); }
function escapeHTML(value){
  return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}

function renderAll(){
  document.getElementById("gameDate").textContent = `${monthNames[state.month]} ${state.year}`;
  renderIndicators();
  renderNews();
  renderDecision();
  renderCabinet();
  renderParliament();
  renderEconomy();
  renderSociety();
  renderDiplomacy();
  updateCoalition();
  updateActionButtons();
  window.dispatchEvent(new Event("president:render"));
}

function renderIndicators(){
  const values = [
    ["public","publicValue","publicBar","publicTrend",100],
    ["political","politicalValue","politicalBar","politicalTrend",100],
    ["economy","economyValue","economyBar","economyTrend",15],
    ["parliament","parliamentValue","parliamentBar","parliamentTrend",100],
    ["inflation","inflationValue","inflationBar","inflationTrend",10]
  ];
  values.forEach(([key,valueId,barId,trendId,max])=>{
    const el=document.getElementById(valueId);
    const val=key==="economy" || key==="inflation"?state[key].toFixed(1):Math.round(state[key]);
    el.textContent=String(val).replace(".",",");
    document.getElementById(barId).style.width=`${clamp(state[key]/max*100)}%`;
    const delta=state[key]-initialState[key];
    const trend=document.getElementById(trendId);
    trend.textContent=`${delta>0?"+":""}${String(Number(delta.toFixed(1))).replace(".",",")}${key==="political"?"":"%"}`;
    trend.classList.remove("neutral","positive","negative","up","down");
    const favorable=key==="inflation"?delta<0:delta>0;
    trend.classList.add(delta===0?"neutral":favorable?"positive":"negative");
  });
  const status = state.public>=55 && state.political>=60 && state.economy>=4 && state.inflation<=5;
  document.querySelector(".status-badge").textContent=status?"STABIL":"WASPADA";
  document.querySelector(".status-badge").style.color=status?"var(--green)":"var(--red)";
}

function renderNews(){
  const list=document.getElementById("newsList");
  list.innerHTML=state.news.map((item,index)=>`
    <article class="news-item">
      <div class="news-meta"><time>${escapeHTML(item.time)}</time><span>${escapeHTML(item.tag)}</span></div>
      <div class="news-copy"><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.text)}</p></div>
      <button class="news-icon" aria-label="Buka berita ${index+1}" data-news="${index}">
        <svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>
      </button>
    </article>
  `).join("");
  list.querySelectorAll("[data-news]").forEach(btn=>btn.addEventListener("click",()=>{
    const item=state.news[Number(btn.dataset.news)];
    openModal("BERITA NASIONAL",item.title,`<div class="briefing-row"><b>Kategori</b><span>${escapeHTML(item.tag)}</span></div><div class="briefing-row"><b>Laporan</b><span>${escapeHTML(item.text)}</span></div><div class="briefing-row"><b>Waktu</b><span>${escapeHTML(item.time)} • ${monthNames[state.month]} ${state.year}</span></div>`);
  }));
}

function renderDecision(){
  const event=events[state.decisionIndex];
  document.getElementById("decisionCategory").textContent=event.category;
  document.getElementById("decisionTitle").textContent=event.title;
  document.getElementById("decisionDescription").textContent=event.description;
  document.getElementById("decisionOptions").innerHTML=event.options.map((option,index)=>`
    <button class="decision-option" data-option="${index}" ${state.decisionPending?"":"disabled"}>
      <span class="option-letter">${String.fromCharCode(65+index)}</span>
      <span><strong>${option.label}</strong><small>${option.detail}</small></span>
      <span>›</span>
    </button>
  `).join("");
  document.getElementById("decisionFeedback").textContent=state.decisionPending?"Pilih satu respons sebelum melanjutkan bulan simulasi.":`Keputusan diterapkan: ${state.lastDecision}. Lanjutkan waktu untuk melihat peristiwa berikutnya.`;
  document.querySelectorAll(".decision-option").forEach(btn=>btn.addEventListener("click",()=>chooseOption(Number(btn.dataset.option))));
}

function chooseOption(index){
  if(!state.decisionPending) return;
  const office=state.life&&state.life.office;
  if(!office||!office.active||office.positionId!=="president"){
    showToast("Keputusan nasional hanya tersedia bagi Presiden.");
    return;
  }
  const event=events[state.decisionIndex];
  const option=event.options[index];
  if(!option) return;
  Object.entries(option.effects).forEach(([key,value])=>state[key]=clampIndicator(key,state[key]+value));
  if(option.society) Object.entries(option.society).forEach(([key,value])=>state.society[key]=clamp(state.society[key]+value));
  if(option.partners) Object.entries(option.partners).forEach(([key,value])=>state.partners[key]=clamp(state.partners[key]+value));
  if(event.category==="SOSIAL" && option.society && Object.values(option.society).reduce((sum,value)=>sum+value,0)>=4){
    state.activePetitions=Math.max(0,state.activePetitions-1);
  }
  const labels={public:"Publik",political:"Politik",parliament:"Parlemen",economy:"Ekonomi",inflation:"Inflasi",fiscal:"Fiskal",international:"Diplomasi",investor:"Investor"};
  const effectText=Object.entries(option.effects).map(([key,value])=>`${labels[key]||key} ${value>0?"+":""}${String(value).replace(".",",")}`).join(" • ");
  state.news.unshift({tag:event.category,time:"Baru",title:`Presiden memilih: ${option.label}`,text:`${option.response} Dampak awal: ${effectText}.`});
  state.news=state.news.slice(0,4);
  state.decisionPending=false;
  state.lastDecision=option.label;
  state.nationalEventHistory.push({index:state.decisionIndex,category:event.category,choice:option.label,monthIndex:state.year*12+state.month});
  state.nationalEventHistory=state.nationalEventHistory.slice(-48);
  const saved=saveState(false);
  renderAll();
  showToast(saved?`Keputusan diterapkan • ${option.label}`:"Keputusan diterapkan, tetapi progres gagal disimpan.");
}

function clampIndicator(key,value){
  const limits={
    public:[0,100],political:[0,100],parliament:[0,100],investor:[0,100],fiscal:[0,100],international:[0,100],
    economy:[0,15],inflation:[0,20],unemployment:[0,100],poverty:[0,100],revenue:[0,100000],spending:[0,100000],
    debtRatio:[0,150],taxCompliance:[0,100],trade:[0,100]
  };
  const range=limits[key]||[0,100];
  return clamp(value,range[0],range[1]);
}

function getSeatComposition(){
  const results=state.partyElectionResults||initialState.partyElectionResults;
  const coalition=state.politicalCoalition||initialState.politicalCoalition;
  const governmentIds=new Set(coalition.governmentPartyIds||[]);
  const oppositionIds=new Set(coalition.oppositionPartyIds||[]);
  const totals=results.reduce((result,party)=>{
    result.total+=party.seats;
    if(governmentIds.has(party.id)) result.government+=party.seats;
    else if(oppositionIds.has(party.id)) result.opposition+=party.seats;
    else result.swing+=party.seats;
    return result;
  },{government:0,swing:0,opposition:0,total:0});
  return totals.total>0?totals:{government:0,swing:0,opposition:0,total:580};
}

function allocateDprSeats(supports){
  const totalSupport=supports.reduce((sum,item)=>sum+item.support,0);
  const eligible=supports.filter(item=>item.support/totalSupport>=.04);
  const seats=Object.fromEntries(supports.map(item=>[item.id,0]));
  const votes=Object.fromEntries(eligible.map(item=>[item.id,item.support]));
  for(let seat=0;seat<580;seat++){
    let winner=null,best=-1;
    eligible.forEach(party=>{
      const quotient=votes[party.id]/(2*seats[party.id]+1);
      if(quotient>best){best=quotient;winner=party.id;}
    });
    if(winner) seats[winner]++;
  }
  return seats;
}

function runNationalElection(){
  const simulatedSupports=politicalParties2024.map(party=>({
    id:party.id,
    support:Math.max(.01,(state.partyElectionResults.find(result=>result.id===party.id)||{support:party.support}).support*(.82+Math.random()*.36)+(Math.random()-.5)*.24)
  }));
  const seats=allocateDprSeats(simulatedSupports);
  state.partyElectionResults=simulatedSupports.map(party=>({id:party.id,seats:seats[party.id],support:party.support}));
  state.partyElectionYear=state.year;
  const ordered=state.partyElectionResults.slice().sort((a,b)=>b.seats-a.seats);
  const governmentPartyIds=[];
  let total=0;
  ordered.some(party=>{
    if(party.seats===0) return false;
    governmentPartyIds.push(party.id);
    total+=party.seats;
    return total>290;
  });
  const governmentSet=new Set(governmentPartyIds);
  state.politicalCoalition={
    governmentPartyIds,
    oppositionPartyIds:ordered.filter(party=>party.seats>0&&!governmentSet.has(party.id)).map(party=>party.id),
    swingPartyIds:politicalParties2024.filter(party=>!governmentSet.has(party.id)&&!ordered.some(result=>result.id===party.id&&result.seats>0)).map(party=>party.id),
    year:state.year
  };
  state.news.unshift({tag:"PEMILU",time:"Pemilu",title:`Pemilu legislatif simulasi ${state.year}`,text:"Kursi 580 DPR RI dialokasikan dengan metode Sainte-Laguë dan ambang batas simulasi 4% nasional. Pembagian dapil resmi tidak disimulasikan."});
  state.news=state.news.slice(0,4);
}

function advanceNationalParliament(){
  const activeBills=state.legislation.filter(bill=>!["Disetujui DPR","Ditunda"].includes(bill.stage));
  if(activeBills.length<4&&Math.random()<.24){
    const bank=[
      ["Perlindungan Data dan Hak Warga","Komisi I"],
      ["Penguatan Layanan Transportasi Umum","Komisi V"],
      ["Ketahanan Air dan Pengelolaan Daerah Aliran Sungai","Komisi IV"],
      ["Peningkatan Mutu Pendidikan Vokasi","Komisi X"],
      ["Perlindungan Konsumen Digital","Komisi VI"]
    ];
    const [title,commission]=bank[Math.floor(Math.random()*bank.length)];
    state.legislation.push({id:`bill-${state.year}-${state.month}-${Math.floor(Math.random()*100000)}`,title,commission,sponsor:"Inisiatif anggota DPR",support:35+Math.floor(Math.random()*30),stage:"Pengumpulan masukan"});
    state.legislation=state.legislation.slice(-12);
  }
  const pending=state.legislation.filter(bill=>!["Disetujui DPR","Ditunda"].includes(bill.stage));
  if(!pending.length) return;
  const bill=pending[Math.floor(Math.random()*pending.length)];
  bill.support=clamp(bill.support+(Math.random()-.42)*7);
  if(bill.support>=65) bill.stage="Disetujui DPR";
  else if(bill.support<=24) bill.stage="Ditunda";
  else bill.stage=bill.support>=48?"Pembahasan lintas fraksi":"Pengumpulan masukan";
}

function getProtestRisk(){
  const average=Object.values(state.society).reduce((sum,value)=>sum+value,0)/Object.keys(state.society).length;
  return clamp(Math.round((100-average)*.55+(100-state.public)*.25+Math.max(0,state.inflation-3)*2));
}

function getNextEventIndex(){
  const now=state.year*12+state.month;
  const recent=state.nationalEventHistory.filter(item=>now-item.monthIndex<8);
  const recentIndices=new Set(recent.map(item=>item.index));
  const recentCategories=new Set(recent.filter(item=>now-item.monthIndex<2).map(item=>item.category));
  let candidates=events.map((event,index)=>({event,index})).filter(item=>!recentIndices.has(item.index)&&!recentCategories.has(item.event.category));
  if(candidates.length<2) candidates=events.map((event,index)=>({event,index})).filter(item=>!recentIndices.has(item.index));
  if(!candidates.length) candidates=events.map((event,index)=>({event,index}));
  const protestRisk=getProtestRisk();
  const weighted=candidates.map(item=>{
    let weight=1;
    if(protestRisk>=55&&["SOSIAL","DAERAH","WILAYAH","PELAYANAN PUBLIK"].includes(item.event.category)) weight+=3;
    if(state.parliament<48&&["POLITIK","AKUNTABILITAS"].includes(item.event.category)) weight+=2;
    if(state.investor<48&&["EKONOMI","DIPLOMASI"].includes(item.event.category)) weight+=2;
    if(state.inflation>=4&&["SOSIAL","DAERAH","WILAYAH","EKONOMI"].includes(item.event.category)) weight+=2;
    if(state.fiscal<45&&["AKUNTABILITAS","PELAYANAN PUBLIK"].includes(item.event.category)) weight+=1;
    return {...item,weight};
  });
  const total=weighted.reduce((sum,item)=>sum+item.weight,0);
  let roll=Math.random()*total;
  return weighted.find(item=>(roll-=item.weight)<=0).index;
}

function updateCoalition(){
  const govt=clamp(Math.round(state.parliament));
  const seats=getSeatComposition();
  document.getElementById("coalitionValue").textContent=`${govt}%`;
  document.getElementById("govtSeats").textContent=`${seats.government} kursi`;
  document.getElementById("swingSeats").textContent=`${seats.swing} kursi`;
  document.getElementById("oppositionSeats").textContent=`${seats.opposition} kursi`;
  document.querySelector(".coalition.govt").style.width=`${seats.government/seats.total*100}%`;
  document.querySelector(".coalition.swing").style.width=`${seats.swing/seats.total*100}%`;
  document.querySelector(".coalition.opposition").style.width=`${seats.opposition/seats.total*100}%`;
}

function advanceTime(){
  if(state.life && (state.life.pendingSuccession || state.life.gameOver)){
    showToast("Selesaikan pergantian generasi sebelum melanjutkan.");
    return;
  }
  if(state.life&&state.life.profile&&state.life.eventSystem&&state.life.eventSystem.queue.length){
    showToast("Selesaikan peristiwa kehidupan di Beranda sebelum melanjutkan bulan.");
    return;
  }
  if(state.decisionPending && state.life && state.life.office && state.life.office.active && state.life.office.positionId==="president"){
    showToast("Pilih respons atas peristiwa aktif sebelum melanjutkan.");
    return;
  }
  const previousYear=state.year;
  state.month++;
  if(state.month>11){state.month=0;state.year++;}
  const drift=[
    ["public",.2-Math.abs(state.inflation-3)*.15],
    ["political",.1],
    ["economy",(state.investor-55)/250],
    ["parliament",(state.political-65)/30]
  ];
  drift.forEach(([key,val])=>state[key]=clamp(state[key]+val));
  const inflationShift = state.inflation > 3.5 ? -.08 : .05;
  state.inflation=clamp(state.inflation+inflationShift,1,12);
  state.revenue=Math.round(state.revenue*(1+state.economy/1200));
  state.spending=Math.round(state.spending*(1+state.inflation/1200));
  state.debtRatio=clamp(state.debtRatio+((state.spending-state.revenue)/17600/12)*100,0,150);
  const deficitPercent=(state.spending-state.revenue)/17600*100;
  state.fiscal=clamp(state.fiscal+(deficitPercent>2.5?-.25:.15));
  state.unemployment=clampIndicator("unemployment",state.unemployment-(state.economy-4.5)/100);
  state.poverty=clampIndicator("poverty",state.poverty-(state.public-60)/200);
  state.trade=clampIndicator("trade",state.trade+(state.international-60)/1000);
  if(getProtestRisk()>=65) state.activePetitions=Math.min(12,state.activePetitions+1);
  advanceNationalParliament();
  if(state.year>previousYear&&state.year>=state.partyElectionYear+5) runNationalElection();
  state.actionsUsed=[];
  window.dispatchEvent(new CustomEvent("president:monthadvanced",{detail:{state}}));
  state.decisionIndex=getNextEventIndex();
  state.decisionPending=true;
  state.lastDecision="";
  const upcoming=events[state.decisionIndex];
  state.news.unshift({tag:"PROGRES",time:"1 Bulan",title:`Agenda baru: ${upcoming.title}`,text:upcoming.description});
  if(getProtestRisk()>=65) state.news.unshift({tag:"SOSIAL",time:"1 Bulan",title:"Risiko demonstrasi meningkat",text:"Tekanan aspirasi dan harga kebutuhan pokok memicu konsolidasi kelompok masyarakat."});
  state.news=state.news.slice(0,4);
  const saved=saveState(false);
  renderAll();
  drawEconomyChart();
  showToast(saved?`Waktu maju ke ${monthNames[state.month]} ${state.year}`:"Waktu maju, tetapi progres gagal disimpan.");
}

function renderCabinet(){
  document.getElementById("cabinetGrid").innerHTML=state.cabinet.map(m=>`
    <article class="cabinet-card">
      <div class="minister-top"><div class="portrait">${m.initials}</div><span class="minister-status">Aktif</span></div>
      <h3>${m.name}</h3><span class="role">${m.role}</span>
      <div class="minister-metrics"><span>Kompetensi<b>${m.competence}</b></span><span>Loyalitas<b>${m.loyalty}</b></span><span>Reputasi<b>${m.reputation}</b></span></div>
      <button class="secondary-button minister-evaluate" data-minister="${m.id}" data-action-id="cabinet">Evaluasi kinerja</button>
    </article>
  `).join("");
  document.querySelectorAll("[data-minister]").forEach(button=>button.addEventListener("click",()=>evaluateMinister(button.dataset.minister)));
}

function evaluateMinister(id){
  const minister=state.cabinet.find(item=>item.id===id);
  if(!minister) return;
  performAction("cabinet",()=>{
    minister.reputation=clamp(minister.reputation+2);
    state.political=clamp(state.political+(minister.competence>=75?1:-1));
    if(minister.competence>=80) state.public=clamp(state.public+1);
  },`Evaluasi ${minister.name} selesai; dampaknya tercermin pada reputasi dan stabilitas.`);
}

function renderParliament(){
  const composition=getSeatComposition();
  const seats=[["Koalisi",composition.government,"#2b4661"],["Lainnya",composition.swing,"#c3a46d"],["Oposisi",composition.opposition,"#b65e62"]];
  document.getElementById("seatChart").innerHTML=seats.map(s=>`<div class="seat" title="${s[1]} kursi" style="height:${Math.max(12,s[1]/3)}px;background:${s[2]}"><span>${s[0]}<b>${s[1]}</b></span></div>`).join("");
  const bills=state.legislation.slice().reverse();
  document.getElementById("agendaList").innerHTML=bills.slice(0,6).map((bill,index)=>`<div class="agenda-item"><i>${String(index+1).padStart(2,"0")}</i><div><strong>${escapeHTML(bill.title)}</strong><small>${escapeHTML(bill.commission)} • ${escapeHTML(bill.sponsor)}</small></div><b>${escapeHTML(bill.stage)}</b></div>`).join("");
  const parties=politicalParties2024.map(party=>({...party,seats:(state.partyElectionResults.find(result=>result.id===party.id)||{seats:0}).seats})).sort((a,b)=>b.seats-a.seats||a.name.localeCompare(b.name,"id"));
  document.getElementById("partyRoster").innerHTML=parties.map(party=>`<div class="party-result-row"><span class="party-swatch" style="background:${party.color}"></span><strong>${escapeHTML(party.abbr)}</strong><span>${escapeHTML(party.name)}</span><b>${party.seats?`${party.seats} kursi`:"Belum mendapat kursi"}</b></div>`).join("");
  const office=state.life&&state.life.office;
  const legislator=!!office&&office.active&&office.kind==="legislative"&&["dpr_ri","speaker","deputy_speaker"].includes(office.positionId);
  const localLegislator=!!office&&office.active&&office.kind==="legislative"&&!legislator;
  const president=!!office&&office.active&&office.positionId==="president";
  const actionButtons=bills.map(bill=>{
    const buttons=legislator?`
      <button class="life-secondary" type="button" data-bill-action="support" data-bill-id="${escapeHTML(bill.id)}" data-action-id="parliament">Dukung</button>
      <button class="life-secondary" type="button" data-bill-action="oppose" data-bill-id="${escapeHTML(bill.id)}" data-action-id="parliament">Tolak</button>
      <button class="life-secondary" type="button" data-bill-action="revise" data-bill-id="${escapeHTML(bill.id)}" data-action-id="parliament">Minta revisi</button>`:
      president?`<button class="life-secondary" type="button" data-bill-action="government" data-bill-id="${escapeHTML(bill.id)}" data-action-id="parliament">Sampaikan sikap pemerintah</button>`:"";
    const open=!["Disetujui DPR","Ditunda"].includes(bill.stage);
    const availableActions=open?buttons:"";
    return `<article class="bill-card"><div><strong>${escapeHTML(bill.title)}</strong><small>${escapeHTML(bill.commission)} • Pengusul: ${escapeHTML(bill.sponsor)}</small></div><div class="bill-status"><span>${escapeHTML(bill.stage)}</span><b>Dukungan ${Math.round(bill.support)}%</b></div>${availableActions?`<div class="bill-actions">${availableActions}</div>`:""}</article>`;
  }).join("");
  document.getElementById("billList").innerHTML=actionButtons||`<p class="panel-caption">Usulan dan pembahasan berjalan melalui DPR. Presiden dapat memberi sikap pemerintah, bukan menggantikan pemungutan suara DPR.</p>`;
  const proposalForm=document.getElementById("billProposalForm");
  proposalForm.hidden=!(legislator||president);
  proposalForm.querySelector("h4").textContent=president?"Usulan rancangan dari pemerintah":"Usulan rancangan anggota";
  if(proposalForm.querySelector('button[type="submit"]')) proposalForm.querySelector('button[type="submit"]').disabled=state.actionsUsed.includes("parliament");
  const dutyNote=document.getElementById("parliamentDutyNote");
  dutyNote.textContent=legislator?`Tugas anggota DPR RI dalam simulasi: mengusulkan, membahas, mengubah, menyetujui atau menolak RUU serta membahas APBN dan mengawasi pemerintah. Jabatan: ${office.title}.`:
    localLegislator?`DPRD membahas peraturan daerah dan anggaran daerah bersama kepala daerah. RUU nasional pada panel ini tidak termasuk kewenangannya. Jabatan: ${office.title}.`:
    president?"Tugas pemerintah: mengajukan rancangan dan menyampaikan daftar inventarisasi masalah. Pembahasan serta persetujuan tetap kewenangan DPR.":"Simulasi legislasi hanya dapat dijalankan oleh karakter yang memegang jabatan DPR/DPRD atau Presiden.";
}

function renderEconomy(){
  const balance=state.spending-state.revenue;
  const balancePercent=Math.abs(balance/17600*100);
  const lifeIndicators=state.life||{health:100,educationIndex:35};
  const budget=[
    ["Pendapatan negara",`Rp ${Math.round(state.revenue).toLocaleString("id-ID")} T`],
    ["Belanja negara",`Rp ${Math.round(state.spending).toLocaleString("id-ID")} T`],
    [balance>=0?"Defisit APBN":"Surplus APBN",`${balance>=0?"":"+"}Rp ${Math.round(Math.abs(balance)).toLocaleString("id-ID")} T • ${balancePercent.toFixed(2).replace(".",",")}% PDB`],
    ["Utang pemerintah",`${state.debtRatio.toFixed(1).replace(".",",")}% PDB`],
    ["Kesehatan fiskal",`${Math.round(state.fiscal)} poin`],
    ["Kepatuhan pajak",`${Math.round(state.taxCompliance)}%`],
    ["Kepercayaan investor",`${Math.round(state.investor)} poin`],
    ["Pertumbuhan perdagangan",`${state.trade.toFixed(1).replace(".",",")}%`],
    ["Pengangguran",`${state.unemployment.toFixed(1).replace(".",",")}%`],
    ["Kemiskinan",`${state.poverty.toFixed(1).replace(".",",")}%`],
    ["Indeks pendidikan",`${Math.round(lifeIndicators.educationIndex)}/100 • simulasi`],
    ["Indeks kesehatan",`${Math.round(lifeIndicators.health)}/100 • simulasi`]
  ];
  document.getElementById("budgetRows").innerHTML=budget.map(r=>`<div class="budget-row"><span>${r[0]}</span><b>${r[1]}</b></div>`).join("");
  setTimeout(drawEconomyChart,50);
}

function drawEconomyChart(){
  const canvas=document.getElementById("economyChart");
  if(!canvas) return;
  const ctx=canvas.getContext("2d");
  const dpr=window.devicePixelRatio||1;
  const rect=canvas.getBoundingClientRect();
  canvas.width=rect.width*dpr;canvas.height=rect.height*dpr;ctx.scale(dpr,dpr);
  const w=rect.width,h=rect.height,pad=28;
  ctx.clearRect(0,0,w,h);
  ctx.strokeStyle="#e8ece8";ctx.lineWidth=1;
  for(let i=0;i<5;i++){const y=pad+i*(h-pad*2)/4;ctx.beginPath();ctx.moveTo(pad,y);ctx.lineTo(w-pad,y);ctx.stroke();}
  const monthlyTrend=(state.investor-55)/250;
  const base=Array.from({length:12},(_,i)=>clampIndicator("economy",state.economy+monthlyTrend*i));
  const min=Math.max(0,Math.floor(Math.min(...base)-1));
  const max=Math.min(16,Math.ceil(Math.max(...base)+1));
  ctx.beginPath();
  base.forEach((v,i)=>{
    const x=pad+i*(w-pad*2)/(base.length-1);const y=h-pad-(v-min)*((h-pad*2)/(max-min));
    i?ctx.lineTo(x,y):ctx.moveTo(x,y);
  });
  ctx.strokeStyle="#c73d43";ctx.lineWidth=2.5;ctx.stroke();
  ctx.lineTo(w-pad,h-pad);ctx.lineTo(pad,h-pad);ctx.closePath();
  const grad=ctx.createLinearGradient(0,pad,0,h-pad);grad.addColorStop(0,"rgba(199,61,67,.18)");grad.addColorStop(1,"rgba(199,61,67,0)");
  ctx.fillStyle=grad;ctx.fill();
  ctx.fillStyle="#929c9d";ctx.font="9px DM Sans";
  Array.from({length:12},(_,i)=>monthNames[(state.month+i)%12].slice(0,3)).forEach((m,i)=>ctx.fillText(m,pad+i*(w-pad*2)/11,h-8));
}

function renderSociety(){
  const groups=[
    ["students","Mahasiswa","Kebijakan pendidikan & reformasi"],
    ["workers","Buruh","Upah & perlindungan sosial"],
    ["businesses","Pelaku usaha","Iklim investasi & regulasi"],
    ["farmers","Petani","Harga pangan & irigasi"],
    ["women","Perempuan","Kesetaraan & kesehatan"],
    ["regions","Daerah","Otonomi & transfer dana"]
  ];
  const protestRisk=getProtestRisk();
  const protestStatus=protestRisk>=65?"Risiko tinggi":protestRisk>=40?"Perlu perhatian":"Terkendali";
  const summary=`<div class="society-summary"><article><span class="eyebrow">ASPIRASI WARGA</span><strong>${state.activePetitions}</strong><small>Petisi aktif dalam simulasi</small></article><article><span class="eyebrow">DINAMIKA PUBLIK</span><strong>${protestRisk}%</strong><small>${protestStatus} • tekanan demonstrasi</small></article></div>`;
  document.getElementById("societyLayout").innerHTML=summary+groups.map(([key,name,topic])=>{
    const sentiment=Math.round(state.society[key]);
    const pressure=100-sentiment;
    const response=sentiment>=70?"Dukungan menguat":sentiment>=55?"Menunggu respons":"Tuntutan meningkat";
    return `
    <article class="society-card"><span class="eyebrow">${name.toUpperCase()}</span><h3>${topic}</h3><p>Sentimen simulasi: <strong>${sentiment}%</strong> • ${response}</p><div class="intensity" aria-label="Tekanan aspirasi ${pressure}%"><span style="width:${pressure}%;background:${pressure>45?"#c73d43":"#c3a46d"}"></span></div><small class="society-pressure">Tekanan aspirasi ${pressure}%</small></article>`;
  }).join("");
}

function renderDiplomacy(){
  const partners=[
    ["japan","🇯🇵","Jepang","Pembangunan infrastruktur"],
    ["australia","🇦🇺","Australia","Keamanan maritim"],
    ["singapore","🇸🇬","Singapura","Investasi & perdagangan"],
    ["usa","🇺🇸","Amerika Serikat","Pertahanan & ekonomi"],
    ["china","🇨🇳","Tiongkok","Energi & investasi"],
    ["malaysia","🇲🇾","Malaysia","Perbatasan & ASEAN"]
  ];
  document.getElementById("diplomacyLayout").innerHTML=partners.map(([id,flag,name,agenda])=>{
    const relation=Math.round(state.partners[id]);
    const status=relation>=75?"Sangat baik":relation>=65?"Baik":relation>=50?"Stabil":"Perlu dialog";
    return `<article class="diplomacy-card"><div class="country"><div class="flag">${flag}</div><div><h3>${name}</h3><strong>${status}</strong></div></div><p>Agenda utama: ${agenda}.</p><div class="relation-meter" aria-label="Hubungan ${relation}%"><span style="width:${relation}%"></span></div><small class="relation-score">Hubungan simulasi ${relation}/100</small></article>`;
  }).join("");
}

function performAction(id,mutate,successMessage){
  const office=state.life&&state.life.office;
  const president=!!office&&office.active&&office.positionId==="president";
  const minister=!!office&&office.active&&office.positionId==="minister";
  const allowed={
    cabinet:president||minister,
    parliament:president||!!office&&office.active&&office.kind==="legislative",
    economy:president||(minister&&office.portfolio==="finance"),
    society:president||!!office&&office.active&&office.kind==="regional"||(minister&&office.portfolio==="social"),
    diplomacy:president
  };
  if(!allowed[id]){
    showToast("Aksi pemerintahan tidak tersedia untuk status atau kewenangan saat ini.");
    return false;
  }
  if(state.actionsUsed.includes(id)){
    showToast("Aksi bidang ini sudah digunakan pada bulan berjalan.");
    return false;
  }
  mutate();
  state.actionsUsed.push(id);
  const tags={cabinet:"KABINET",parliament:"PARLEMEN",economy:"EKONOMI",society:"MASYARAKAT",diplomacy:"DIPLOMASI"};
  state.news.unshift({tag:tags[id]||"PEMERINTAH",time:"Baru",title:`Aksi ${tags[id]||"pemerintah"} dijalankan`,text:successMessage});
  state.news=state.news.slice(0,4);
  const saved=saveState(false);
  renderAll();
  showToast(saved?successMessage:`${successMessage} Perubahan tidak tersimpan.`);
  return true;
}

function updateActionButtons(){
  document.querySelectorAll("[data-action-id]").forEach(button=>{
    const used=state.actionsUsed.includes(button.dataset.actionId);
    button.disabled=used;
    if(used) button.title="Aksi ini tersedia kembali setelah melanjutkan bulan.";
  });
}

function openModal(eyebrow,title,content){
  document.getElementById("modalEyebrow").textContent=eyebrow;
  document.getElementById("modalTitle").textContent=title;
  document.getElementById("modalContent").innerHTML=content;
  document.getElementById("modalBackdrop").classList.add("open");
  document.getElementById("modalBackdrop").setAttribute("aria-hidden","false");
}
function closeModal(){
  document.getElementById("modalBackdrop").classList.remove("open");
  document.getElementById("modalBackdrop").setAttribute("aria-hidden","true");
}
function showToast(text){
  const toast=document.getElementById("toast");
  toast.textContent=text;toast.classList.add("show");
  clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove("show"),2600);
}

const mobileMenuPanel=document.getElementById("mobileMenuPanel");
const mobileMenuButton=document.getElementById("mobileMenuButton");
const mobileMenuBackdrop=document.getElementById("mobileMenuBackdrop");
const mobilePrimaryViews=new Set(["home","life","family","finance"]);
if(mobileMenuPanel){
  document.querySelectorAll(".main-nav .nav-item[data-view]").forEach(button=>{
    if(!mobilePrimaryViews.has(button.dataset.view)) mobileMenuPanel.appendChild(button.cloneNode(true));
  });
}
function setMobileMenuOpen(open){
  const sidebar=document.querySelector(".sidebar");
  if(!sidebar||!mobileMenuButton||!mobileMenuBackdrop) return;
  sidebar.classList.toggle("mobile-menu-open",open);
  mobileMenuButton.setAttribute("aria-expanded",String(open));
  mobileMenuBackdrop.hidden=!open;
  const activeView=document.querySelector(".dashboard-view.active");
  mobileMenuButton.classList.toggle("active",open||!!(activeView&&!mobilePrimaryViews.has(activeView.dataset.content)));
}
if(mobileMenuButton) mobileMenuButton.addEventListener("click",()=>setMobileMenuOpen(mobileMenuButton.getAttribute("aria-expanded")!=="true"));
if(mobileMenuBackdrop) mobileMenuBackdrop.addEventListener("click",()=>setMobileMenuOpen(false));
document.addEventListener("keydown",event=>{if(event.key==="Escape") setMobileMenuOpen(false);});

document.querySelectorAll(".nav-item[data-view]").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".nav-item[data-view]").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");
  document.querySelectorAll(".dashboard-view").forEach(v=>v.classList.remove("active"));
  document.querySelector(`[data-content="${btn.dataset.view}"]`).classList.add("active");
  const titles={home:"Beranda",life:"Profil & Karier",family:"Keluarga & Hubungan",finance:"Keuangan Pribadi",phone:"Ponsel",property:"Properti & Kendaraan",calendar:"Kalender Kehidupan",news:"Berita & Peristiwa",map:"Peta Indonesia",activities:"Aktivitas",settings:"Pengaturan & Penyimpanan",national:"Dashboard Pemerintahan",cabinet:"Kabinet",parliament:"Parlemen",economy:"Ekonomi Negara",society:"Masyarakat",diplomacy:"Diplomasi"};
  document.getElementById("pageTitle").textContent=titles[btn.dataset.view];
  if(btn.dataset.view==="economy") setTimeout(drawEconomyChart,50);
  setMobileMenuOpen(false);
}));

document.getElementById("advanceTime").addEventListener("click",advanceTime);
document.getElementById("saveButton").addEventListener("click",()=>saveState(true));
function restartSimulation(){
  try {
    localStorage.removeItem("president-save");
  } catch(error) {
    console.error("Simpanan simulasi tidak dapat dihapus.",error);
    showToast("Simpanan gagal dihapus. Simulasi tidak diubah.");
    return false;
  }
  state=freshState();
  renderAll();
  showToast("Simulasi dimulai kembali");
  return true;
}
document.getElementById("resetButton").addEventListener("click",()=>{
  if(confirm("Mulai ulang simulasi dari awal?")) restartSimulation();
});
document.getElementById("modalClose").addEventListener("click",closeModal);
document.getElementById("modalBackdrop").addEventListener("click",e=>{if(e.target===e.currentTarget)closeModal();});
document.getElementById("openBriefing").addEventListener("click",()=>{
  openModal("LAPORAN NASIONAL","Ringkasan Situasi",`
    <div class="briefing-row"><b>Kepuasan publik</b><span>${Math.round(state.public)}%</span></div>
    <div class="briefing-row"><b>Stabilitas politik</b><span>${Math.round(state.political)} poin</span></div>
    <div class="briefing-row"><b>Dukungan parlemen</b><span>${Math.round(state.parliament)}%</span></div>
    <div class="briefing-row"><b>Pertumbuhan ekonomi</b><span>${state.economy.toFixed(1)}%</span></div>
    <div class="briefing-row"><b>Inflasi</b><span>${state.inflation.toFixed(1)}%</span></div>
    <div class="briefing-row"><b>Kesehatan fiskal</b><span>${Math.round(state.fiscal)} poin</span></div>
    <div class="briefing-row"><b>Pengangguran</b><span>${state.unemployment.toFixed(1)}%</span></div>
    <div class="briefing-row"><b>Kemiskinan</b><span>${state.poverty.toFixed(1)}%</span></div>
    <div class="briefing-row"><b>Catatan</b><span>Pemerintahan berada dalam fase yang memerlukan koordinasi lintas lembaga dan konsolidasi dukungan politik.</span></div>
  `);
});
document.getElementById("cabinetMeeting").addEventListener("click",()=>{
  performAction("cabinet",()=>{
    state.fiscal=clamp(state.fiscal+1);
    state.political=clamp(state.political+2);
    state.cabinet.forEach(minister=>minister.loyalty=clamp(minister.loyalty+1));
  },"Rapat kabinet memperkuat koordinasi eksekutif.");
});
document.getElementById("consultationButton").addEventListener("click",()=>{
  performAction("parliament",()=>{
    state.parliament=clamp(state.parliament+3);
    state.political=clamp(state.political+1);
  },"Konsultasi memperkuat dukungan tanpa mengesampingkan kewenangan DPR.");
});
document.getElementById("budgetReview").addEventListener("click",()=>{
  performAction("economy",()=>{
    state.spending=Math.max(0,state.spending-60);
    state.fiscal=clamp(state.fiscal+2);
    state.public=clamp(state.public+1);
  },"Prioritas belanja ditinjau; rancangan anggaran tetap memerlukan pembahasan DPR.");
});
document.getElementById("taxReform").addEventListener("click",()=>{
  performAction("economy",()=>{
    state.taxCompliance=clamp(state.taxCompliance+5);
    state.revenue=Math.round(state.revenue+30);
    state.fiscal=clamp(state.fiscal+1);
    state.society.businesses=clamp(state.society.businesses-2);
  },"Administrasi pajak diperkuat; kepatuhan dan penerimaan bertambah.");
});
document.getElementById("townHall").addEventListener("click",()=>{
  performAction("society",()=>{
    state.public=clamp(state.public+3);
    state.political=clamp(state.political+1);
    state.activePetitions=Math.max(0,state.activePetitions-1);
    Object.keys(state.society).forEach(key=>state.society[key]=clamp(state.society[key]+(key==="students"?1:2)));
  },"Dialog publik menurunkan tekanan aspirasi dan menguatkan kepercayaan.");
});
document.getElementById("foreignMeeting").addEventListener("click",()=>{
  performAction("diplomacy",()=>{
    state.international=clamp(state.international+3);
    state.investor=clamp(state.investor+2);
    state.economy=clampIndicator("economy",state.economy+.1);
    state.trade=clampIndicator("trade",state.trade+.2);
    state.society.businesses=clamp(state.society.businesses+1);
    Object.keys(state.partners).forEach(key=>state.partners[key]=clamp(state.partners[key]+2));
  },"Delegasi membahas perdagangan dan kerja sama; tindak lanjut tetap memerlukan negosiasi.");
});

document.addEventListener("click",event=>{
  const button=event.target.closest("[data-bill-action]");
  if(!button) return;
  const bill=state.legislation.find(item=>item.id===button.dataset.billId);
  if(!bill||["Disetujui DPR","Ditunda"].includes(bill.stage)){showToast("Rancangan ini sudah keluar dari tahap pembahasan aktif.");return;}
  const action=button.dataset.billAction;
  const changes={
    support:{amount:12,message:"Anggota DPR menyatakan dukungan dan menguatkan peluang pembahasan."},
    oppose:{amount:-12,message:"Anggota DPR menolak rancangan; dukungan fraksi berkurang."},
    revise:{amount:2,message:"Anggota DPR meminta revisi substansi sebelum pembahasan berlanjut."},
    government:{amount:4,message:"Pemerintah menyampaikan sikap dan masukan; keputusan tetap berada pada DPR."}
  };
  const outcome=changes[action];
  if(!outcome) return;
  performAction("parliament",()=>{
    bill.support=clamp(bill.support+outcome.amount);
    if(bill.support>=65) bill.stage="Disetujui DPR";
    else if(bill.support<=24) bill.stage="Ditunda";
    else if(action==="revise") bill.stage="Revisi diperlukan";
    else if(action==="government") bill.stage="Sikap pemerintah disampaikan";
    else bill.stage="Pembahasan lintas fraksi";
    state.parliament=clamp(state.parliament+(action==="support"?2:action==="oppose"?-1:1));
  },`${outcome.message} Dukungan simulasi kini ${Math.round(bill.support)}%.`);
});

document.addEventListener("submit",event=>{
  const form=event.target.closest("#billProposalForm");
  if(!form) return;
  event.preventDefault();
  const data=new FormData(form);
  const title=String(data.get("title")||"").trim();
  const commission=String(data.get("commission")||"");
  const office=state.life&&state.life.office;
  const authorized=!!office&&office.active&&((office.kind==="legislative"&&["dpr_ri","speaker","deputy_speaker"].includes(office.positionId))||office.positionId==="president");
  if(!authorized){showToast("RUU nasional dapat diusulkan anggota DPR RI atau pemerintah. DPRD mengusulkan peraturan daerah dalam kewenangan lokal.");return;}
  if(title.length<8||title.length>100){showToast("Judul rancangan harus terdiri dari 8 sampai 100 karakter.");return;}
  performAction("parliament",()=>{
    const president=office.positionId==="president";
    state.legislation.push({
      id:`bill-player-${state.year}-${state.month}-${Date.now()}`,
      title,
      commission,
      sponsor:president?"Pemerintah":"Anggota DPR",
      support:president?48:40,
      stage:president?"Pengajuan pemerintah":"Pengumpulan masukan"
    });
    state.legislation=state.legislation.slice(-12);
  },`Usulan “${title}” tercatat untuk dibahas. Pengajuan bukan berarti rancangan otomatis disahkan.`);
});

window.addEventListener("resize",()=>{if(document.querySelector('[data-content="economy"]').classList.contains("active"))drawEconomyChart();});
window.presidentGame={
  get state(){return state;},
  get politicalParties(){return politicalParties2024.map(party=>({...party}));},
  setPartyCoalition(partyId,side){
    if(!politicalParties2024.some(party=>party.id===partyId)||!["government","opposition","swing"].includes(side)) return false;
    const coalition=state.politicalCoalition;
    coalition.governmentPartyIds=coalition.governmentPartyIds.filter(id=>id!==partyId);
    coalition.oppositionPartyIds=coalition.oppositionPartyIds.filter(id=>id!==partyId);
    coalition.swingPartyIds=coalition.swingPartyIds.filter(id=>id!==partyId);
    if(side==="government") coalition.governmentPartyIds.push(partyId);
    else if(side==="opposition") coalition.oppositionPartyIds.push(partyId);
    else coalition.swingPartyIds.push(partyId);
    coalition.year=state.year;
    return true;
  },
  save(){return saveState(false);},
  render(){renderAll();},
  restart(){return restartSimulation();},
  toast(message){showToast(message);},
  addNews(tag,title,text){
    state.news.unshift({tag,time:"Baru",title,text});
    state.news=state.news.slice(0,4);
  }
};
renderAll();
