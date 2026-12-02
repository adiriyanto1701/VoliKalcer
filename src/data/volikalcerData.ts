export const LOGO_URL = '/assets/aistudio/Logo_VoliKalcer__Remove_BG__216d7fb2.png';
export const HERO_IMAGE_URL = '/src/assets/images/hero_volleyball_action_1796185630580.jpg';

export const WHATSAPP_GROUP_URL = 'https://chat.whatsapp.com/F0Eeyn9AVPH563V2q1asVR';
export const WHATSAPP_ADMIN_URL = 'https://wa.me/6289513258880';
export const RECLUB_URL = 'https://reclub.co/id/clubs/@volikalcer';
export const INSTAGRAM_URL =
  'https://www.instagram.com/volikalcer?utm_source=ig_web_button_share_sheet&evlk=ZDNlZDc0MzIxNw==';
export const TIKTOK_URL = 'https://www.tiktok.com/@volikalcer';
export const YOUTUBE_URL = 'https://www.youtube.com/@VoliKalcer';
export const PARTNERSHIP_WA_NUMBER = '6289513258880';
export const OFFICIAL_EMAIL = 'kalcersipaling@gmail.com';
export const HOMEBASE_LABEL = 'Depok & Bogor';
export const KALCER_BOARD_IMAGE_URL = '/assets/aistudio/VoliKalcer_Community_Profile_d2003ea7.jpg';

export interface KalcerBoardMember {
  id: string;
  name: string;
  role: string;
  jerseyNumber: string;
}

export const KALCER_BOARD_MEMBERS: KalcerBoardMember[] = [
  {
    id: 'm-adi-r',
    name: 'M. Adi R.',
    role: 'Pendiri VoliKalcer',
    jerseyNumber: '#12',
  },
  {
    id: 'abshir-mh',
    name: 'Abshir M.H.',
    role: 'Wakil Pendiri VoliKalcer',
    jerseyNumber: '#11',
  },
  {
    id: 'zhafira-ni',
    name: 'Zhafira N.I.',
    role: 'Kepala Operasional',
    jerseyNumber: '#20',
  },
];

export type ActivityCategory =
  | 'Semua'
  | 'Fun Game Session'
  | 'Intermediete up Session'
  | 'Coaching Clinic Session'
  | 'Turnamen Eksternal'
  | 'Turnamen Internal'
  | 'Pertandingan Persahabatan'
  | 'Volunteer Crew of Event';

export interface ActivityItem {
  id: string;
  title: string;
  category: Exclude<ActivityCategory, 'Semua'>;
  frequency: string;
  area: string;
  level: string;
  format: string;
  description: string;
  featured?: boolean;
}

export type GalleryCategory = 'Semua' | 'Fun Game' | 'Coaching' | 'Turnamen' | 'Hangout';

export interface GalleryPhoto {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'Semua'>;
  date: string;
  location: string;
  imageUrl: string;
  caption: string;
  aspect: 'wide' | 'standard';
}

export type SocialPlatform = 'Instagram' | 'TikTok' | 'YouTube';

export interface SocialPost {
  id: string;
  platform: SocialPlatform;
  handle: string;
  publishedAt: string;
  title: string;
  caption: string;
  imageUrl: string;
  likes: number;
  comments: { author: string; text: string; time: string }[];
  externalUrl: string;
  formatLabel: string;
}

export interface PollOption {
  id: string;
  label: string;
  detail: string;
  votes: number;
}

export const COMMUNITY_METRICS = [
  { value: '750+', label: 'Anggota Terdaftar sejak 2025' },
  { value: '110+', label: 'Total Sesi yang Sudah Diadakan' },
  { value: '10 Event+', label: 'Turnamen Eksternal dan Internal' },
  { value: '10+', label: 'Pertandingan Persahabatan' },
];

export const ABOUT_PILLARS = [
  {
    index: '01.',
    title: 'Wadah Positif & Inklusif untuk Semua Level',
    description:
      'Menghadirkan ruang berlatih yang ramah, suportif, dan penuh toleransi lintas latar belakang, baik bagi pemula maupun mantan atlet yang ingin terus menghidupkan hobinya dalam permainan yang seru dan menyenangkan.',
  },
  {
    index: '02.',
    title: 'Latihan, Pertandingan & Event Terarah',
    description:
      'Menyelenggarakan sesi latihan rutin, sparring, pelatihan, turnamen, hingga kegiatan sosial yang terkelola baik, menghargai proses dan disiplin, sekaligus tetap fun untuk membangun relasi dan prestasi.',
  },
  {
    index: '03.',
    title: 'Komunitas Solid, Humanis & Kolaboratif',
    description:
      'Menumbuhkan semangat olahraga dan gaya hidup sehat di Depok, Bogor, dan sekitarnya, sambil menjalin kolaborasi dengan berbagai komunitas maupun organisasi untuk memperluas jejaring dan dampak positif bersama.',
  },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'fun-game-session',
    title: 'Fun Game Session',
    category: 'Fun Game Session',
    frequency: '1 Minggu Sekali · 3–4 Jam Sesi',
    area: 'GOR Depok / Bogor',
    level: 'All Level (Beginner Friendly)',
    format: '18–24 Partisipan · Rotasi Tim & Sesi Foto Profesional Bulanan',
    description:
      'Sesi permainan yang santai dengan rotasi tim yang seimbang, pemanasan bersama, dan sebulan sekali ada sesi bersama Fotografer Profesional. Sesi ini dilaksanakan 1 minggu sekali dengan jumlah partisipan 18 - 24 orang dan durasi 3 - 4 jam sesi di GOR Depok / Bogor.',
    featured: true,
  },
  {
    id: 'intermediete-up-session',
    title: 'Intermediete up Session',
    category: 'Intermediete up Session',
    frequency: '1 Bulan 2 Kali · 2–3 Jam Sesi',
    area: 'GOR Depok / Bogor',
    level: 'Level di Atas Mahir',
    format: '12–18 Partisipan · Proyeksi Pertandingan Serius',
    description:
      'Sesi permainan yang serius dengan level di atas mahir yang diproyeksikan untuk pertandingan serius ke depannya. Diadakan 1 bulan 2 kali dengan jumlah partisipan 12 - 18 orang dan durasi 2 - 3 jam sesi di GOR Depok / Bogor.',
  },
  {
    id: 'coaching-clinic-session',
    title: 'Coaching Clinic Session',
    category: 'Coaching Clinic Session',
    frequency: 'Per 3 Bulan Sekali',
    area: 'GOR Depok / Bogor',
    level: 'Fundamental & Posisi Lapangan',
    format: 'Dilatih Pelatih Profesional / Pemain Nasional',
    description:
      'Latihan terfokus pada teknik dasar receive servis, passing bawah, setting, footwork bertahan, serta komunikasi antar-posisi di lapangan. Dilatih oleh pelatih profesional atau pemain nasional, program dilakukan per 3 bulan sekali di GOR Depok / Bogor.',
  },
  {
    id: 'turnamen-eksternal',
    title: 'Turnamen Eksternal',
    category: 'Turnamen Eksternal',
    frequency: 'Sesuai Undangan Event',
    area: 'Jabodetabek',
    level: 'Lanjutan Intermediete up',
    format: 'Turnamen Komunitas Lain & Umum',
    description:
      'Sesi lanjutan dari Intermediete up adalah mengikuti turnamen eksternal baik yang diadakan komunitas lain ataupun umum di daerah Jabodetabek, dilaksanakan sesuai dengan undangan yang diterima oleh VoliKalcer.',
  },
  {
    id: 'turnamen-internal',
    title: 'Turnamen Internal',
    category: 'Turnamen Internal',
    frequency: 'Sesuai Kalender Event VoliKalcer',
    area: 'GOR Depok / Bogor',
    level: 'Mix Level & Mix Gender',
    format: '4–8 Tim Seimbang · Lanjutan Fun Game',
    description:
      'Sesi lanjutan dari Fun Game adalah mengikuti turnamen internal dengan sistem mix level dan mix gender yang nantinya akan dibuat tim yang seimbang. Tim yang dibuat terdiri dari 4 - 8 tim dan dilaksanakan sesuai kalender event VoliKalcer.',
  },
  {
    id: 'pertandingan-persahabatan',
    title: 'Pertandingan Persahabatan',
    category: 'Pertandingan Persahabatan',
    frequency: 'Sesuai Undangan yang Diterima',
    area: 'Depok, Bogor & Sekitarnya',
    level: 'Terbuka untuk Semua Orang',
    format: 'Lanjutan Intermediete up & Fun Game',
    description:
      'Sesi lanjutan dari Intermediete up dan Fun Game yang dapat diikuti oleh semua orang, dilaksanakan sesuai dengan undangan yang diterima oleh VoliKalcer.',
  },
  {
    id: 'volunteer-crew-event',
    title: 'Volunteer Crew of Event',
    category: 'Volunteer Crew of Event',
    frequency: 'Berdasarkan Penugasan Acara',
    area: 'Depok, Bogor & Jabodetabek',
    level: 'Crew Berpengalaman',
    format: 'Jasa Crew Event Sponsor & Penyelenggara',
    description:
      'Tidak hanya sebatas bermain voli, kami menyediakan jasa Volunteer Crew of Event yang berpengalaman. Bermula dari membantu salah satu sponsor terbesar kami sehingga menjadi rutinitas untuk dapat menjadi Crew Event di sebuah acara yang dibuat oleh penyelenggara.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Final Rally Volilagi Cup Series',
    category: 'Turnamen',
    date: 'Volilagi Series',
    location: 'HomeBase Depok & Bogor',
    imageUrl: '/src/assets/images/hero_volleyball_action_1796185630580.jpg',
    caption:
      'Serangan open spike di set penentuan final Volilagi Cup yang disaksikan ratusan pendukung lintas komunitas.',
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Selebrasi Tim Selepas Sesi Fun Game',
    category: 'Fun Game',
    date: 'Open Court',
    location: 'GOR Area Depok',
    imageUrl: '/src/assets/images/gallery_fungame_court_1796185631036.jpg',
    caption:
      'Tradisi salam tangan dan evaluasi santai setelah tiga set penuh di sesi Fun Game reguler.',
    aspect: 'standard',
  },
  {
    id: 'gal-3',
    title: 'Klinik Teknik Receive & Setting Senja',
    category: 'Coaching',
    date: 'Coaching Clinic',
    location: 'Lapangan Outdoor Bogor',
    imageUrl: '/src/assets/images/gallery_coaching_drill_1796185631354.jpg',
    caption:
      'Coach membimbing posisi tumpuan kaki dan sudut lengan saat menerima bola servis cepat.',
    aspect: 'standard',
  },
  {
    id: 'gal-4',
    title: 'Double Block Solid di Depan Net',
    category: 'Turnamen',
    date: 'Volilagi Mini Cup',
    location: 'GOR Wilayah Bogor',
    imageUrl: '/src/assets/images/gallery_tournament_block_1796185631747.jpg',
    caption:
      'Momen timing blok ganda yang sukses mematahkan serangan lawan pada babak semifinal.',
    aspect: 'standard',
  },
  {
    id: 'gal-5',
    title: 'Obrolan Santai Courtside Setelah Main',
    category: 'Hangout',
    date: 'Community Hangout',
    location: 'HomeBase Depok',
    imageUrl: '/src/assets/images/gallery_community_hangout_1796185632217.jpg',
    caption:
      'Rehidrasi, bercanda, dan berkenalan dengan anggota baru di pinggir lapangan selepas sesi sore.',
    aspect: 'standard',
  },
];

export const SOCIAL_POSTS: SocialPost[] = [
  {
    id: 'soc-ig-1',
    platform: 'Instagram',
    handle: '@volikalcer',
    publishedAt: '2 jam lalu',
    title: 'Rekap Open Court Depok: 6 Set Tanpa Henti',
    caption:
      'Terima kasih buat seluruh tim yang meramaikan lapangan malam ini! Energi luar biasa dari poin pertama sampai akhir. #VolilagiVolilagi',
    imageUrl: '/src/assets/images/gallery_fungame_court_1796185631036.jpg',
    likes: 342,
    comments: [
      { author: 'nadia_set', text: 'Seru banget rotasi tim biru!', time: '1 jam lalu' },
      { author: 'rizky.spiker', text: 'Next game gas lagi bareng anak Bogor!', time: '42 mnt lalu' },
    ],
    externalUrl: INSTAGRAM_URL,
    formatLabel: 'Carousel Foto',
  },
  {
    id: 'soc-tt-1',
    platform: 'TikTok',
    handle: '@volikalcer',
    publishedAt: '1 hari lalu',
    title: '3 Kesalahan Posisi Tangan Saat Passing Bawah',
    caption:
      'Masih sering bola mental ke samping waktu receive? Cek drill 60 detik bareng coach di sesi Coaching Clinic VoliKalcer.',
    imageUrl: '/src/assets/images/gallery_coaching_drill_1796185631354.jpg',
    likes: 815,
    comments: [
      { author: 'bagas_vly', text: 'Baru sadar bahu aku selama ini kurang turun, makasih tipsnya!', time: '18 jam lalu' },
    ],
    externalUrl: TIKTOK_URL,
    formatLabel: 'Video Drill 0:58',
  },
  {
    id: 'soc-yt-1',
    platform: 'YouTube',
    handle: '@VoliKalcer',
    publishedAt: '4 hari lalu',
    title: 'Highlight Final Volilagi Cup: Rally 22 Sentuhan!',
    caption:
      'Tonton momen double block krusial dan rally terpanjang sepanjang sejarah turnamen komunitas VoliKalcer.',
    imageUrl: '/src/assets/images/gallery_tournament_block_1796185631747.jpg',
    likes: 496,
    comments: [
      { author: 'fajar_libero', text: 'Save di menit 04:12 gila sih refleksnya.', time: '3 hari lalu' },
    ],
    externalUrl: YOUTUBE_URL,
    formatLabel: 'Match Highlight 08:24',
  },
];

export const INITIAL_POLL_OPTIONS: PollOption[] = [
  {
    id: 'poll-depok-margonda',
    label: 'Area Depok · GOR Margonda & Sekitarnya',
    detail: 'Indoor · Akses Mudah Stasiun & Tol',
    votes: 68,
  },
  {
    id: 'poll-bogor-pajajaran',
    label: 'Area Bogor · GOR Pajajaran & Sekitarnya',
    detail: 'Indoor / Semi-Outdoor · Nyaman',
    votes: 52,
  },
  {
    id: 'poll-cibubur-tapos',
    label: 'Perbatasan Depok – Bogor · Area Tapos',
    detail: 'Titik Temu Dua Kota',
    votes: 34,
  },
];

export const PARTNERSHIP_TRACKS = [
  {
    index: '01.',
    title: 'Sponsor Turnamen & Liga',
    metric: '300+ Penonton / Matchday',
    description:
      'Penempatan logo di jersey tim, backdrop arena, banner pinggir lapangan, serta penyebutan resmi di seluruh dokumentasi video.',
  },
  {
    index: '02.',
    title: 'Brand Activation & Sampling',
    metric: '1.240+ Anggota Aktif',
    description:
      'Booth interaktif saat fun game mingguan untuk produk hidrasi, suplemen, perawatan tubuh, maupun perlengkapan olahraga.',
  },
  {
    index: '03.',
    title: 'Kolaborasi Venue & Apparel',
    metric: '12.000+ Jangkauan Digital / Bln',
    description:
      'Kemitraan pengelola GOR, lini apparel olahraga lokal, dan komunitas kampus atau korporasi untuk sparing berkala.',
  },
];

export interface BrandPartner {
  id: string;
  name: string;
  role: string;
  program: string;
  year: string;
  highlight: string;
}

export const BRAND_PARTNERS: BrandPartner[] = [
  {
    id: 'asics',
    name: 'ASICS',
    role: 'Court Footwear & Gear Partner',
    program: 'Try-On Sepatu Voli & Coaching Clinic',
    year: '2025 – 2026',
    highlight:
      'Sesi uji coba sepatu seri court indoor bersama 80+ peserta Coaching Clinic di area HomeBase Depok dan Bogor.',
  },
  {
    id: 'fixch',
    name: 'FIXCH',
    role: 'Sportswear & Footwear Lokal',
    program: 'Jersey Edisi Terbatas & Volilagi Cup',
    year: '2025 – 2026',
    highlight:
      'Kolaborasi perlengkapan tanding dan dukungan hadiah juara pada rangkaian turnamen lintas komunitas VoliKalcer.',
  },
  {
    id: 'susu-mbok-darmi',
    name: 'Susu Mbok Darmi',
    role: 'Fresh Dairy & Recovery Partner',
    program: 'Booth Nutrisi Post-Match Fun Game',
    year: '2025',
    highlight:
      'Penyediaan minuman susu segar untuk pemulihan energi pemain selepas sesi Thursday Night Open Court.',
  },
  {
    id: 'bebek-hj-slamet',
    name: 'Bebek Hj. Slamet',
    role: 'Culinary & Community Hangout Partner',
    program: 'Konsumsi Turnamen & Mabar Akhir Bulan',
    year: '2024 – 2026',
    highlight:
      'Dukungan konsumsi panitia, tim peserta turnamen, serta voucher makan bareng komunitas setelah matchday.',
  },
  {
    id: 'cleo',
    name: 'Cleo Pure Water',
    role: 'Official Hydration Partner',
    program: 'Hidrasi Resmi 4 Sesi Mingguan',
    year: '2024 – 2026',
    highlight:
      'Suplai air minum murni di pinggir lapangan untuk seluruh rangkaian Fun Game, Coaching Clinic, dan Turnamen.',
  },
];

export interface MediaPartner {
  id: string;
  name: string;
  role: string;
  program: string;
  year: string;
  highlight: string;
}

export const MEDIA_PARTNERS: MediaPartner[] = [
  {
    id: 'trans7',
    name: 'TRANS7',
    role: 'Liputan TV Nasional',
    program: 'Feature Komunitas Olahraga Urban',
    year: '2025',
    highlight:
      'Liputan khusus suasana latihan malam dan budaya fun game inklusif VoliKalcer bersama anggota lintas profesi.',
  },
  {
    id: 'sctv',
    name: 'SCTV',
    role: 'Media Partner & Liputan Olahraga',
    program: 'Sorotan Turnamen Volilagi Cup',
    year: '2025 – 2026',
    highlight:
      'Liputan pertandingan final Volilagi Mini Cup serta wawancara bersama pendiri dan pemain komunitas.',
  },
];


