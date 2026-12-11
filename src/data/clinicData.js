export const whatsappBase = 'https://wa.me/+6282279795023'
export const whatsappTemplate = (service) => `Halo%20Super%20Ring%20Baskoro%2C%20saya%20ingin%20tanya%20tentang%20layanan%20${encodeURIComponent(service)}.%20Mohon%20info%20jadwal%20dan%20estimasi%20harga.`

const images = import.meta.glob('../assets/*.{jpg,jpeg,png,webp}', {
    eager: true,
    import: 'default',
});

// Contoh mengambil path hasil build:
const certi1Url = images['../assets/certi1.jpg'];
const certi2Url = images['../assets/certi2.jpg'];
const certi3Url = images['../assets/certi3.jpg'];
const certi4Url = images['../assets/certi4.jpg'];
const certi5Url = images['../assets/certi5.jpg'];
const certi6Url = images['../assets/certi6.jpg'];

const testi1Url = images['../assets/testimoni_sunat4.jpeg'];
const testi2Url = images['../assets/testimoni_sunat2.jpeg'];
const testi3Url = images['../assets/testimoni_sunat3.jpeg'];

const mobil1Url = images['../assets/mobil.jpg'];
const mobil2Url = images['../assets/mobilASAP.jpg'];


export const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Layanan', href: '#services' },
    { label: 'Profil', href: '#profile' },
    { label: 'Metode', href: '#methods' },
    { label: 'Sertifikat', href: '#certificates' },
    // { label: 'Dokumentasi', href: '#gallery' },
    { label: 'Kontak', href: '#contact' },
]

export const hero = {
    title: 'Layanan Sunat Modern & Perawatan Luka Profesional - Ke Rumah Anda',
    subtitle:
        'Perawatan medis steril, nyaman, dan aman untuk keluarga Anda dengan layanan homecare dan perawat tersertifikasi.',
    badges: [
        '5+ Thn Pengalaman',
        '100% Alat Steril & Single-Use',
        'Homecare Available',
    ],
    ctaLabel: 'Konsultasi WhatsApp',
}

export const services = [
    {
        title: 'Sunat Modern',
        tags: ['Anak', 'Dewasa', 'Homecare'],
        highlights: [
            'Tanpa Jarum',
            'Minim Nyeri',
            'Bebas Mandi',
            'Metode Klamp/Ring',
        ],
    },
    {
        title: 'Perawatan Luka Modern',
        tags: ['Diabetes/Gangren', 'Dekubitus', 'Post-Op'],
        highlights: [
            'Berpengalaman',
            'Cegah Amputasi',
            'Higienis',
        ],
    },
]

export const profile = {
    name: 'Perawat Randi Baskoro, Amd.Kep',
    role: 'Perawat Profesional & Klinik Homecare',
    description:
        'Saya adalah perawat berpengalaman dengan spesialisasi wound care modern dan layanan sunat anak & dewasa. Sertifikasi keselamatan, protokol steril, dan perawatan pasien komprehensif adalah prioritas utama.',
    highlights: [
        'Steril & Sekali Pakai',
        'Pembiusan Tanpa Jarum',
        'Layanan Homecare Kunjungan Rumah',
        'Garansi Dampingan Sembuh',
    ],
}

export const methods = [
    {
        id: 'Ring / Klamp',
        title: 'Metode Ring/Klamp',
        subtitle: 'Paling Populer untuk Anak • Tersedia Bonus Mobil Remot!',
        age: 'Usia 1-12 Tahun',
        priceLabel: 'Mulai Rp 750.000',
        includeNote: 'Include Celana Dalam Sunat • Bisa Pilih Bonus Mobil Remot',
        featured: true,
        benefits: ['Cepat & Tanpa Jahitan', 'Minim Risiko & Bebas Mandi', 'Bisa Pilih Bonus Mobil Remot'],
    },
    {
        id: 'Sealer / Lem',
        title: 'Metode Sealer / Lem',
        subtitle: 'Tanpa Jahitan & Rapi • Tersedia Bonus Mobil Remot!',
        age: 'Semua Usia',
        priceLabel: 'Mulai Rp 750.000',
        includeNote: 'Include Celana Dalam Sunat • Bisa Pilih Bonus Mobil Remot',
        featured: true,
        benefits: ['Tanpa Jahitan & Cepat Selesai', 'Nyeri Lebih Rendah', 'Bisa Pilih Bonus Mobil Remot'],
    },
    {
        id: 'Manual / Jahit',
        title: 'Metode Manual / Jahit',
        subtitle: 'Pilihan Ekonomis & Terpercaya',
        age: 'Semua Usia / Dewasa',
        priceLabel: 'Rp 450.000',
        includeNote: 'Include Celana Dalam Sunat (Tanpa Bonus Mobil-mobilan)',
        featured: false,
        benefits: ['Metode Konvensional Presisi', 'Biaya Paling Terjangkau', 'Include Celana Dalam Sunat'],
    },
]

export const rcCarTemplateImages = {
    mobilRemot:
        mobil1Url,
    mobilRemotSedang:
        mobil2Url,
}

export const rcCarFallbackImage =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240" fill="none">
          <rect width="400" height="240" rx="24" fill="#eef6ff"/>
          <circle cx="340" cy="40" r="55" fill="#39b8fd" fill-opacity="0.16"/>
          <circle cx="55" cy="200" r="65" fill="#00685f" fill-opacity="0.12"/>
          <path d="M85 152 L115 104 C122 93 134 88 148 88 L244 88 C260 88 273 95 282 108 L314 148 C323 151 328 159 328 168 L328 176 C328 182 323 186 317 186 L83 186 C77 186 72 182 72 176 L72 164 C72 157 77 153 85 152 Z" fill="#00685f"/>
          <path d="M132 102 L152 98 L242 98 L266 126 L120 126 Z" fill="#dff4ff"/>
          <circle cx="132" cy="184" r="26" fill="#111c2d"/>
          <circle cx="132" cy="184" r="12" fill="#cbd8f6"/>
          <circle cx="272" cy="184" r="26" fill="#111c2d"/>
          <circle cx="272" cy="184" r="12" fill="#cbd8f6"/>
          <rect x="176" y="42" width="48" height="30" rx="8" fill="#825100"/>
          <line x1="200" y1="42" x2="200" y2="20" stroke="#825100" stroke-width="4" stroke-linecap="round"/>
          <circle cx="200" cy="18" r="5" fill="#f59e0b"/>
        </svg>`
    )

function createBonusTiers(methodLabel) {
    return [
        {
            id: 'tanpa-hadiah',
            title: 'Tanpa Hadiah Sunat',
            shortLabel: 'Tanpa Hadiah (Celana Sunat)',
            price: 750000,
            priceFormatted: 'Rp 750.000',
            diffText: 'Paket Standar',
            includeText: 'Include Celana Dalam Sunat',
            description: `Layanan sunat ${methodLabel} lengkap sudah termasuk Celana Dalam Sunat.`,
            image: null,
            badge: 'Standar',
            recommended: false,
            whatsappLabel: 'Tanpa Hadiah Sunat (Include Celana Dalam Sunat)',
        },
        {
            id: 'mobil-remot',
            title: 'Bonus Mobil Remot',
            shortLabel: 'Bonus Mobil Remot',
            price: 850000,
            priceFormatted: 'Rp 850.000',
            diffText: 'Cuma +Rp 100rb',
            includeText: 'Include Celana Dalam Sunat + Bonus Mobil Remot',
            description: 'Anak langsung senang! Pulang sunat bawa Mobil Remot seru + Celana Dalam Sunat.',
            image: rcCarTemplateImages.mobilRemot,
            badge: 'Favorit Anak',
            recommended: false,
            whatsappLabel: 'Bonus Mobil Remot + Celana Dalam Sunat',
        },
        {
            id: 'mobil-remot-sedang',
            title: 'Bonus Mobil Remot Sedang',
            shortLabel: 'Bonus Mobil Remot Sedang',
            price: 950000,
            priceFormatted: 'Rp 950.000',
            diffText: 'Lebih Besar & Gagah!',
            includeText: 'Include Celana Dalam Sunat + Bonus Mobil Remot Sedang',
            description: 'Pilihan paling disukai anak! Mobil Remot ukuran sedang yang lebih besar & keren + Celana Dalam Sunat.',
            image: rcCarTemplateImages.mobilRemotSedang,
            badge: 'Rekomendasi Terbaik',
            recommended: true,
            whatsappLabel: 'Bonus Mobil Remot Sedang + Celana Dalam Sunat',
        },
    ]
}

export const sunatMethodPackages = {
    'Ring / Klamp': {
        id: 'Ring / Klamp',
        label: 'Ring / Klamp',
        badge: 'Populer • BONUS',
        priceLabel: 'Mulai Rp 750.000',
        shortDesc: 'Metode modern minim nyeri, bebas mandi, plus pilihan hadiah Mobil Remot!',
        supportsBonus: true,
        bonuses: createBonusTiers('Ring/Klamp'),
    },
    'Sealer / Lem': {
        id: 'Sealer / Lem',
        label: 'Sealer / Lem',
        badge: 'Tanpa Jahitan • BONUS',
        priceLabel: 'Mulai Rp 750.000',
        shortDesc: 'Penutupan luka rapi dengan lem medis khusus, plus pilihan hadiah Mobil Remot!',
        supportsBonus: true,
        bonuses: createBonusTiers('Sealer/Lem'),
    },
    'Manual / Jahit': {
        id: 'Manual / Jahit',
        label: 'Manual / Jahit',
        badge: 'Hemat',
        priceLabel: 'Rp 450.000',
        shortDesc: 'Metode konvensional terpercaya dengan biaya paling terjangkau.',
        supportsBonus: false,
        bonuses: [
            {
                id: 'tanpa-hadiah',
                title: 'Tanpa Hadiah Sunat',
                shortLabel: 'Include Celana Dalam Sunat',
                price: 450000,
                priceFormatted: 'Rp 450.000',
                diffText: 'Paket Hemat',
                includeText: 'Include Celana Dalam Sunat (Tanpa Bonus Mobil-mobilan)',
                description: 'Sudah termasuk Celana Dalam Sunat. Tidak ada bonus mobil-mobilan pada metode Manual/Jahit.',
                image: null,
                badge: 'Include Celana Sunat',
                recommended: false,
                whatsappLabel: 'Include Celana Dalam Sunat (Tanpa Bonus Mobil-mobilan)',
            },
        ],
    },
}

export function getSunatPackageSelection(metodeSunat, bonusId) {
    const methodPkg = sunatMethodPackages[metodeSunat] || sunatMethodPackages['Ring / Klamp']
    const matchedBonus =
        methodPkg.bonuses.find((item) => item.id === bonusId) || methodPkg.bonuses[0]
    return {
        methodPkg,
        bonus: matchedBonus,
    }
}

export const woundCare = {
    summary:
        'Perawatan luka modern berfokus pada keseimbangan kelembapan, proteksi steril, dan evaluasi berkala. Kami menangani luka diabetes, dekubitus, post-op, dan luka bakar dengan protokol perawatan terkini.',
    conditions: [
        'Ulkus Diabetikum',
        'Dekubitus',
        'Luka Operasi Terbuka',
        'Luka Bakar',
    ],
    workflow: ['Pengkajian', 'Debridement', 'Modern Dressing', 'Evaluasi'],
}

export const certificates = [
    {
        title: 'Pengembangan Profesi Berkelanjutan (PPO) Aktif',
        subtitle: 'Pelatihan Ilmu Keperawatan Indonesia (PIKI)',
        image:certi1Url,
    },
    {
        title: 'Certified Wound Care Clinician Associate Program',
        subtitle: 'InWCCA Certification',
        image:
            certi2Url,
    },
    {
        title: 'Fundamental Hipnosis and Hipno Sunat',
        subtitle: 'Sunathrone Indonesia',
        image:
            certi3Url,
    },
    {
        title: 'Certidfied Hipno Sunat (C.HSn)',
        subtitle: 'The Indonesian Mind Of Hypnotherapy (IMH)',
        image:
            certi4Url,
    },
    {
        title: 'Sunathrone Circumicision Methode Training',
        subtitle: 'Sunathrone Indonesia',
        image:
            certi5Url,
    },
    {
        title: 'Certified Superring Indonesia (C.SI)',
        subtitle: 'LKP Sunat Modern Indonesia Herbal Academy Indonesia',
        image:
            certi6Url,
    },
    
]

export const gallery = [
    { label: 'Peralatan Steril', alt: 'Peralatan medis steril dalam rumah pasien' },
    { label: 'Set Homecare', alt: 'Kit homecare terorganisir' },
    { label: 'Tim Perawatan', alt: 'Perawat profesional dengan perlindungan lengkap' },
]

export const testimonials = [
    {
        quote:
            'Pelayanan homecare sangat nyaman. Proses sunat anak saya cepat dan alat terlihat sangat steril.',
        // name: 'Ibu Sarah',
        detail: 'Sunat Anak',
        photo: testi1Url,
    },
    {
        quote:
            'Layanan sunat di rumah sangat praktis dan nyaman. Penanganannya cepat, ramah anak, dan seluruh peralatan medisnya terjamin steril.',
        // name: 'Bpk. Ahmad',
        detail: 'Sunat Anak',
        photo: testi2Url,
    },
    {
        quote:
            'Sangat puas dengan pelayanan homecare-nya. Anak saya tidak rewel karena prosesnya cepat, dan alat-alat yang digunakan terlihat bersih serta higienis',
        // name: 'Keluarga Tono',
        detail: 'Sunat Anak',
        photo: testi3Url,
    },
]

export const faqs = [
    {
        question: 'Apakah prosedur sunat terasa sakit?',
        answer:
            'Kami menggunakan pembiusan lokal modern dan metode tanpa jarum di sebagian besar kasus untuk meminimalkan rasa sakit. Prosesnya dirancang agar pasien merasa nyaman dan aman.',
    },
    {
        question: 'Berapa lama waktu pemulihan setelah perawatan luka?',
        answer:
            'Pemulihan tergantung kondisi masing-masing pasien, namun dengan perawatan yang tepat, pemulihan bisa lebih cepat dengan meminimalkan iritasi.',
    },
    {
        question: 'Apakah homecare tersedia di luar Mukomuko?',
        answer:
            'Layanan homecare kami saat ini melayani area Mukomuko dan diluar wilayah tersebut perlu dilakukan Janji Temu terlebih dahulu.',
    },
    {
        question: 'Bagaimana transparansi harga dan konsultasi?',
        answer:
            'Estimasi harga diberikan setelah konsultasi awal. Kami mengutamakan penjelasan lengkap sebelum tindakan dan tanpa biaya tersembunyi.',
    },
]

export const contact = {
    address: 'Toko Obat Akhtar Farma dan Sunat Modern, Marga Mulya Sakti, Mukomuko, Bengkulu',
    hours: 'Setiap Hari: 07:00 - 22:00 WIB',
    coverage: ['Mukomuko dan sekitarnya'],
    disclaimer:
        'Informasi medis bersifat edukatif, penanganan akhir disesuaikan hasil pemeriksaan langsung.',
}
