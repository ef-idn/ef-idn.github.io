/* ── MANUAL 1: MONOLOG PEMBUKA YUUKO (prolog 000_01mugai) ──
   Voice dari voice.paz (rilis EN MangaGamer), ID yuk-000_01-0003 s/d -0015
   (baris .message 100–160). File ada di assets/audio/ dan ikut dipublikasikan
   (keputusan owner 2026-12-24).
   Kalau file tidak ada / gagal diputar, intro tetap jalan dengan bunyi chime.
*/
const INTRO_BGM_URL = ""; // Opsional: isi "assets/audio/bgm_prologue.ogg"

const INTRO_LINES = [
  {
    text: "Kurasa setiap orang setidaknya pernah satu kali berdoa kepada Tuhan dalam hidupnya.",
    bg: "",
    audio: "assets/audio/yuk-000_01-0003.ogg"
  },
  {
    text: "Sekalipun tak mempercayai apa-apa, suatu saat pasti akan tiba hari ketika seseorang memanjatkan doa dengan hati yang tulus.",
    bg: "",
    audio: "assets/audio/yuk-000_01-0005.ogg"
  },
  {
    text: "Sesuatu yang dicari oleh setiap orang.",
    bg: "",
    audio: "assets/audio/yuk-000_01-0007.ogg"
  },
  {
    text: "Sesuatu yang didambakan oleh setiap orang.",
    bg: "",
    audio: "assets/audio/yuk-000_01-0009.ogg"
  },
  {
    text: "Sesuatu yang ingin diraih dan digenggam dengan mengulurkan tangan itu—",
    bg: "",
    audio: "assets/audio/yuk-000_01-0011.ogg"
  },
  {
    text: "Sesuatu yang berada di ujung sana, yang tercipta dari perasaan yang saling bertaut serta ikatan antarmanusia itu—",
    bg: "",
    audio: "assets/audio/yuk-000_01-0013.ogg"
  },
  {
    text: "Itu pastilah——",
    bg: "",
    audio: "assets/audio/yuk-000_01-0015.ogg"
  }
];

/* ── MANUAL 3: GALERI (TANPA DIALOG INDO BELUM QC, PAKAI TEKS JP ASLI) ── */
const GALLERY_ITEMS = [
  { imgUrl: "", chapter: "Prolog · Malam Natal", title: "Gereja Otowa",         sub: "「過去の出来事を忘却しても、想いまで消えたわけじゃありません」", label: "CG 01", tone: "warm" },
  { imgUrl: "", chapter: "Bab 1 · Musim Dingin", title: "Malam Natal Otowa",    sub: "「自分を嫌うなよ。自分を否定しちゃったら、なんにも始まらねぇよ」", label: "CG 02", tone: "warm" },
  { imgUrl: "", chapter: "Bab 1 · Atap Sekolah",  title: "Atap Akademi Otowa",   sub: "「一生懸命っていうのは、それだけで価値があるの!」",               label: "CG 03", tone: "warm" },
  { imgUrl: "", chapter: "Bab 1 · Salju Putih",   title: "Pantai Otowa",         sub: "「嘘が下手なのはいいことだね。」",                               label: "CG 04", tone: "warm" },
  { imgUrl: "", chapter: "Bab 2 · Musim Panas",   title: "Gimnasium Sekolah",    sub: "「なによりも大切にしなきゃいけないのは、今という時間だということを。」", label: "CG 05", tone: "cold" },
  { imgUrl: "", chapter: "Bab 2 · Klub Film",     title: "Lensa Kamera Kyousuke", sub: "「好きになったら、もう“どうして”なんてどうでもよくなるんだよ」",   label: "CG 06", tone: "cold" },
  { imgUrl: "", chapter: "Interlude · Gereja",    title: "Janji Malam Natal",    sub: "「この世に奇跡なんてものは存在しない。あるのは必然と偶然。」",     label: "CG 07", tone: "cold" }
];

/* ── MANUAL 4: POTRET KARAKTER (ISI `imgUrl` JIKA ADA GAMBAR KARAKTER) ── */
const CHARACTERS = [
  {
    name: "Hiro Hirono",
    nameJP: "広野 紘",
    tale: "first",
    taleLabel: "The First Tale · Bab 1",
    role: "Protagonis Bab 1",
    cv: "Komatsu Takashi (PC) / Shimono Hiro (Anime)",
    birth: "9 September (Virgo)",
    stats: "165 cm / 52 kg",
    motif: "Pena Manga 'Nagi Shindou'",
    imgUrl: "",
    desc: "Siswa Akademi Otowa yang diam-diam memiliki identitas kedua sebagai mangaka shōjo profesional dengan nama pena 'Nagi Shindou' (新堂 凪). Putra sulung dari keluarga seniman (ayah dan kakaknya, Nagi, adalah pelukis terkenal). Sifat aslinya serius dan baik hati, namun agak bimbang dan sering dijahili oleh para perempuan di sekitarnya.",
    quote: "「自分を嫌うなよ。自分を否定しちゃったら、なんにも始まらねぇよ」"
  },
  {
    name: "Miyako Miyamura",
    nameJP: "宮村 みやこ",
    tale: "first",
    taleLabel: "The First Tale · Bab 1",
    role: "Heroine Utama Bab 1",
    cv: "Akazawa Kaede (PC) / Taguchi Hiroko (Anime)",
    birth: "8 September (Virgo)",
    stats: "162 cm / 47 kg (88-57-83)",
    motif: "Sepeda Malam Natal",
    imgUrl: "",
    desc: "Gadis berwajah cantik, nilai akademik tinggi, dan serbabisa dalam olahraga, namun dikenal di sekolah sebagai pribadi yang impulsif dan suka membolos karena benci dikekang rutinitas. Meski mudah bosan pada banyak hal, begitu menemukan sesuatu yang menarik perhatiannya—seperti Hiro—ia akan langsung mendekatinya tanpa ragu.",
    quote: "「いっぱい面倒抱えて無茶ばっかりしてるのに、逃げることはできないの？」"
  },
  {
    name: "Kei Shindou",
    nameJP: "新藤 景",
    tale: "first",
    taleLabel: "The First Tale · Bab 1 & 2",
    role: "Heroine Utama Bab 2",
    cv: "Sakurai Misuzu (PC) / Okada Junko (Anime)",
    birth: "2 Juni (Gemini)",
    stats: "150 cm / 40 kg (76-55-79)",
    motif: "Bola Basket & Langit Musim Panas",
    imgUrl: "",
    desc: "Kakak dari pasangan kembar identik Shindou. Meski bertubuh mungil, ia sudah menjadi pemain reguler klub basket sejak kelas satu. Berwatak kompetitif, tak kenal takut, dan terkadang berbicara kasar seperti laki-laki akibat pengaruh teman masa kecilnya, Hiro—namun sebenarnya mudah tersipu malu saat melakukan kesalahan dan canggung dalam urusan asmara.",
    quote: "「時間は流れてるんだから、立ち止まってなんていられないのよね」"
  },
  {
    name: "Kyousuke Tsutsumi",
    nameJP: "堤 京介",
    tale: "first",
    taleLabel: "The First Tale · Bab 2",
    role: "Protagonis Bab 2",
    cv: "Shiroki Kakeru (PC) / Tai Yuuki (Anime)",
    birth: "29 November (Sagittarius)",
    stats: "171 cm / 60 kg",
    motif: "Kamera Video Klub Film",
    imgUrl: "",
    desc: "Kameramen klub film (Eiken) dan sahabat Hiro. Sekilas tampak santai dan suka menggoda perempuan, namun memiliki pengamatan yang tajam dan pergaulan luas berkat perannya sebagai negosiator klub. Dalam urusan pembuatan film, ia menempatkan kualitas karya di atas segalanya hingga kerap dianggap tak peka oleh anggota klub lainnya.",
    quote: "「終わらないよ。あきらめなければ、終わらない。俺は何度でも挑戦する。」"
  },
  {
    name: "Yuuko Amamiya",
    nameJP: "雨宮 優子",
    tale: "first",
    taleLabel: "Prolog & Bab Penutup",
    role: "Heroine Kunci",
    cv: "Yamada Yuna (PC) / Nakajima Yumiko (Anime)",
    birth: "21 Juni (Gemini)",
    stats: "157 cm / 42 kg (82-56-83)",
    motif: "Bulu Putih & Gereja Otowa",
    imgUrl: "",
    desc: "Perempuan yang mengaku sedang menunggu seseorang di gereja Otowa. Meskipun mengenakan pakaian menyerupai biarawati, ia bukan bagian dari pengurus gereja. Identitas aslinya diselimuti misteri; ia sering berkeliling kota dan muncul tiba-tiba di hadapan orang-orang yang menarik perhatiannya untuk meninggalkan nasihat maupun peringatan penuh makna.",
    quote: "「大事なことは探すということです。探し続けることです大切なものを――幸せをね」"
  },
  {
    name: "Yuu Himura",
    nameJP: "火村 夕",
    tale: "latter",
    taleLabel: "Prolog & The Latter Tale",
    role: "Protagonis Kunci",
    cv: "Mibu Chuujou (PC) / Toochika Kooichi (Anime)",
    birth: "5 Mei (Taurus)",
    stats: "173 cm / 60 kg",
    motif: "Janji Malam Natal",
    imgUrl: "",
    desc: "Pria yang kerap terlihat di gereja Otowa. Berpenampilan seperti guru eksakta namun sering disangka menakutkan karena tatapan dan sikapnya yang dingin. Sama seperti Yuuko, ia kerap muncul di sekitar kota dan memberikan peringatan lugas kepada para tokoh muda, sembari menjaga Chihiro sebagai walinya.",
    quote: "「どんなに傷つけられても壊れないものがある。消えない想いだってあるんだよ」"
  },
  {
    name: "Chihiro Shindou",
    nameJP: "新藤 千尋",
    tale: "latter",
    taleLabel: "The Latter Tale · Bab 3",
    role: "Heroine Utama Bab 3",
    cv: "Maki Izumi (PC) / Yanase Natsumi (Anime)",
    birth: "2 Juni (Gemini)",
    stats: "151 cm / 38 kg (77-53-78)",
    motif: "Buku Harian 13 Jam & Stasiun Tua",
    imgUrl: "",
    desc: "Adik kembar identik Kei yang berwatak tenang dan menyukai sastra—kebalikan dari sang kakak. Terlihat kalem dan dewasa, tetapi saat diajak mengobrol ia memiliki sisi polos dan sedikit linglung. Akibat kecelakaan saat kecil, ia kehilangan penglihatan di mata kirinya dan mengidap gangguan ingatan khusus yang membuatnya hanya mampu menyimpan ingatan baru selama 13 jam.",
    quote: "「好きな人に好きだと言えることは、本当に、びっくりするくらい幸せなことでした」"
  },
  {
    name: "Renji Asou",
    nameJP: "麻生 蓮治",
    tale: "latter",
    taleLabel: "The Latter Tale · Bab 3",
    role: "Protagonis Bab 3",
    cv: "Ikagawa Shiine (PC) / Takagi Motoki (Anime)",
    birth: "1 November (Scorpio)",
    stats: "159 cm / 50 kg",
    motif: "Novel Asli & Stasiun Kereta",
    imgUrl: "",
    desc: "Pemuda blasteran yang memiliki ayah seorang arsitek berkebangsaan Jerman. Bersikap sopan dan realistis dalam keseharian. Karena sejak kecil sering berpindah-pindah negara mengikuti pekerjaan ayahnya, ia tumbuh tanpa pernah merasakan persahabatan mendalam maupun cinta pertama, serta menghabiskan waktunya dengan melahap novel dalam bahasa aslinya.",
    quote: "「涙は我慢すると強くなれる時と、流して優しくなれる時があるんだ」"
  },
  {
    name: "Mizuki Hayama",
    nameJP: "羽山 ミズキ",
    tale: "latter",
    taleLabel: "The Latter Tale · Bab 4",
    role: "Heroine Utama Bab 4",
    cv: "Agumi Oto (PC) / Goto Mai (Anime)",
    birth: "22 Desember (Capricorn)",
    stats: "156 cm / 44 kg (80-58-82)",
    motif: "Manga Shōjo & Semangat Musim Panas",
    imgUrl: "",
    desc: "Gadis penuh semangat dari klub basket sekolah afiliasi Otowa. Adik kelas sekaligus penggemar fanatik Kei Shindou, serta pencinta berat manga shōjo. Berwatak jujur, blak-blakan, dan sangat ramah hingga kerap kurang waspada terhadap sekitar.",
    quote: "「正しさと愚かさ、強さと弱さ、夢と現実――二枚が揃うことで本当に羽ばたくことが出来ると思います」"
  },
  {
    name: "Shuuichi Kuze",
    nameJP: "久瀬 修一",
    tale: "latter",
    taleLabel: "The Latter Tale · Bab 4",
    role: "Protagonis Bab 4",
    cv: "Akiresu Ken (PC) / Hamada Kenji (Anime)",
    birth: "15 Februari (Aquarius)",
    stats: "177 cm / 61 kg",
    motif: "Biola & Melodi Klasik",
    imgUrl: "",
    desc: "Violinis profesional berbakat yang pernah bersekolah di Akademi Otowa sebelum memutuskan keluar dan belajar musik ke Jerman. Di luar tampak ceria dan bebas, namun sesungguhnya seorang realis sejati yang sengaja bersikap santai untuk menyembunyikan kerja keras serta penyakit jantung yang dideritanya.",
    quote: "「楽しいことをたくさんやれ。友達と遊べ。好きな女の子を大事にしろ。夢を見つけて、必ず叶えろ」"
  }
];

/* ── MANUAL 5: TIM, PROGRESS, BAB, & CARA MAIN (CUKUP EDIT DI SINI SAJA) ── */
/* Kartu tim. Satu objek per anggota:
     name    : nama tampilan
     role    : peran
     avatar  : "assets/img/staff/<nama-file>.webp" (persegi, ±256 px). Kosong / gagal dimuat
               = lingkaran inisial berwarna (warna tetap per nama).
     parts   : bagian / bab yang dikerjakan, mis. ["Bab 1 (101_01–103_04)", "Prolog"]
     bio     : 1–2 kalimat dari anggota sendiri. Kosong = tidak ditampilkan.
     status  : opsional, lencana kecil, mis. "Selesai" / "Berjalan"
     links   : opsional, mis. [{ label: "X", url: "https://x.com/..." }]; hanya http(s).
   Semua kolom TODO diisi owner; jangan mengarang bio atau link. */
const STAFF = [
  {
    name: "Lo",
    role: "Ketua Proyek & Pemrograman",
    avatar: "",   // TODO(owner): assets/img/staff/lo.webp
    parts: ["Sistem patch MUSICA", "Integrasi skrip", "Web"],
    bio: "",      // TODO(owner)
    links: []     // TODO(owner): opsional
  },
  {
    name: "Kijang",
    role: "Penerjemah Utama",
    status: "Selesai",
    avatar: "",   // TODO(owner)
    parts: ["Bab 1 (bagian tengah)"],   // handout 104_01–108_02
    bio: "",      // TODO(owner)
    links: []
  },
  {
    name: "Obii",
    role: "Penerjemah Utama",
    status: "Berjalan",
    avatar: "",   // TODO(owner)
    parts: ["Prolog", "Bab 1 (bagian akhir)"],   // handout 000_01mugai, 108_03–113_02_ero
    bio: "",      // TODO(owner)
    links: []
  },
  {
    name: "Ajang",
    role: "Penerjemah",
    status: "Selesai",
    avatar: "",   // TODO(owner)
    parts: ["Bab 2 (bagian akhir)", "Interlude"],   // handout 216_01–218_01, 700_01mugai
    bio: "",      // TODO(owner)
    links: []
  },
  {
    name: "Menyusul",   // TODO(owner): nama editor
    role: "Penyuntingan & TLC",
    avatar: "",
    parts: ["Penyelarasan diksi & konteks terjemahan"],
    bio: "",
    links: []
  },
  {
    name: "Menyusul",   // TODO(owner): nama QC
    role: "Uji Kualitas (QC)",
    avatar: "",
    parts: ["Pengujian teks di dalam game"],
    bio: "",
    links: []
  }
];

/* Keputusan owner 2026-12-24: terjemahan dianggap selesai kecuali bagian Obii
   (Prolog 000_01mugai + akhir Bab 1 108_03–113_02_ero). Total = baris .message skrip EN
   (musica-re work/sc_en), sama dengan jumlah per bab di bawah. */
const TL_SOURCE_DATE = "24 Des 2026";
const TL_REMAINING = "Prolog & akhir Bab 1 (bagian Obii)";

/* pct: null = tanpa angka, tampil teks `status` saja. */
const PROGRESS = [
  { label: "Penerjemahan",        pct: 82,   color: "warm", sub: "12.555 / 15.322 baris dialog · sisa: " + TL_REMAINING },
  { label: "Penyuntingan & TLC",  pct: 20,   color: "warm", sub: "" },
  { label: "Penyuntingan Gambar", pct: 0,    color: "cold", sub: "" },
  { label: "Patch PC & versi Android", pct: null, status: "Dalam pengembangan", color: "cold", sub: "" },
  { label: "Uji Kualitas (QC)",   pct: 50,   color: "warm", sub: "" }
];

/* done/total = baris dialog. status dihitung otomatis: 0 = antrian, penuh = selesai, sisanya berjalan.
   TODO(owner): baris terakhir = skrip 700_01mugai + 701_01; cek apakah itu memang Interlude + Bab Penutup.
   Bab 1 belum selesai = 2.340 baris akhir Bab 1 (108_03–113_02_ero, bagian Obii). */
const CHAPTERS = [
  { n: "PRO",  title: "Prolog (序章)",             sub: "Malam Natal di Gereja Otowa",                           done: 0,    total: 427 },
  { n: "BAB 1", title: "Bab 1 : 音羽・冬",           sub: "Miyako Miyamura — \"I'm here now.\"",                    done: 5279, total: 7619 },
  { n: "BAB 2", title: "Bab 2 : 音羽・夏",           sub: "Kei Shindou — \"The flower bloom in the night sky.\"",   done: 7176, total: 7176 },
  { n: "INT",  title: "Interlude & Bab Penutup",   sub: "Percakapan di Gereja Otowa",                            done: 100,   total: 100 }
];

/* Cara Main: belum ada link unduhan. Isi `url` kalau sudah rilis. */
const PLAY_PATHS = [
  {
    id: "pc",
    label: "PC (Windows)",
    title: "Patch untuk ef — the first tale. versi Inggris (MangaGamer)",
    needs: "Butuh game asli versi Inggris rilisan MangaGamer.",
    points: [
      "Perbaikan spasi teks",
      "Nama pembicara ditampilkan dalam tanda [ ]",
      "Pilihan bahasa EN / ID di dalam game",
      "Font bawaan Segoe UI"
    ],
    status: "Dalam pengembangan",
    url: ""
  },
  {
    id: "android",
    label: "Android",
    title: "musica-emu, emulator MUSICA buatan tim",
    needs: "Salin folder game yang sudah di-patch di PC ke HP.",
    points: [
      "Library untuk memilih game",
      "Continue dari posisi terakhir",
      "Q.Save / Q.Load",
      "Lip sync saat voice diputar"
    ],
    status: "Dalam pengembangan",
    url: ""
  }
];
