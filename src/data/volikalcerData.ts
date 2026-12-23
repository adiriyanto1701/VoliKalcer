export const LOGO_URL = '/assets/aistudio/Logo_VoliKalcer__Remove_BG__216d7fb2.webp';
export const HERO_VIDEO_URL = '/assets/aistudio/lv_0_20261216082909_c86954e5.mp4';
export const HERO_FALLBACK_IMAGE_URL =
  '/assets/aistudio/Volikalcer_x_Klik_Galeri-2085.webp';
export const HERO_IMAGE_URL = HERO_FALLBACK_IMAGE_URL;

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
export const KALCER_BOARD_IMAGE_URL = '/assets/aistudio/kepengurusan_inti_nobg.webp';
export const ASICS_LOGO_URL = '/assets/aistudio/ASICS_SMSB_PERF_No_Tagline_8eafe5fa.webp';
export const FIXCH_LOGO_URL = '/assets/aistudio/Logo_Fixch_71cf2691.webp';
export const MBOK_DARMI_LOGO_URL = '/assets/aistudio/500PX_LOGO_DARMI_HD_f807f787.webp';
export const BUKAN_OLAHRAGA_BIASA_LOGO_URL =
  '/assets/aistudio/bukan_olahraga_biasa_logo.webp';
export const BEBEK_SLAMET_LOGO_URL = '/assets/aistudio/bebek_hj_slamet_logo.webp';
export const CLEO_LOGO_URL = '/assets/aistudio/LOGO_CLEO_2_51fc5cdd.webp';
export const AYAM_GEPREK_MUKBANG_LOGO_URL =
  '/assets/aistudio/ayam_geprek_mukbang_logo.webp';
export const KLIK_GALERI_LOGO_URL = '/assets/aistudio/klik_galeri_logo.webp';
export const TRANS7_LOGO_URL = '/assets/aistudio/Logo_Trans7_96265c87.webp';
export const SCTV_LOGO_URL = '/assets/aistudio/SCTV_Logo.svg_0fb878d7.webp';

export interface KalcerBoardMember {
  id: string;
  name: string;
  role: string;
}

export const KALCER_BOARD_MEMBERS: KalcerBoardMember[] = [
  {
    id: 'm-adi-r',
    name: 'M. Adi R.',
    role: 'Pendiri VoliKalcer',
  },
  {
    id: 'abshir-mh',
    name: 'Abshir M.H.',
    role: 'Wakil Pendiri VoliKalcer',
  },
  {
    id: 'zhafira-ni',
    name: 'Zhafira N.I.',
    role: 'Kepala Operasional',
  },
];

export type ActivityCategory =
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
  category: ActivityCategory;
  frequency: string;
  area: string;
  level: string;
  format: string;
  description: string;
  featured?: boolean;
}

export type GalleryCategory =
  | 'Fun Game'
  | 'Intermediete up'
  | 'Coaching'
  | 'Turnamen'
  | 'Pertandingan Persahabatan'
  | 'Hangout';

export interface GalleryPhoto {
  id: string;
  title: string;
  category: GalleryCategory;
  displayLabel?: string;
  date: string;
  location: string;
  imageUrl: string;
  imagePosition?: string;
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
    id: 'gal-18',
    title: 'Battle of Kalcer People Vol. 1 — Turnamen Internal Resmi tahunan VoliKalcer',
    category: 'Turnamen',
    displayLabel: 'Turnamen Internal',
    date: 'Battle of Kalcer People Vol. 1',
    location: 'HomeBase Depok',
    imageUrl: '/assets/aistudio/turnamen_battle_kalcer_vol1.webp',
    imagePosition: 'object-[50%_48%]',
    caption:
      'Turnamen Internal Resmi tahunan VoliKalcer — Battle of Kalcer People Vol. 1 bersama para pemenang podium dan sponsor.',
    aspect: 'wide',
  },
  {
    id: 'gal-14',
    title: 'Battle of Kalcer People Vol. 2 — Turnamen Internal Resmi tahunan VoliKalcer',
    category: 'Turnamen',
    displayLabel: 'Turnamen Internal',
    date: 'Battle of Kalcer People Vol. 2',
    location: 'GOR Hasan Djojo · Kota Depok',
    imageUrl: '/assets/aistudio/turnamen_battle_kalcer_vol2.webp',
    imagePosition: 'object-[50%_58%]',
    caption:
      'Turnamen Internal Resmi tahunan VoliKalcer — Battle of Kalcer People Vol. 2 bersama seluruh peserta dan sponsor di Kota Depok.',
    aspect: 'wide',
  },
  {
    id: 'gal-1',
    title: 'Tribute to Kalcer Loyalist',
    category: 'Turnamen',
    displayLabel: 'Turnamen Internal',
    date: 'Tribute to Kalcer Loyalist',
    location: 'HomeBase Depok & Bogor',
    imageUrl: '/assets/aistudio/Volikalcer_x_Klik_Galeri-2085.webp',
    caption:
      'Momen kebersamaan para peserta Turnamen Internal Tribute to Kalcer Loyalist bersama VoliKalcer.',
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Menang ataupun kalah yang penting Ceria',
    category: 'Fun Game',
    displayLabel: 'Fun Game',
    date: 'Open Court',
    location: 'GOR Area Depok',
    imageUrl: '/assets/aistudio/Klik_Galeri-1277_4e5f7c00.webp',
    caption:
      'Momen kebersamaan dan tawa ceria di lapangan saat sesi Fun Game VoliKalcer.',
    aspect: 'standard',
  },
  {
    id: 'gal-7',
    title: 'Bola aja dikejar apalagi kamu',
    category: 'Fun Game',
    displayLabel: 'Fun Game',
    date: 'Open Court',
    location: 'GOR Area Depok & Bogor',
    imageUrl: '/assets/aistudio/fun_game_bola_dikejar.webp',
    imagePosition: 'object-[50%_30%]',
    caption:
      'Totalitas mengejar bola di setiap reli pada sesi Fun Game VoliKalcer — bola aja dikejar, apalagi kamu.',
    aspect: 'standard',
  },
  {
    id: 'gal-8',
    title: 'Sudah siap passing bola, tapi takutnya yang datang malah passing janji manis.',
    category: 'Fun Game',
    displayLabel: 'Fun Game',
    date: 'Open Court',
    location: 'GOR Area Depok & Bogor',
    imageUrl: '/assets/aistudio/fun_game_passing_janji_manis.webp',
    imagePosition: 'object-[50%_45%]',
    caption:
      'Momen siap siaga menerima passing bola saat sesi Fun Game VoliKalcer berlangsung.',
    aspect: 'standard',
  },
  {
    id: 'gal-10',
    title: 'Udah Kalcer belum ?',
    category: 'Fun Game',
    displayLabel: 'Fun Game',
    date: 'Open Court',
    location: 'GOR Area Depok & Bogor',
    imageUrl: '/assets/aistudio/fun_game_udah_kalcer_belum.webp',
    imagePosition: 'object-[50%_62%]',
    caption:
      'Gaya santai dan totalitas di pinggir lapangan saat sesi Fun Game VoliKalcer — udah kalcer belum?',
    aspect: 'standard',
  },
  {
    id: 'gal-11',
    title: 'Walaupun gaya tengil, tapi passing boleh diadu. HiHu',
    category: 'Fun Game',
    displayLabel: 'Fun Game',
    date: 'Open Court',
    location: 'GOR Area Depok & Bogor',
    imageUrl: '/assets/aistudio/fun_game_gaya_tengil_passing.webp',
    imagePosition: 'object-[50%_38%]',
    caption:
      'Ekspresi ceria dan santai di lapangan saat sesi Fun Game VoliKalcer — gaya boleh tengil, passing tetap andal.',
    aspect: 'standard',
  },
  {
    id: 'gal-12',
    title: 'Skor boleh jauh, tapi harus tetap semangat YGY.',
    category: 'Fun Game',
    displayLabel: 'Fun Game',
    date: 'Open Court',
    location: 'GOR Area Depok & Bogor',
    imageUrl: '/assets/aistudio/fun_game_semangat_ygy.webp',
    imagePosition: 'object-[50%_38%]',
    caption:
      'Tetap tersenyum, bertepuk tangan, dan memberi semangat di tengah lapangan saat sesi Fun Game VoliKalcer.',
    aspect: 'standard',
  },
  {
    id: 'gal-3',
    title:
      'Exclusive Volleyball Coaching Clinic bersama Pelatih Bersertifikasi Nasional & Daffa Naufal M. (Atlet Nasional Indonesia & LavAni)',
    category: 'Coaching',
    displayLabel: 'Coaching Clinic bersama Asics Indonesia',
    date: 'Coaching Clinic',
    location: 'HomeBase Depok & Bogor',
    imageUrl: '/assets/aistudio/ratakanan-3830_8dd8419f.webp',
    imagePosition: 'object-[50%_52%]',
    caption:
      'Sesi Exclusive Volleyball Coaching Clinic bersama ASICS Indonesia, Pelatih Bersertifikasi Nasional, dan Daffa Naufal M. (Atlet Nasional Indonesia & LavAni).',
    aspect: 'standard',
  },
  {
    id: 'gal-17',
    title: 'Kegiatan Coaching clinic bersama atlit voli nasional',
    category: 'Coaching',
    displayLabel: 'Coaching Clinic bersama Daffa LavAni',
    date: 'Coaching Clinic',
    location: 'Kota Depok',
    imageUrl: '/assets/aistudio/coaching_daffa_lavani.webp',
    imagePosition: 'object-[50%_72%]',
    caption:
      'Kegiatan Coaching clinic VoliKalcer bersama atlet voli nasional Indonesia & Tim Proliga LavAni, Daffa Naufal Mauluddani.',
    aspect: 'standard',
  },
  {
    id: 'gal-4',
    title: 'Jumpserve penentu kemenangan',
    category: 'Intermediete up',
    displayLabel: 'Intermediete Up',
    date: 'Intermediete Up',
    location: 'GOR Wilayah Bogor',
    imageUrl: '/assets/aistudio/Klik_Galeri-0395.webp',
    imagePosition: 'object-[50%_32%]',
    caption:
      'Aksi jumpserve tajam pada sesi Intermediete Up VoliKalcer yang menjadi penentu kemenangan tim.',
    aspect: 'standard',
  },
  {
    id: 'gal-9',
    title: 'Lompat setinggi mungkin, tapi ekspektasi ke dia masih lebih tinggi dari atap GOR.',
    category: 'Intermediete up',
    displayLabel: 'Intermediete Up',
    date: 'Intermediete Up',
    location: 'GOR Wilayah Depok & Bogor',
    imageUrl: '/assets/aistudio/fun_game_spike_net.webp',
    imagePosition: 'object-[50%_15%]',
    caption:
      'Aksi lompatan spike setinggi mungkin di atas net pada sesi Intermediete Up VoliKalcer.',
    aspect: 'standard',
  },
  {
    id: 'gal-5',
    title: 'Spesial Kolaborasi dengan Susu Mbok Darmi',
    category: 'Hangout',
    displayLabel: 'Volunteer crew event Hari Susu Sedunia',
    date: 'Hari Susu Sedunia',
    location: 'Kolaborasi Event',
    imageUrl: '/assets/aistudio/Funwalk_Bagi_bagi_susu_2-145_c2588153.webp',
    imagePosition: 'object-[50%_38%]',
    caption:
      'Kolaborasi VoliKalcer sebagai Volunteer Crew Event pada peringatan Hari Susu Sedunia bersama Susu Mbok Darmi.',
    aspect: 'standard',
  },
  {
    id: 'gal-6',
    title:
      'Turnamen antar Komunitas se- Jabodetabek yang di selenggarakan oleh komunitas voli di jakarta dan di sponsori oleh Bank BTN',
    category: 'Turnamen',
    displayLabel: 'Turnamen Eksternal',
    date: 'SPEKTA x Bank BTN',
    location: 'Jakarta · Se-Jabodetabek',
    imageUrl: '/assets/aistudio/SPEKTA_X_BTN_2025-12_4f8f9ede.webp',
    imagePosition: 'object-[50%_48%]',
    caption:
      'Partisipasi VoliKalcer dalam Turnamen Eksternal antar komunitas se-Jabodetabek yang diselenggarakan oleh komunitas voli di Jakarta dan disponsori oleh Bank BTN.',
    aspect: 'wide',
  },
  {
    id: 'gal-13',
    title: 'Turnamen dari Kolaborasi 5 Komunitas di Jakarta dan Depok untuk bersilaturahmi',
    category: 'Turnamen',
    displayLabel: 'Turnamen Eksternal',
    date: 'Kolaborasi 5 Komunitas',
    location: 'Jakarta & Depok',
    imageUrl: '/assets/aistudio/turnamen_kolaborasi_5_komunitas.webp',
    imagePosition: 'object-[50%_58%]',
    caption:
      'Kebersamaan tim VoliKalcer dalam Turnamen Eksternal kolaborasi 5 komunitas voli di Jakarta dan Depok untuk mempererat silaturahmi.',
    aspect: 'standard',
  },
  {
    id: 'gal-15',
    title: 'Jteam Cup — Turnamen yang diadakan oleh Jirayut',
    category: 'Turnamen',
    displayLabel: 'Turnamen Eksternal',
    date: 'Jteam Cup',
    location: 'Jakarta · Turnamen Eksternal',
    imageUrl: '/assets/aistudio/turnamen_jteam_cup_jirayut.webp',
    imagePosition: 'object-[50%_45%]',
    caption:
      'Partisipasi tim VoliKalcer dalam Turnamen Eksternal Jteam Cup yang diadakan oleh Jirayut.',
    aspect: 'standard',
  },
  {
    id: 'gal-16',
    title: 'VoliKalcer Independence Day — Turnamen yang diadakan untuk merayakan HUT Indonesia',
    category: 'Turnamen',
    displayLabel: 'Turnamen Internal',
    date: 'VoliKalcer Independence Day',
    location: 'HomeBase Depok',
    imageUrl: '/assets/aistudio/turnamen_independence_day.webp',
    imagePosition: 'object-[50%_65%]',
    caption:
      'Momen kebersamaan Turnamen Internal VoliKalcer Independence Day yang diadakan untuk merayakan HUT Indonesia.',
    aspect: 'standard',
  },
  {
    id: 'gal-24',
    title: 'VoliKalcer x Pertamina Group',
    category: 'Pertandingan Persahabatan',
    displayLabel: 'Pertandingan Persahabatan',
    date: 'Pertandingan Persahabatan',
    location: 'VoliKalcer x Pertamina Group',
    imageUrl: '/assets/aistudio/persahabatan_pertamina_1.webp',
    imagePosition: 'object-[50%_71%]',
    caption:
      'Momen kebersamaan Pertandingan Persahabatan antara komunitas VoliKalcer dan Pertamina Group.',
    aspect: 'wide',
  },
  {
    id: 'gal-25',
    title: 'VoliKalcer x Pertamina Group',
    category: 'Pertandingan Persahabatan',
    displayLabel: 'Pertandingan Persahabatan',
    date: 'Pertandingan Persahabatan',
    location: 'VoliKalcer x Pertamina Group',
    imageUrl: '/assets/aistudio/persahabatan_pertamina_2.webp',
    imagePosition: 'object-[50%_81%]',
    caption:
      'Momen kebersamaan Pertandingan Persahabatan sesi malam antara komunitas VoliKalcer dan Pertamina Group.',
    aspect: 'wide',
  },
  {
    id: 'gal-19',
    title: 'VoliKalcer x VoliMulu x VoCi',
    category: 'Pertandingan Persahabatan',
    displayLabel: 'Pertandingan Persahabatan',
    date: 'Pertandingan Persahabatan',
    location: 'VoliKalcer x VoliMulu x VoCi',
    imageUrl: '/assets/aistudio/persahabatan_volimulu_voci.webp',
    imagePosition: 'object-[50%_72%]',
    caption:
      'Momen kebersamaan Pertandingan Persahabatan antara komunitas VoliKalcer, VoliMulu, dan VoCi.',
    aspect: 'wide',
  },
  {
    id: 'gal-20',
    title: 'VoliKalcer x IPB x Flamma',
    category: 'Pertandingan Persahabatan',
    displayLabel: 'Pertandingan Persahabatan',
    date: 'Pertandingan Persahabatan',
    location: 'VoliKalcer x IPB x Flamma',
    imageUrl: '/assets/aistudio/persahabatan_ipb_flamma.webp',
    imagePosition: 'object-[50%_88%]',
    caption:
      'Momen kebersamaan Pertandingan Persahabatan antara komunitas VoliKalcer, IPB, dan Flamma.',
    aspect: 'wide',
  },
  {
    id: 'gal-21',
    title: 'VoliKalcer x Rocket',
    category: 'Pertandingan Persahabatan',
    displayLabel: 'Pertandingan Persahabatan',
    date: 'Pertandingan Persahabatan',
    location: 'VoliKalcer x Rocket',
    imageUrl: '/assets/aistudio/persahabatan_rocket.webp',
    imagePosition: 'object-[50%_72%]',
    caption:
      'Momen kebersamaan Pertandingan Persahabatan antara komunitas VoliKalcer dan Rocket.',
    aspect: 'standard',
  },
  {
    id: 'gal-22',
    title: 'VoliKalcer x Pavens',
    category: 'Pertandingan Persahabatan',
    displayLabel: 'Pertandingan Persahabatan',
    date: 'Pertandingan Persahabatan',
    location: 'Tim Putra · GOR Hasan Djojo',
    imageUrl: '/assets/aistudio/persahabatan_pavens.webp',
    imagePosition: 'object-[50%_81%]',
    caption:
      'Momen kebersamaan Pertandingan Persahabatan tim putra antara VoliKalcer dan Pavens.',
    aspect: 'standard',
  },
  {
    id: 'gal-23',
    title: 'VoliKalcer x Mavens',
    category: 'Pertandingan Persahabatan',
    displayLabel: 'Pertandingan Persahabatan',
    date: 'Pertandingan Persahabatan',
    location: 'Tim Putri · GOR Hasan Djojo',
    imageUrl: '/assets/aistudio/persahabatan_mavens.webp',
    imagePosition: 'object-[50%_90%]',
    caption:
      'Momen kebersamaan Pertandingan Persahabatan tim putri antara VoliKalcer dan Mavens.',
    aspect: 'standard',
  },
  {
    id: 'gal-26',
    title: 'VoliKalcer x BBS',
    category: 'Pertandingan Persahabatan',
    displayLabel: 'Pertandingan Persahabatan',
    date: 'Pertandingan Persahabatan',
    location: 'Tim Putra · VoliKalcer x BBS',
    imageUrl: '/assets/aistudio/persahabatan_bbs.webp',
    imagePosition: 'object-center',
    caption:
      'Momen kebersamaan Pertandingan Persahabatan tim putra antara VoliKalcer dan BBS.',
    aspect: 'wide',
  },
  {
    id: 'gal-27',
    title: 'VoliKalcer x NBA',
    category: 'Pertandingan Persahabatan',
    displayLabel: 'Pertandingan Persahabatan',
    date: 'Pertandingan Persahabatan',
    location: 'Tim Putri · VoliKalcer x NBA',
    imageUrl: '/assets/aistudio/persahabatan_nba.webp',
    imagePosition: 'object-[50%_82%]',
    caption:
      'Momen kebersamaan Pertandingan Persahabatan tim putri antara VoliKalcer dan NBA.',
    aspect: 'standard',
  },
  {
    id: 'gal-28',
    title: 'VoliKalcer x VoliPoli',
    category: 'Pertandingan Persahabatan',
    displayLabel: 'Pertandingan Persahabatan',
    date: 'Pertandingan Persahabatan',
    location: 'VoliKalcer x VoliPoli',
    imageUrl: '/assets/aistudio/persahabatan_volipoli.webp',
    imagePosition: 'object-[50%_98%]',
    caption:
      'Momen kebersamaan Pertandingan Persahabatan antara komunitas VoliKalcer dan VoliPoli.',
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
    imageUrl: '/src/assets/images/gallery_fungame_court_1796185631036.webp',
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
    imageUrl: '/src/assets/images/gallery_coaching_drill_1796185631354.webp',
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
    imageUrl: '/src/assets/images/gallery_tournament_block_1796185631747.webp',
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
    title: 'Sponsor Turnamen Internal & Turnamen Eksternal',
    metric: '4000+ Penonton / Video',
    description:
      'Penempatan logo di jersey tim & panitia, backdrop arena, banner pinggir lapangan, ad-libs MC selama acara, serta penyebutan resmi di seluruh dokumentasi foto dan video media sosial.',
  },
  {
    index: '02.',
    title: 'Brand Activation & Sampling',
    metric: '750+ Anggota Aktif',
    description:
      'Booth interaktif saat fun game rutin mingguan (18–24 peserta/sesi) untuk berbagai produk yang relevan dengan olahraga dan gaya hidup aktif.',
  },
  {
    index: '03.',
    title: 'Kolaborasi Venue & Apparel',
    metric: '22.000+ Tayangan Digital / Bulan',
    description:
      'Kemitraan dengan pengelola GOR, lini apparel olahraga lokal, serta komunitas voli, kampus, atau korporasi untuk agenda sparing berkala.',
  },
  {
    index: '04.',
    title: 'Kolaborasi Volikalcer & Ambassador',
    metric: '35.000+ Penonton / Video',
    description:
      'Konten promosi Brand/ Product yang berkolaborasi dengan Ambassador Volikalcer, Serta penyebutan resmi di seluruh dokumentasi foto dan video media sosial.',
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
    role: 'Mitra Resmi Sepatu & Perlengkapan Voli',
    program: 'Try-On Sepatu Voli & Coaching Clinic',
    year: '2025 – 2026',
    highlight:
      'Kolaborasi berupa dukungan hadiah juara pada turnamen internal VoliKalcer untuk MVP dan Top Skor & Sesi uji coba sepatu seri court indoor volleyball bersama 20+ peserta dan Coaching Clinic bersama Pelatih bersertifikat nasional dan Daffa Lavani (Atlit Nasional & LavAni) di GOR Hasan Djojo.',
  },
  {
    id: 'fixch',
    name: 'FIXCH',
    role: 'Mitra Sepatu Voli Lokal Kebanggaan',
    program: '',
    year: '2025 – 2026',
    highlight:
      'Kolaborasi berupa dukungan hadiah juara pada turnamen internal VoliKalcer.',
  },
  {
    id: 'susu-mbok-darmi',
    name: 'Susu Mbok Darmi',
    role: 'Mitra Nutrisi & Minuman Segar',
    program: 'Booth Nutrisi Post-Match Fun Game / Internal Turnamen',
    year: '2025 - 2026',
    highlight:
      'Kolaborasi berupa Fresh Money, Product dan Voucher untuk semua kegiatan yang diadakan VoliKalcer.',
  },
  {
    id: 'bukan-olahraga-biasa',
    name: 'Bukan Olahraga Biasa',
    role: 'Klub Komunitas untuk Semua olahraga yang dibuat oleh Susu Mbok Darmi',
    program: 'Klub Komunitas untuk Semua olahraga yang dibuat oleh Susu Mbok Darmi',
    year: '2025 – 2026',
    highlight:
      'Kolaborasi berupa Fresh Money, Product dan Voucher untuk semua kegiatan yang diadakan VoliKalcer.',
  },
  {
    id: 'bebek-hj-slamet',
    name: 'Bebek Hj. Slamet',
    role: 'Mitra Kuliner Utama',
    program: 'Konsumsi Turnamen Internal',
    year: '2025 – 2026',
    highlight:
      'Kolaborasi berupa dukungan konsumsi panitia, tim peserta turnamen, dan voucher.',
  },
  {
    id: 'cleo',
    name: 'Cleo',
    role: 'Mitra Resmi Hidrasi',
    program: '',
    year: '2025 – 2026',
    highlight:
      'Kolaborasi berupa dukungan Suplai air minum murni di pinggir lapangan untuk seluruh kegiatan VoliKalcer.',
  },
  {
    id: 'ayam-geprek-mukbang',
    name: 'Ayam Geprek Mukbang',
    role: 'Mitra Kuliner Utama',
    program: 'Konsumsi Turnamen Internal',
    year: '2025 – 2026',
    highlight:
      'Kolaborasi berupa dukungan konsumsi panitia dan tim peserta turnamen.',
  },
  {
    id: 'klik-galeri',
    name: 'Klik Galeri',
    role: 'Fotografer & Videografer',
    program: 'Fotografer & Videografer',
    year: '2025 – 2026',
    highlight:
      'Kolaborasi berupa dokumentasi diseluruh kegiatan VoliKalcer.',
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
    program: 'Program POV',
    year: '2026',
    highlight:
      'POV (Pasti Obrolan Viral) hadir dengan membahas isu terkini seputar selebriti. Tidak hanya berisi gosip semata, program ini juga akan mengupas lebih dalam dengan mencari sisi lain dari berbagai narasumber. Program ini juga akan menampilkan a day in my life selebriti tanah air. Tidak hanya berisi tentang kehidupan sehari-hari para artis, melainkan POV juga akan menampilkan artis juga manusia yang tidak selalu tampil sempurna seperti di layar TV.',
  },
  {
    id: 'sctv',
    name: 'SCTV',
    role: 'Game Show TV Nasional',
    program: 'Program Modal Tekad',
    year: '2026',
    highlight:
      'Acara permainan tantangan, nyali, dan strategi di mana peserta menaklukkan rintangan untuk memperebutkan hadiah.',
  },
];

export const WA_SESI_GROUP_URL = 'https://chat.whatsapp.com/Kx863JXvvURB9opvP2xIqy';
export const HOST_FIRA_WA_URL = 'https://wa.me/62895331419507';

export interface HowToJoinStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  actionLabel?: string;
  actionUrl?: string;
}

export const HOW_TO_JOIN_STEPS: HowToJoinStep[] = [
  {
    step: '01.',
    title: 'Gabung Grup WA Komunitas',
    subtitle: 'Pantau Info Sesi Host',
    description:
      'Gabung ke Grup WA Komunitas VoliKalcer dan pantau selalu sesi yang di-share oleh Host.',
    imageUrl: '/src/assets/images/step_01_join_group_1797315982658.webp',
    actionLabel: 'Gabung Grup WA Komunitas',
    actionUrl: WA_SESI_GROUP_URL,
  },
  {
    step: '02.',
    title: 'Klik Link Reclub & Request',
    subtitle: 'Pilih Sesi dari Grup WA',
    description:
      'Klik link Reclub yang di-share oleh host di Grup WA Komunitas VoliKalcer lalu klik Request.',
    imageUrl: '/src/assets/images/step_02_reclub_request_1797316899709.webp',
  },
  {
    step: '03.',
    title: 'Masuk Requested ke Waitinglist',
    subtitle: 'Dinaikkan oleh Host',
    description:
      'Peserta otomatis menjadi Requested yang nantinya akan dinaikkan oleh host menjadi Waitinglist.',
    imageUrl: '/src/assets/images/step_03_requested_list_1797315983249.webp',
  },
  {
    step: '04.',
    title: 'Konfirmasi ke Host Fira',
    subtitle: 'Sebelum Pembayaran',
    description:
      'Peserta dapat melakukan konfirmasi terlebih dahulu ke Host Fira sebelum melakukan pembayaran.',
    imageUrl: '/src/assets/images/step_04_confirm_host_1797316899095.webp',
    actionLabel: 'Chat Host Fira',
    actionUrl: HOST_FIRA_WA_URL,
  },
  {
    step: '05.',
    title: 'Otomatis Jadi Partisipan',
    subtitle: 'Verifikasi Host Berhasil',
    description:
      'Setelah proses verifikasi oleh Host Fira berhasil, peserta otomatis terdaftar menjadi partisipan.',
    imageUrl: '/src/assets/images/step_05_verified_participant_1797316899748.webp',
  },
  {
    step: '06.',
    title: 'Hadir Sesuai Jadwal Reclub',
    subtitle: 'Lokasi & Tanggal Tertera',
    description:
      'Peserta bisa langsung hadir sesuai dengan lokasi, hari, dan tanggal yang tertera di Reclub.',
    imageUrl: '/src/assets/images/step_06_play_on_court_1797315984847.webp',
  },
];

export interface MemberReview {
  id: string;
  name: string;
  role: string;
  rating: number;
  photoUrl: string;
  quote: string;
}

export const MEMBER_REVIEWS: MemberReview[] = [
  {
    id: 'rev-ikhsan',
    name: 'Ikhsan Andi',
    role: 'Depok',
    rating: 5,
    photoUrl: '/assets/aistudio/reviewer_ikhsan_andi.webp',
    quote:
      'First of all, saya sangat berterima kasih dengan adanya Komunitas VoliKalcer, bukan sekedar wadah untuk bermain, melainkan sebagai tempat untuk saling berbagi pengalaman, membangun relasi serta mengembangkan potensi bagi setiap individu. Sooo, bagi kalian yang masih penasaran buat bergabung, silahkan join dan rasakan sensasinya!🙌🏽',
  },
  {
    id: 'rev-1',
    name: 'Tiara Destya Rahayu',
    role: 'Bogor',
    rating: 5,
    photoUrl: '/assets/aistudio/reviewer_tiara_destya_rahayu.webp',
    quote:
      'Setelah menikah ikut merantau suami di bogor, bingung mau nyalurin hobi voli dimana? And then ketemu volikalcer yg isinya seumurann, baik baikk dan tempat volinya pun di jabodetabek which is naik krl murah udah nyampe, aaa so happy!',
  },
  {
    id: 'rev-2',
    name: 'Fraditya Anugrah Perdana',
    role: 'Bogor',
    rating: 5,
    photoUrl: '/assets/aistudio/reviewer_fraditya.webp',
    quote:
      'Volikalcer adalah tempat buat main voli, kenal teman baru, dan ketawa bareng di lapangan, yang paling saya suka, mau servisnya masuk atau nyangkut di net, tetap ada yang kasih semangat. Semoga suasana kaya gini terus dijaga, biar siapa pun yang baru pertama ikut langsung pengin balik lagi. 🏐🙌',
  },
  {
    id: 'rev-3',
    name: 'Kesya Elisa',
    role: 'Depok',
    rating: 5,
    photoUrl: '/assets/aistudio/reviewer_kesya_elisa.webp',
    quote:
      'Volikalcer adalah komunitas olahraga yang sangat bermanfaat yang saya Rasa, kita bisa bertemu teman-teman baru dari beberapa Daerah\nKedepannya doa terbaik untuk komunitas ini semakin jaya dan solid.\nSaya mengajak kalian semua untuk join dalam komunitas volikalcer ini',
  },
  {
    id: 'rev-4',
    name: 'Richard M. Putra',
    role: 'Depok',
    rating: 4,
    photoUrl: '/assets/aistudio/reviewer_richard_m_putra.webp',
    quote:
      'Sudah bagus banget. Bersyukur ada komunitas ini di area depok. Terima kasih sudah buat ini komunitas, Overall thanks sudh meluangkan waktu untuk bikin komunitas ini buat mas adi, mba zhafira, dan mas abshir.',
  },
  {
    id: 'rev-5',
    name: 'Casiedly',
    role: 'Bogor',
    rating: 5,
    photoUrl: '/assets/aistudio/reviewer_casiedly.webp',
    quote:
      'Makasih udah handle sesi, jadwal, dan tim secara merata. Dan juga selalu ngerangkul semuanya tanpa membeda-bedakan mana yang jago sama ngga😇🫰🏻tetap semangat',
  },
  {
    id: 'rev-6',
    name: 'Steven Alexander',
    role: 'Bekasi',
    rating: 5,
    photoUrl: '/assets/aistudio/reviewer_steven_alexander.webp',
    quote:
      'Terima kasih kepada semua host dan admin yang sudah mengadakan sesi voli kalcer setiap minggunya, terimakasih juga kepada anggota yang sudah meramaikan setiap sesi. baik host ataupun member semuanya baik dan ramah banget, welcome kepada orang orang baru. semoga tetap menjadi anggota dan host yang kalcer 😎',
  },
  {
    id: 'rev-nur-intan',
    name: 'Nur Intan',
    role: 'Depok',
    rating: 5,
    photoUrl: '/assets/aistudio/reviewer_nur_intan.webp',
    quote:
      'Ikut Volikalcer tuh salah satu keputusan terbaik! 🫶🏐\nAwalnya cuma iseng pengen olahraga, eh malah dapet banyak temen baru, ketawa terus tiap latihan, dan pengalamannya nambah banget. Komunitasnya asik, nggak ada yang sok jago, semua saling support. Pokoknya buat yang mau main voli sambil have fun, wajib gabung Volikalcer!',
  },
  {
    id: 'rev-adit',
    name: 'Adit',
    role: 'Bogor',
    rating: 5,
    photoUrl: '/assets/aistudio/reviewer_adit.webp',
    quote:
      'Rally terus berjalan, poin terus berubah, namun yang dibangun di Volikalcer bukan sekadar permainan, melainkan ikatan yang tak terlihat di papan skor.',
  },
  {
    id: 'rev-cidep',
    name: 'Cidep',
    role: 'Depok',
    rating: 4,
    photoUrl: '/assets/aistudio/reviewer_cidep.webp',
    quote:
      'Volikalcer sebagai salah satu wadah voli bagi anak muda Depok (dan Bogor dan sekitarnya) terus jaga stabilitasnya. Tetap konsisten dalam membuka sesi dan jaga keadilan sosial bagi seluruh warga Kalcer.  Pertahankan yang selama ini sudah dijalankan. Boleh ditingkatkan apabila memungkinkan. Semangat para host!!!!',
  },
  {
    id: 'rev-nuranisyah',
    name: 'Nuranisyah Salsabillah',
    role: 'Depok',
    rating: 5,
    photoUrl: '/assets/aistudio/reviewer_nuranisyah_salsabillah.webp',
    quote:
      'VoliKalcer adalah komunitas wadah latihan setiap minggunya, kita punya tmn setiap pertemuannya, didalamnya jg terstruktur. Terimakasih untuk yang sudah membuat komunitas VoliKalcer ini kaka-kaka dari admin, host yg baik dan seru.',
  },
];

export interface AmbassadorPhoto {
  id: string;
  imageUrl: string;
  caption: string;
  imagePosition: string;
}

export interface AmbassadorAchievement {
  id: string;
  year: '2026' | '2025' | '2024' | '2023' | '2022';
  medal: 'Emas' | 'Perak';
  title: string;
}

export interface AmbassadorProfile {
  name: string;
  role: string;
  photos: AmbassadorPhoto[];
  achievements: AmbassadorAchievement[];
}

export const AMBASSADOR_PROFILE: AmbassadorProfile = {
  name: 'Daffa Naufal Mauluddani',
  role: 'Middle Blocker Tim Nasional Indonesia & Tim Proliga LavAni',
  photos: [
    {
      id: 'daffa-timnas-flag',
      imageUrl: '/assets/aistudio/daffa_timnas_flag.webp',
      caption: 'Timnas Bola Voli Indonesia — SEA Games Vietnam',
      imagePosition: 'object-[50%_72%]',
    },
    {
      id: 'daffa-lavani-celebration',
      imageUrl: '/assets/aistudio/daffa_lavani_celebration.webp',
      caption: 'Selebrasi bersama Jakarta LavAni di Proliga',
      imagePosition: 'object-[50%_22%]',
    },
    {
      id: 'daffa-proliga-entrance',
      imageUrl: '/assets/aistudio/daffa_proliga_entrance.webp',
      caption: 'Panggung Grand Final Proliga bersama Jakarta LavAni',
      imagePosition: 'object-[50%_40%]',
    },
    {
      id: 'daffa-timnas-medal',
      imageUrl: '/assets/aistudio/daffa_timnas_medal.webp',
      caption: 'Seremonial Medali bersama Kontingen Timnas Indonesia',
      imagePosition: 'object-[50%_38%]',
    },
    {
      id: 'daffa-lavani-spike',
      imageUrl: '/assets/aistudio/daffa_lavani_spike.webp',
      caption: 'Aksi Quick Spike di atas net bersama LavAni',
      imagePosition: 'object-[50%_18%]',
    },
  ],
  achievements: [
    { id: 'ach-2026-1', year: '2026', medal: 'Emas', title: 'Proliga 2026' },
    { id: 'ach-2025-1', year: '2025', medal: 'Perak', title: 'Proliga 2025' },
    {
      id: 'ach-2024-1',
      year: '2024',
      medal: 'Emas',
      title: 'Kejurnas Livoli Divisi Utama 2024 (tercatat ganda di nomor 19 & 21)',
    },
    { id: 'ach-2024-2', year: '2024', medal: 'Perak', title: 'Proliga 2024' },
    { id: 'ach-2024-3', year: '2024', medal: 'Perak', title: 'Kapolri Cup 2024' },
    { id: 'ach-2023-1', year: '2023', medal: 'Emas', title: 'Proliga 2023' },
    {
      id: 'ach-2023-2',
      year: '2023',
      medal: 'Emas',
      title: 'SEA V League 2023 Series 1 (Indonesia)',
    },
    {
      id: 'ach-2023-3',
      year: '2023',
      medal: 'Emas',
      title: 'SEA V League 2023 Series 2 (Filipina)',
    },
    {
      id: 'ach-2023-4',
      year: '2023',
      medal: 'Perak',
      title: 'Kejurnas Livoli Divisi Utama 2023',
    },
    { id: 'ach-2022-1', year: '2022', medal: 'Emas', title: 'Proliga 2022' },
    {
      id: 'ach-2022-2',
      year: '2022',
      medal: 'Emas',
      title: 'SEA Games Vietnam 2022',
    },
    {
      id: 'ach-2022-3',
      year: '2022',
      medal: 'Emas',
      title: 'Kejurda Livoli Divisi 1 2022',
    },
  ],
};
