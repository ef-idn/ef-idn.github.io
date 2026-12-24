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

/* ── MANUAL 3: GALERI (TANPA DIALOG INDO BELUM QC, PAKAI TEKS JP ASLI) ──
   Gambar: DRAF pilihan dari bg.paz (BG/CG non-H, tanpa spoiler besar), menunggu persetujuan owner. */
const GALLERY_ITEMS = [
  { imgUrl: "assets/img/galeri/01-gereja.webp", chapter: "Prolog · Malam Natal", title: "Gereja Otowa",         sub: "「過去の出来事を忘却しても、想いまで消えたわけじゃありません」", label: "CG 01", tone: "warm" },
  { imgUrl: "assets/img/galeri/02-malam-natal.webp", chapter: "Bab 1 · Musim Dingin", title: "Malam Natal Otowa",    sub: "「自分を嫌うなよ。自分を否定しちゃったら、なんにも始まらねぇよ」", label: "CG 02", tone: "warm" },
  { imgUrl: "assets/img/galeri/03-atap.webp", chapter: "Bab 1 · Atap Sekolah",  title: "Atap Akademi Otowa",   sub: "「一生懸命っていうのは、それだけで価値があるの!」",               label: "CG 03", tone: "warm" },
  { imgUrl: "assets/img/galeri/04-pantai.webp", chapter: "Bab 1 · Salju Putih",   title: "Pantai Otowa",         sub: "「嘘が下手なのはいいことだね。」",                               label: "CG 04", tone: "warm" },
  { imgUrl: "assets/img/galeri/05-gimnasium.webp", chapter: "Bab 2 · Musim Panas",   title: "Gimnasium Sekolah",    sub: "「なによりも大切にしなきゃいけないのは、今という時間だということを。」", label: "CG 05", tone: "cold" },
  { imgUrl: "assets/img/galeri/06-kamera.webp", chapter: "Bab 2 · Klub Film",     title: "Lensa Kamera Kyousuke", sub: "「好きになったら、もう“どうして”なんてどうでもよくなるんだよ」",   label: "CG 06", tone: "cold" },
  { imgUrl: "assets/img/galeri/07-janji.webp", chapter: "Interlude · Gereja",    title: "Janji Malam Natal",    sub: "「この世に奇跡なんてものは存在しない。あるのは必然と偶然。」",     label: "CG 07", tone: "cold" }
];

/* ── MANUAL 4: PARA TOKOH ──
   DRAF 2026-12-24 untuk review owner: profil singkat tulisan sendiri, tanpa spoiler.
   Sprite dari st.paz (the first tale); tokoh the latter tale belum punya sprite di game ini. */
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
    imgUrl: "assets/img/tokoh/hiro-kartu.webp",
    fullUrl: "assets/img/tokoh/hiro.webp",
    desc: "Siswa Akademi Otowa yang lebih sering bolos karena diam-diam bekerja sebagai komikus. Kelihatan santai dan malas, tapi sangat serius soal karyanya.",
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
    imgUrl: "assets/img/tokoh/miyako-kartu.webp",
    fullUrl: "assets/img/tokoh/miyako.webp",
    desc: "Gadis spontan yang tiba-tiba masuk ke hidup Hiro di malam Natal. Ceria, berani, dan susah ditebak; kalau sudah tertarik pada sesuatu, ia tidak akan melepaskannya begitu saja.",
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
    imgUrl: "assets/img/tokoh/kei-kartu.webp",
    fullUrl: "assets/img/tokoh/kei.webp",
    desc: "Teman masa kecil Hiro dan andalan klub basket meski bertubuh mungil. Kompetitif dan blak-blakan, tapi gampang salah tingkah kalau sudah menyangkut perasaan.",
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
    imgUrl: "assets/img/tokoh/kyousuke-kartu.webp",
    fullUrl: "assets/img/tokoh/kyousuke.webp",
    desc: "Anggota klub film yang hampir tak pernah lepas dari kamera videonya. Ia sedang memburu satu adegan sempurna untuk film yang ingin ia buat.",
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
    imgUrl: "assets/img/tokoh/yuuko-kartu.webp",
    fullUrl: "assets/img/tokoh/yuuko.webp",
    desc: "Gadis misterius bertopi hitam yang sering terlihat di gereja Otowa. Pendengar yang baik, tapi jarang bercerita tentang dirinya sendiri.",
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
    desc: "Pria berambut perak yang kerap terlihat di sekitar gereja Otowa. Bicaranya dingin dan sinis, tapi diam-diam ia memperhatikan orang-orang di sekitarnya.",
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
    desc: "Adik kembar Kei yang pendiam dan suka membaca. Ada satu hal tentang dirinya yang membuat hari-harinya berbeda dari orang lain.",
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
    desc: "Siswa santai yang gemar membaca dan suka menyendiri. Sebuah pertemuan di stasiun tua mengubah hari-harinya yang biasa.",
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
    imgUrl: "assets/img/tokoh/mizuki-kartu.webp",
    fullUrl: "assets/img/tokoh/mizuki.webp",
    desc: "Sepupu Kyousuke yang ceria dan bersemangat. Di the first tale ia baru muncul sekilas; kisahnya sendiri diceritakan di the latter tale.",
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
    desc: "Pemain biola berbakat yang tinggal di Otowa. Tenang dan sopan, ia punya kebiasaan memberi nasihat yang tak terduga.",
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
  { name: "Acqua Eterna", role: "Lead & QC", avatar: "assets/img/staff/acqua-eterna.webp", parts: [], bio: "", links: [] },
  { name: "Malvin", role: "Translator & QC", status: "Selesai", avatar: "assets/img/staff/malvin.webp", parts: [], bio: "", links: [] },
  { name: "Obii", role: "Translator", status: "Selesai", avatar: "assets/img/staff/obii.webp", parts: [], bio: "", links: [] },
  { name: "Ajang", role: "Translator", status: "Selesai", avatar: "assets/img/staff/ajang.webp", parts: [], bio: "", links: [] },
  { name: "Kijang", role: "Translator", status: "Selesai", avatar: "assets/img/staff/kijang.webp", parts: [], bio: "", links: [] },
  { name: "KmK", role: "Translator & QC", status: "Selesai", avatar: "assets/img/staff/kmk.webp", parts: [], bio: "", links: [] },
  { name: "Synx", role: "Translator & QC", status: "Selesai", avatar: "assets/img/staff/synx.webp", parts: [], bio: "", links: [] },
  { name: "TomiBond", role: "Translator", status: "Selesai", avatar: "assets/img/staff/tomibond.webp", parts: [], bio: "", links: [] }
];

/* Status (owner 2026-12-24): terjemahan 100%, tinggal QC dan editing, target rilis awal tahun depan.
   Jangan tampilkan persen per bab atau bagian/anggota yang belum selesai.
   pct: null = tanpa angka, tampil teks `status` saja. */
const RELEASE_TARGET = "Target rilis awal tahun depan.";

const PROGRESS = [
  { label: "Penerjemahan",             pct: 100,  color: "warm", sub: "15.322 baris dialog" },
  { label: "Editing",                  pct: null, status: "Berjalan", color: "warm", sub: "" },
  { label: "Uji Kualitas (QC)",        pct: null, status: "Berjalan", color: "warm", sub: "" },
  { label: "Patch PC & versi Android", pct: null, status: "Dalam pengembangan", color: "cold", sub: "" }
];

/* Daftar bab: semua selesai diterjemahkan; tanpa angka per bab. */
const CHAPTERS = [
  { n: "PRO",  title: "Prolog (序章)",             sub: "Malam Natal di Gereja Otowa",                           done: 427,    total: 427 },
  { n: "BAB 1", title: "Bab 1 : 音羽・冬",           sub: "Miyako Miyamura — \"I'm here now.\"",                    done: 7619, total: 7619 },
  { n: "BAB 2", title: "Bab 2 : 音羽・夏",           sub: "Kei Shindou — \"The flower bloom in the night sky.\"",   done: 7176, total: 7176 },
  { n: "INT",  title: "Interlude & Bab Penutup",   sub: "Percakapan di Gereja Otowa",                            done: 100,   total: 100 }
];


