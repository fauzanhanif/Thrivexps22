import { SubmenuItem, ServiceDetail, PortfolioProject, GalleryItem } from '../types';

const resolvePublicAsset = (relativePath: string): string => {
  const baseUrl = import.meta.env.BASE_URL || './';
  const prefix = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${prefix}${relativePath.replace(/^\/+/, '')}`;
};

export interface HeroBackdropSlide {
  url: string;
  label: string;
  location: string;
}

export const HERO_BACKDROP_SLIDES: HeroBackdropSlide[] = [
  {
    url: resolvePublicAsset('media/events/bs-photo-2.jpg'),
    label: 'Corporate Outing PT Botani Seed Indonesia',
    location: 'Telaga Cebong, Dieng — Yogyakarta',
  },
  {
    url: resolvePublicAsset('media/events/wa-photo-5.jpg'),
    label: 'Team Bonding & Formasi Sinergi',
    location: 'Pantai Teluk Hantu, Lampung',
  },
  {
    url: resolvePublicAsset('media/events/na-photo-3.jpg'),
    label: 'Program Outbound & Kepemimpinan Nurul Anwar',
    location: 'Kebun Jati Pancawati, Bogor',
  },
  {
    url: resolvePublicAsset('media/events/wa-photo-2.jpg'),
    label: 'Ekspedisi Wisata Bahari Jahe Cantai',
    location: 'Pulau Wayang & Pahawang, Lampung',
  },
  {
    url: resolvePublicAsset('media/events/wa-photo-4.jpg'),
    label: 'Watersports & Banana Boat Adventure',
    location: 'Perairan Pahawang, Lampung',
  },
  {
    url: resolvePublicAsset('media/events/bs-photo-1.jpg'),
    label: 'Keberangkatan Armada Eksekutif Klien',
    location: 'Dieng Plateau, Jawa Tengah',
  },
];

export const HERO_BACKDROP_IMAGES: string[] = HERO_BACKDROP_SLIDES.map((s) => s.url);

export const SERVICE_SUBMENUS: SubmenuItem[] = [
  {
    id: 'service-gathering',
    title: 'Corporate & Family Gathering',
    tagline: 'Acara kebersamaan karyawan dan keluarga yang dirancang hangat untuk memperkuat ikatan jangka panjang',
    category: 'Gathering',
    badge: 'Popular',
    iconName: 'Users',
    image: resolvePublicAsset('media/events/bs-photo-2.jpg')
  },
  {
    id: 'service-teambuilding',
    title: 'Team Building & Outbound',
    tagline: 'Simulasi kolaborasi berbasis experiential learning untuk memperkuat kepercayaan dan kepemimpinan tim',
    category: 'Synergy',
    badge: 'High Impact',
    iconName: 'ShieldCheck',
    image: resolvePublicAsset('media/events/wa-photo-5.jpg')
  },
  {
    id: 'service-adventure',
    title: 'Adventure & Outdoor Expeditions',
    tagline: 'Arung jeram, safari offroad 4x4, wisata bahari antar-pulau, dan aktivitas luar ruang berstandar rescue',
    category: 'Adventure',
    badge: 'Thrilling',
    iconName: 'Compass',
    image: resolvePublicAsset('media/events/wa-photo-2.jpg')
  },
  {
    id: 'service-production',
    title: 'Event Management & Production',
    tagline: 'Penanganan acara menyeluruh dari koordinasi lapangan, panggung, tata suara, MC, hingga tim dokumentasi',
    category: 'Production',
    badge: 'Full Service',
    iconName: 'Layers',
    image: resolvePublicAsset('media/events/wa-vid-11.jpg')
  }
];

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  'service-gathering': {
    id: 'service-gathering',
    title: 'Corporate & Family Gathering',
    subtitle: 'Menciptakan Momen Kebersamaan yang Mengikat & Berkesan',
    category: 'Gathering & Appreciation',
    description: 'Program gathering yang dirancang khusus untuk mempererat tali silaturahmi antar karyawan, manajemen, dan keluarga besar perusahaan. Kami mengemas kegiatan ini dengan perpaduan relaksasi, fun engagement, apresiasi internal, dan entertainment berkualitas tinggi.',
    heroImage: resolvePublicAsset('media/events/bs-photo-2.jpg'),
    galleryImages: [
      {
        url: resolvePublicAsset('media/events/bs-photo-2.jpg'),
        caption: 'Corporate Outing PT Botani Seed Indonesia di Telaga Cebong, Dieng — Yogyakarta',
        mediaType: 'image'
      },
      {
        url: resolvePublicAsset('media/events/bs-photo-1.jpg'),
        caption: 'Keberangkatan & koordinasi armada bus wisata eksekutif PT Botani Seed Indonesia',
        mediaType: 'image'
      },
      {
        url: resolvePublicAsset('media/events/wa-photo-1.jpg'),
        caption: 'Momen gathering keluarga & komunitas Jahe Cantai di Pantai Teluk Hantu, Lampung',
        mediaType: 'image'
      },
      {
        url: resolvePublicAsset('media/events/bs-video-reels1.jpg'),
        caption: 'Video Reels Resmi: Outing PT Botani Seed Indonesia (Dieng — Yogyakarta, 26–29 Nov 2026)',
        mediaType: 'video',
        videoEmbedUrl: 'https://drive.google.com/file/d/11C064gItLJu66eQSWb7NmJQXbQJP0Kqr/preview',
        videoOrientation: 'portrait'
      }
    ],
    highlights: [
      'Konsep acara disesuaikan dengan DNA dan corporate culture perusahaan',
      'Ice-breaking yang inklusif untuk segala usia (karyawan hingga anak-anak)',
      'Gala dinner berkelas dengan hiburan live acoustic, awarding night, dan doorprize show',
      'Pilihan akomodasi premium dari resort bintang 4 hingga luxury private villa',
      'Tim dokumentasi profesional (fotografer, videografer, & drone pilot)'
    ],
    activities: [
      'Fun Family Olympiad & Carnival Games',
      'Company Milestones & Awarding Night',
      'Themed Gala Dinner & Live Performance',
      'Morning Wellness & Sunrise Yoga Session',
      'Kids Activity Zone & Creative Workshop'
    ],
    sampleItinerary: [
      { time: '07:00 - 09:30', activity: 'Departure & Scenic Transit', notes: 'Executive AC bus dengan snack & games pembuka' },
      { time: '10:00 - 12:00', activity: 'Arrival, Welcome Drink & Opening Session', notes: 'Sambutan pimpinan & Ice Breaking interaktif' },
      { time: '12:00 - 13:30', activity: 'Buffet Lunch & Room Check-in', notes: 'Prasmanan katering Nusantara / Internasional' },
      { time: '13:30 - 16:30', activity: 'Fun Synergy Team Games', notes: 'Inflatable games, team building & fun competitions' },
      { time: '16:30 - 18:30', activity: 'Free Leisure & Sunset Coffee Break', notes: 'Waktu santai santap sore di area resort' },
      { time: '19:00 - 22:00', activity: 'Grand Gala Dinner & Awarding Night', notes: 'Live band, doorprize, selebrasi tim & kembang api' }
    ],
    inclusions: [
      'Transport bus pariwisata eksekutif AC Jakarta - Lokasi PP',
      'Akomodasi resort / hotel berbintang (twin/triple share)',
      'Konsumsi lengkap: 3x makan prasmanan + 2x coffee break snack',
      'Master of Ceremony (MC) profesional dwibahasa',
      'Tim fasilitator, game master, dan crew lapangan',
      'Sound system standar konser + panggung & backdrop',
      'Paket hadiah fun games & medali penghargaan',
      'Full dokumentasi foto, video cinematic teaser, dan drone',
      'Medical first responder standby & asuransi kegiatan'
    ],
    idealFor: [
      'Perusahaan korporasi & BUMN',
      'Divisi HRD, People & Culture, dan Corporate Communication',
      'Asosiasi industri & perkumpulan alumni profesional',
      'Keluarga besar karyawan (Family Gathering Tahunan)'
    ],
    startingPrice: 'Mulai Rp 650.000 / orang',
    minParticipants: 30,
    duration: '1 Hari (One Day) atau 2H1M (Overnight)',
    imageCaption: 'Dokumentasi Acara Gathering Tahunan Klien Korporasi Thrive Experience',
    faqs: [
      {
        q: 'Apakah konsep acara bisa dikustomisasi sesuai tema internal perusahaan?',
        a: 'Ya, 100% konsep kegiatan, tema seragam, tata letak panggung, hingga materi games akan diselaraskan dengan Core Values dan tema tahunan perusahaan Anda.'
      },
      {
        q: 'Bagaimana jika membawa anak-anak dan keluarga kecil peserta?',
        a: 'Kami menyediakan Kids Corner khusus dengan pendamping terlatih, mini-carnival games, dan workshop edukatif agar orang tua dapat mengikuti sesi utama dengan tenang.'
      },
      {
        q: 'Apakah Thrive menyediakan opsi akomodasi ramah difabel atau lansia?',
        a: 'Tentu. Tim kami selalu melakukan survey venue terlebih dahulu dan mengutamakan venue dengan aksesibilitas ramah keluarga serta fasilitas kesehatan terdekat.'
      }
    ]
  },

  'service-teambuilding': {
    id: 'service-teambuilding',
    title: 'Team Building & Outbound Training',
    subtitle: 'Membongkar Silo, Membangun Kepercayaan, & Menumbuhkan Ketangguhan Tim',
    category: 'Experiential Synergy',
    description: 'Bukan sekadar permainan seru-seruan fisik tanpa makna. Program outbound Thrive dirancang berbasis ilmu perilaku organisasi dan experiential learning (Kolb Model). Setiap simulasi menantang peserta untuk berkomunikasi jernih di bawah tekanan, mendelegasikan wewenang, dan saling percaya.',
    heroImage: resolvePublicAsset('media/events/wa-photo-5.jpg'),
    galleryImages: [
      {
        url: resolvePublicAsset('media/events/wa-photo-5.jpg'),
        caption: 'Formasi lingkaran sinergi & kekompakan tim di Pantai Teluk Hantu (Aerial Drone)',
        mediaType: 'image'
      },
      {
        url: resolvePublicAsset('media/events/na-photo-3.jpg'),
        caption: 'Program Outbound & Latihan Dasar Kepemimpinan Nurul Anwar di Kebun Jati Pancawati, Bogor',
        mediaType: 'image'
      },
      {
        url: resolvePublicAsset('media/events/na-photo-1.jpg'),
        caption: 'Sesi istirahat & refreshment kebersamaan peserta outbound Nurul Anwar',
        mediaType: 'image'
      },
      {
        url: resolvePublicAsset('media/events/na-video-poster.jpg'),
        caption: 'Video Dokumentasi Outbound & Fun Games Nurul Anwar di Kebun Jati Pancawati',
        mediaType: 'video',
        videoEmbedUrl: 'https://drive.google.com/file/d/1_G0F3DOVOttHNtdIznnV43osmzPkNNgc/preview',
        videoOrientation: 'landscape'
      }
    ],
    highlights: [
      'Struktur modul berbasis Experiential Learning dengan sesi debriefing terukur',
      'Fasilitator & trainer berlisensi BNSP bidang kepemanduan outbound',
      'Laporan observasi dinamika tim (Team Dynamics Assessment Report) pasca acara',
      'Peralatan simulasi berstandar keselamatan internasional (UIAA / CE certified)',
      'Game adaptif: dapat disesuaikan untuk level staf, supervisor, hingga jajaran C-Level'
    ],
    activities: [
      'Ice Breaking & Team Identity Creation',
      'Low Impact Trust-Building Challenges',
      'Medium Impact Problem-Solving Scenarios (Blind Walk, Minefield, Bridge Building)',
      'High Impact Resilience Simulation (Survival Mission & Strategic Trade)',
      'Facilitated Psychological Debrief & Action Plan Formulation'
    ],
    sampleItinerary: [
      { time: '08:00 - 08:30', activity: 'Grouping & Conditioning', notes: 'Pelepasan atribut jabatan & pembagian tim lintas unit' },
      { time: '08:30 - 10:00', activity: 'Synergy Energizer & Trust Drills', notes: 'Membongkar batasan canggung dan menguji kepercayaan' },
      { time: '10:00 - 10:15', activity: 'Energy Refresh Break', notes: 'Snack sehat, kelapa muda, dan hidrasi' },
      { time: '10:15 - 12:30', activity: 'Strategic Problem Solving Simulation', notes: 'Siklus tantangan: perencanaan, eksekusi, & evaluasi' },
      { time: '12:30 - 13:30', activity: 'Mindful Lunch & Networking', notes: 'Makan siang bersama tanpa sekat posisi' },
      { time: '13:30 - 15:30', activity: 'The Ultimate Team Challenge', notes: 'Satu misi besar di mana semua kelompok harus bersatu' },
      { time: '15:30 - 16:30', activity: 'Insightful Debrief & Commitment Wall', notes: 'Refleksi fasilitator & deklarasi komitmen kerja baru' }
    ],
    inclusions: [
      'Master Trainer & Fasilitator Outbound bersertifikasi BNSP',
      'Logistik dan peralatan permainan lengkap berstandar safety',
      'Arena lapangan outbound exclusive + tenda peneduh / aula',
      'Konsumsi: makan siang prasmanan + 2x snack coffee break',
      'Air mineral bebas isi ulang (hydration station)',
      'Name tag / bandana identitas kelompok peserta',
      'Team Dynamics Evaluation Report untuk manajemen HRD',
      'Tim First-Aid Kit & paramedis lapangan',
      'Asuransi kecelakaan diri seluruh peserta'
    ],
    idealFor: [
      'Tim baru terbentuk (New Team Mergers / Post-M&A)',
      'Divisi penjualan (Sales & Marketing Boost)',
      'Leadership Camp untuk calon manajer dan supervisor',
      'Perusahaan yang ingin menyelesaikan problem komunikasi internal'
    ],
    startingPrice: 'Mulai Rp 385.000 / orang',
    minParticipants: 20,
    duration: '1 Hari Penuh (Full Day: 6-8 Jam)',
    imageCaption: 'Aktivitas Team Building Dinamis & Outbound Fasilitasi Thrive Experience',
    faqs: [
      {
        q: 'Apakah games outbound melelahkan secara fisik atau berbahaya bagi usia senior?',
        a: 'Tidak. Kami merancang permainan bertingkat (low, medium, dynamic). Fokus utama adalah strategi berpikir dan komunikasi, bukan ketahanan fisik atletik.'
      },
      {
        q: 'Apakah kami mendapatkan laporan evaluasi setelah kegiatan?',
        a: 'Ya. Fasilitator kami mencatat pola perilaku kepemimpinan, hambatan komunikasi, dan sinergi tim, lalu menyusun laporan Team Dynamics Assessment untuk HRD.'
      },
      {
        q: 'Dapatkah program team building digabungkan dengan meeting tahunan?',
        a: 'Sangat bisa. Kami sering memadukan sesi formal Raker/Townhall di pagi hari dengan sesi team building outbound penyegar di siang atau sore harinya.'
      }
    ]
  },

  'service-adventure': {
    id: 'service-adventure',
    title: 'Adventure & Outdoor Expeditions',
    subtitle: 'Memacu Adrenalin, Menembus Batas, & Menikmati Keindahan Alam Bebas',
    category: 'Wilderness & Adrenaline',
    description: 'Bawa tim Anda keluar dari zona nyaman menuju keindahan alam bebas yang menantang. Dari mengarungi jeram sungai Citarik dan Cisadane, menembus jalur lumpur dengan jip 4x4 Land Rover klasik, hingga permainan strategi taktis paintball di tengah hutan pinus rimbun.',
    heroImage: resolvePublicAsset('media/events/wa-photo-2.jpg'),
    galleryImages: [
      {
        url: resolvePublicAsset('media/events/wa-photo-2.jpg'),
        caption: 'Eksplorasi panorama pantai pasir putih Pulau Wayang & Teluk Hantu (Aerial Drone)',
        mediaType: 'image'
      },
      {
        url: resolvePublicAsset('media/events/wa-photo-4.jpg'),
        caption: 'Keseruan watersports & banana boat di perairan Pahawang dengan pengawalan keselamatan penuh',
        mediaType: 'image'
      },
      {
        url: resolvePublicAsset('media/events/wa-photo-4.jpg'),
        caption: 'Video Aftermovie: Jahe Cantai Goes To Pulau Wayang & Pahawang, Lampung',
        mediaType: 'video',
        videoEmbedUrl: 'https://drive.google.com/file/d/1aNZajRL6tN0Dri7xMqVHesMqys4RcrgQ/preview',
        videoOrientation: 'landscape'
      }
    ],
    highlights: [
      'Standard Operating Procedure (SOP) keselamatan ekstrem ketat berstandar rescue',
      'Skipper rafting & driver offroad berlisensi resmi dengan jam terbang tinggi',
      'Peralatan pelampung, helm, perahu, dan tali bersertifikasi internasional',
      'Termasuk tim rescue air (swimmer team) dan unit medis siaga di titik rawan',
      'Asuransi kecelakaan diri khusus olahraga petualangan luar ruang'
    ],
    activities: [
      'White Water Rafting (Arung Jeram 5 km, 9 km, hingga 12 km Grade 3+)',
      '4x4 Offroad Safari Expedition (Trek Hutan Hambalang, Sukawana, atau Cisarua)',
      'Paintball War Simulation (Taktik militer di tengah hutan alam)',
      'River Tubing & Body Rafting Canyon',
      'Wilderness Bushcraft & Glamping Campfire Night'
    ],
    sampleItinerary: [
      { time: '08:30 - 09:30', activity: 'Arrival & Welcome Refreshment', notes: 'Kelapa muda, pisang rebus & safety waiver registration' },
      { time: '09:30 - 10:00', activity: 'Gear Fitting & Safety Briefing', notes: 'Pemasangan pelampung, helm, dan instruksi rescue dasar' },
      { time: '10:00 - 12:30', activity: 'White Water Rafting Expedition', notes: 'Menaklukkan 15+ jeram menantang dipandu skipper handal' },
      { time: '12:30 - 13:00', activity: 'Rest Area & Rescue Pickup', notes: 'Transit armada lokal kembali ke basecamp awal' },
      { time: '13:00 - 14:30', activity: 'Shower & Traditional Hot Lunch', notes: 'Makan siang prasmanan masakan khas Sunda lezat' },
      { time: '14:30 - 16:30', activity: 'Offroad Jeep Safari or Paintball Match', notes: 'Petualangan lanjutan melintasi jalur offroad perkebunan' }
    ],
    inclusions: [
      'Perahu karet arung jeram kualitas terbaik & dayung standar kompetisi',
      'Pelampung keselamatan (life jacket) & helm bersertifikat standar rescue',
      'Pemandu sungai (skipper) bersertifikasi + rescue swimmer standby',
      'Armada Jeep 4x4 lokal beserta driver handal untuk offroad safari',
      'Senjata paintball semi-otomatis, google mask, dan 50 peluru per peserta',
      'Ruang bilas, locker, dan fasilitas basecamp nyaman',
      'Makan siang prasmanan Sunda + kelapa muda segar',
      'Tim dokumentasi action-shot foto & video kamera tahan air',
      'Asuransi petualangan luar ruang (Full Coverage)'
    ],
    idealFor: [
      'Kelompok pencinta tantangan adrenalin & alam terbuka',
      'Reward trip untuk tim dengan performa terbaik (Sales Incentive)',
      'Komunitas otomotif dan pecinta petualangan luar ruang',
      'Organisasi yang ingin membangun mental tangguh dan keberanian'
    ],
    startingPrice: 'Mulai Rp 450.000 / orang',
    minParticipants: 15,
    duration: 'Half Day (4 Jam) hingga Full Day (8 Jam)',
    imageCaption: 'Petualangan Arung Jeram & Offroad Safari Ekspedisi Bersama Thrive Experience',
    faqs: [
      {
        q: 'Apakah peserta yang tidak bisa berenang aman mengikuti arung jeram?',
        a: 'Sangat aman! Seluruh peserta wajib mengenakan Life Jacket berkekuatan apung tinggi, didampingi skipper bersertifikasi, serta tim rescue air yang siaga di setiap jeram deras.'
      },
      {
        q: 'Berapa batasan usia untuk rafting dan offroad safari?',
        a: 'Untuk rafting jalur keluarga (5 km), usia minimal 7 tahun hingga 60 tahun (dalam kondisi fisik sehat tanpa riwayat penyakit jantung/asma akut).'
      },
      {
        q: 'Bagaimana bila cuaca hujan lebat turun?',
        a: 'Kami memiliki early warning system debit air sungai. Jika debit air melebihi batas aman, rute akan dialihkan ke skenario alternatif atau ditunda demi keselamatan mutlak.'
      }
    ]
  },

  'service-production': {
    id: 'service-production',
    title: 'Event Management & Production',
    subtitle: 'Solusi Turnkey Eksekusi Event: Audio Visual, Stage, Lighting, & Talent',
    category: 'Production & Show Direction',
    description: 'Mengubah ide kreatif menjadi panggung pertunjukan yang memukau. Tim produksi Thrive menangani seluruh aspek teknis: mulai dari visual 3D rendering venue, konstruksi panggung megah, sistem tata suara standar konser, tata lampu dinamis, multimedia LED screen, hingga manajemen talent dan artis.',
    heroImage: resolvePublicAsset('media/events/wa-vid-11.jpg'),
    galleryImages: [
      {
        url: resolvePublicAsset('media/events/wa-vid-11.jpg'),
        caption: 'Briefing rute, keselamatan, dan rundown oleh tim lapangan Thrive Experience di Dermaga Pulau Wayang',
        mediaType: 'image'
      },
      {
        url: resolvePublicAsset('media/events/bs-photo-1.jpg'),
        caption: 'Koordinasi armada bus pariwisata eksekutif dan logistik perjalanan klien korporasi',
        mediaType: 'image'
      },
      {
        url: resolvePublicAsset('media/events/wa-vid-11.jpg'),
        caption: 'Video Briefing Lapangan & Koordinasi Kru Thrive Experience bersama Peserta',
        mediaType: 'video',
        videoEmbedUrl: 'https://drive.google.com/file/d/1zLk7LKc0ctTClw8Wj4gKvKPhEInvYxSU/preview',
        videoOrientation: 'landscape'
      }
    ],
    highlights: [
      'Visualisasi konsep venue berbasis 3D CAD & Digital Rendering sebelum eksekusi',
      'Sound System Line Array standar konser internasional (5.000 - 40.000 Watt)',
      'LED Screen Display P2.9 / P3.9 Indoor & Outdoor dengan refresh rate tinggi',
      'Show Director, Stage Manager, dan Floor Crew berpengalaman di event nasional',
      'Koneksi luas dengan MC profesional, band pengisi acara, dan artis ternama'
    ],
    activities: [
      'Grand Opening Ceremony & Product Launching',
      'Corporate Anniversary & Gala Dinner Show',
      'Conference, Hybrid Summit & Multi-camera Live Streaming',
      'Exhibition Booth Design & Fabrication',
      'Awarding Night & Entertainment Spectacular'
    ],
    sampleItinerary: [
      { time: 'H-1 Event', activity: 'Venue Ingress & Rigging Setup', notes: 'Instalasi panggung, struktur truss, LED screen, dan tata lampu' },
      { time: 'H-0 (09:00)', activity: 'Audio Visual Alignment & Calibration', notes: 'Penyetelan sistem tata suara, video switcher, dan delay speaker' },
      { time: 'H-0 (14:00)', activity: 'Full Technical Rehearsal (Gladi Resik)', notes: 'Gladi kotor & gladi bersih bersama MC, talent, dan cue director' },
      { time: 'H-0 (18:00)', activity: 'Doors Open & VIP Reception', notes: 'Ambience lighting, welcome music, dan registrasi tamu digital' },
      { time: 'H-0 (19:00)', activity: 'Main Show Execution', notes: 'Opening dance, speech, awarding session, dan penampilan bintang tamu' },
      { time: 'H-0 (22:30)', activity: 'Closing & Safe Egress', notes: 'Pembongkaran tertib dan serah terima materi rekaman dokumentasi' }
    ],
    inclusions: [
      'Panggung rigging / melamin customized sesuai ukuran venue',
      'Sistem tata suara (Sound system) premium beserta sound engineer ahli',
      'Tata lampu panggung (Moving head beam, par LED, follow spot, hazer effect)',
      'Videotron LED Screen resolusi tajam beserta video playback switcher',
      'Show Director, Stage Manager, Lighting Operator & Audio Engineer',
      'Master of Ceremony (MC) berpengalaman',
      'Multi-camera video shooting (Full HD / 4K) & drone aerial shoot',
      'Backstage hospitality management & genset kelistrikan cadangan'
    ],
    idealFor: [
      'Peluncuran produk baru (Product Launching)',
      'Ulang tahun korporasi (Corporate Anniversary & Gala Dinner)',
      'Malam penganugerahan (National Awarding Night)',
      'Konferensi industri berskala besar & konser apresiasi karyawan'
    ],
    startingPrice: 'Customized (Sesuai Spesifikasi Teknis & Skala Venue)',
    minParticipants: 50,
    duration: 'Persiapan H-1 hingga Hari-H (Turnkey Project)',
    imageCaption: 'Produksi Panggung & Tata Lampu Konser Korporasi oleh Thrive Experience',
    faqs: [
      {
        q: 'Apakah tim Thrive dapat membantu pengurusan izin keramaian kepolisian dan genset?',
        a: 'Ya. Sebagai EO profesional, kami menangani seluruh perizinan resmi kepolisian, satgas setempat, hingga koordinasi genset daya cadangan tanpa membebani klien.'
      },
      {
        q: 'Apakah bisa mengundang artis nasional atau bintang tamu tertentu?',
        a: 'Bisa. Kami memiliki jalur langsung dengan manajemen artis, band ternama, komika stand-up, dan MC papan atas Indonesia dengan biaya negosiasi transparan.'
      },
      {
        q: 'Bagaimana jika event kami diadakan secara hybrid (online & offline)?',
        a: 'Kami memiliki tim broadcast khusus dengan setup multi-kamera PTZ/Broadcast, audio interface studio, dan platform streaming aman berkapasitas ribuan pemirsa online.'
      }
    ]
  }
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'proj-botani-seed',
    client: 'PT Botani Seed Indonesia',
    title: 'Corporate Outing & Gathering: Dieng — Yogyakarta',
    category: 'Corporate Gathering & Outing',
    location: 'Telaga Cebong, Dieng & Yogyakarta',
    participants: 25,
    year: '2026',
    challenge: 'Menyelenggarakan perjalanan corporate outing 4 hari 3 malam (26–29 November 2026) yang memadukan eksplorasi destinasi dataran tinggi Dieng dan Yogyakarta dengan kenyamanan transportasi serta kekompakan tim.',
    solution: 'Thrive Experience mengatur seluruh rangkaian perjalanan secara end-to-end: armada bus pariwisata eksekutif, penginapan, konsumsi, rundown rute Telaga Cebong – Dieng – Yogyakarta, hingga dokumentasi foto dan video Reels.',
    outcome: 'Seluruh rangkaian acara selama 4 hari berjalan lancar, tepat waktu, dan penuh keakraban. Tim dokumentasi Thrive menghasilkan arsip foto lengkap serta video Reels highlight perjalanan.',
    deliverables: ['Full Trip Management', 'Bus Eksekutif & Akomodasi', 'Tour Leader & Crew', 'Foto & Video Reels Highlight'],
    imageUrl: resolvePublicAsset('media/events/bs-photo-2.jpg'),
    videoEmbedUrl: 'https://drive.google.com/file/d/11C064gItLJu66eQSWb7NmJQXbQJP0Kqr/preview',
    videoOrientation: 'portrait'
  },
  {
    id: 'proj-nurul-anwar',
    client: 'Nurul Anwar',
    title: 'Program Outbound & Latihan Dasar Kepemimpinan',
    category: 'Team Building & Outbound',
    location: 'Kebun Jati Pancawati, Bogor',
    participants: 60,
    year: '2026',
    challenge: 'Membangun karakter kepemimpinan, kemandirian, dan kerja sama antarpeserta didik dalam suasana alam terbuka yang aman, edukatif, namun tetap menyenangkan.',
    solution: 'Merancang rangkaian outbound games kolaboratif, sesi ice-breaking, serta pendampingan langsung oleh fasilitator dan tim lapangan Thrive Experience di kawasan sejuk Kebun Jati Pancawati.',
    outcome: 'Peserta antusias mengikuti setiap tantangan dari awal hingga akhir dengan peningkatan kekompakan kelompok, disertai dokumentasi foto dan video kegiatan yang lengkap.',
    deliverables: ['Konsep Outbound Edukatif', 'Fasilitator & Game Master', 'Konsumsi & Area Kebun Jati', 'Dokumentasi Foto & Video'],
    imageUrl: resolvePublicAsset('media/events/na-photo-3.jpg'),
    videoEmbedUrl: 'https://drive.google.com/file/d/1_G0F3DOVOttHNtdIznnV43osmzPkNNgc/preview',
    videoOrientation: 'landscape'
  },
  {
    id: 'proj-jahe-cantai',
    client: 'Jahe Cantai',
    title: 'Jahe Cantai Goes To Pulau Wayang & Pahawang',
    category: 'Adventure & Family Gathering',
    location: 'Pulau Wayang, Pantai Teluk Hantu & Pahawang, Lampung',
    participants: 20,
    year: '2026',
    challenge: 'Mengemas perjalanan wisata bahari lintas pulau selama 3 hari 2 malam (24–26 Oktober 2026) untuk rombongan lintas usia agar tetap aman, nyaman, dan penuh momen berkesan.',
    solution: 'Thrive menyediakan manajemen transportasi darat & kapal wisata, briefing keselamatan di dermaga, aktivitas watersports banana boat, permainan kebersamaan di pantai, serta liputan kamera dan drone.',
    outcome: 'Zero incident sepanjang penyeberangan dan aktivitas laut. Seluruh peserta menikmati pengalaman pulau pribadi di Teluk Hantu hingga Pulau Wayang lengkap dengan aftermovie udara.',
    deliverables: ['Transport Bus & Kapal Wisata', 'Watersports & Island Hopping', 'Kru Lapangan & Safety Briefing', 'Foto & Video Aerial Drone'],
    imageUrl: resolvePublicAsset('media/events/wa-photo-1.jpg'),
    videoEmbedUrl: 'https://drive.google.com/file/d/1aNZajRL6tN0Dri7xMqVHesMqys4RcrgQ/preview',
    videoOrientation: 'landscape'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-wa-aerial',
    title: 'Eksplorasi Pantai Pulau Wayang & Teluk Hantu',
    description: 'Dokumentasi udara panorama pantai pasir putih dan perairan biru jernih selama rangkaian trip Pulau Wayang & Pahawang.',
    category: 'adventure',
    location: 'Pulau Wayang & Teluk Hantu, Lampung',
    aspect: 'wide',
    mediaType: 'image',
    imageUrl: resolvePublicAsset('media/events/wa-photo-2.jpg'),
    eventGroup: 'Trip Pulau Wayang & Pahawang'
  },
  {
    id: 'gal-wa-video-aftermovie',
    title: 'Video Aftermovie: Jahe Cantai Goes To Pulau Wayang & Pahawang',
    description: 'Rekaman video highlight perjalanan wisata bahari, kebersamaan peserta, dan dokumentasi drone di Lampung.',
    category: 'adventure',
    location: 'Pulau Wayang & Pahawang, Lampung',
    aspect: 'wide',
    mediaType: 'video',
    imageUrl: resolvePublicAsset('media/events/wa-photo-4.jpg'),
    videoEmbedUrl: 'https://drive.google.com/file/d/1aNZajRL6tN0Dri7xMqVHesMqys4RcrgQ/preview',
    videoOrientation: 'landscape',
    eventGroup: 'Trip Pulau Wayang & Pahawang'
  },
  {
    id: 'gal-bs-cebong',
    title: 'Corporate Outing PT Botani Seed Indonesia di Telaga Cebong',
    description: 'Momen foto bersama tim PT Botani Seed Indonesia di kawasan dataran tinggi Dieng selama agenda outing 4 hari 3 malam.',
    category: 'gathering',
    location: 'Telaga Cebong, Dieng — Yogyakarta',
    aspect: 'wide',
    mediaType: 'image',
    imageUrl: resolvePublicAsset('media/events/bs-photo-2.jpg'),
    eventGroup: 'PT Botani Seed Indonesia'
  },
  {
    id: 'gal-bs-reels',
    title: 'Video Reels: PT Botani Seed Indonesia (Dieng — Yogyakarta)',
    description: 'Cuplikan reels resmi perjalanan corporate outing PT Botani Seed Indonesia tanggal 26–29 November 2026.',
    category: 'gathering',
    location: 'Dieng — Yogyakarta',
    aspect: 'wide',
    mediaType: 'video',
    imageUrl: resolvePublicAsset('media/events/bs-video-reels1.jpg'),
    videoEmbedUrl: 'https://drive.google.com/file/d/11C064gItLJu66eQSWb7NmJQXbQJP0Kqr/preview',
    videoOrientation: 'portrait',
    eventGroup: 'PT Botani Seed Indonesia'
  },
  {
    id: 'gal-wa-circle',
    title: 'Formasi Lingkaran Sinergi & Kekompakan Tim (Drone Shot)',
    description: 'Aktivitas team bonding di bibir pantai pasir putih yang diabadikan langsung menggunakan kamera drone.',
    category: 'teambuilding',
    location: 'Pantai Teluk Hantu, Lampung',
    aspect: 'wide',
    mediaType: 'image',
    imageUrl: resolvePublicAsset('media/events/wa-photo-5.jpg'),
    eventGroup: 'Trip Pulau Wayang & Pahawang'
  },
  {
    id: 'gal-na-group',
    title: 'Outbound & Edukasi Kepemimpinan — Nurul Anwar',
    description: 'Foto bersama seluruh peserta outbound dan pendamping sekolah Nurul Anwar di kawasan hijau Kebun Jati Pancawati.',
    category: 'teambuilding',
    location: 'Kebun Jati Pancawati, Bogor',
    aspect: 'wide',
    mediaType: 'image',
    imageUrl: resolvePublicAsset('media/events/na-photo-3.jpg'),
    eventGroup: 'Outbound Nurul Anwar'
  },
  {
    id: 'gal-na-video',
    title: 'Video Dokumentasi Outbound & Fun Games — Nurul Anwar',
    description: 'Rangkaian cuplikan video aktivitas permainan kolaborasi, dinamika kelompok, dan keceriaan peserta di Kebun Jati Pancawati.',
    category: 'teambuilding',
    location: 'Kebun Jati Pancawati, Bogor',
    aspect: 'wide',
    mediaType: 'video',
    imageUrl: resolvePublicAsset('media/events/na-video-poster.jpg'),
    videoEmbedUrl: 'https://drive.google.com/file/d/1_G0F3DOVOttHNtdIznnV43osmzPkNNgc/preview',
    videoOrientation: 'landscape',
    eventGroup: 'Outbound Nurul Anwar'
  },
  {
    id: 'gal-wa-banana',
    title: 'Keseruan Watersports & Banana Boat di Perairan Pahawang',
    description: 'Aktivitas petualangan air yang penuh tawa dan adrenalin dengan pengawalan keselamatan penuh bagi seluruh peserta.',
    category: 'adventure',
    location: 'Pahawang, Lampung',
    aspect: 'wide',
    mediaType: 'image',
    imageUrl: resolvePublicAsset('media/events/wa-photo-4.jpg'),
    eventGroup: 'Trip Pulau Wayang & Pahawang'
  },
  {
    id: 'gal-bs-bus',
    title: 'Keberangkatan & Transportasi Eksekutif PT Botani Seed Indonesia',
    description: 'Tim PT Botani Seed Indonesia bersiap sebelum mengeksplorasi rute wisata Dieng dan Yogyakarta bersama armada bus eksekutif.',
    category: 'gathering',
    location: 'Dieng Plateau, Jawa Tengah',
    aspect: 'wide',
    mediaType: 'image',
    imageUrl: resolvePublicAsset('media/events/bs-photo-1.jpg'),
    eventGroup: 'PT Botani Seed Indonesia'
  },
  {
    id: 'gal-wa-crew-video',
    title: 'Video Briefing Lapangan & Koordinasi Kru Thrive Experience',
    description: 'Dokumentasi tim lapangan Thrive Experience saat memberikan briefing rute, keselamatan, dan rundown kepada peserta sebelum penyeberangan.',
    category: 'production',
    location: 'Dermaga Pulau Wayang, Lampung',
    aspect: 'wide',
    mediaType: 'video',
    imageUrl: resolvePublicAsset('media/events/wa-vid-11.jpg'),
    videoEmbedUrl: 'https://drive.google.com/file/d/1zLk7LKc0ctTClw8Wj4gKvKPhEInvYxSU/preview',
    videoOrientation: 'landscape',
    eventGroup: 'Trip Pulau Wayang & Pahawang'
  },
  {
    id: 'gal-wa-banner',
    title: 'Momen Gathering Keluarga & Komunitas — Jahe Cantai',
    description: 'Foto kebersamaan peserta di Pantai Teluk Hantu bersama tim pendamping Thrive Experience.',
    category: 'gathering',
    location: 'Pantai Teluk Hantu, Lampung',
    aspect: 'wide',
    mediaType: 'image',
    imageUrl: resolvePublicAsset('media/events/wa-photo-1.jpg'),
    eventGroup: 'Trip Pulau Wayang & Pahawang'
  },
  {
    id: 'gal-na-refresh',
    title: 'Sesi Istirahat & Refreshment Peserta Outbound Nurul Anwar',
    description: 'Suasana akrab dan hangat saat jeda istirahat di sela aktivitas outbound dan pelatihan kepemimpinan.',
    category: 'teambuilding',
    location: 'Kebun Jati Pancawati, Bogor',
    aspect: 'wide',
    mediaType: 'image',
    imageUrl: resolvePublicAsset('media/events/na-photo-1.jpg'),
    eventGroup: 'Outbound Nurul Anwar'
  }
];

export const CLIENT_LOGOS: string[] = [
  'PT Botani Seed Indonesia',
  'Nurul Anwar',
  'Jahe Cantai'
];
