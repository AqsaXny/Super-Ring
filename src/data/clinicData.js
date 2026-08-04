export const whatsappBase = 'https://wa.me/6282273900408'
export const whatsappTemplate = (service) => `Halo%20Super%20Ring%20Baskoro%2C%20saya%20ingin%20tanya%20tentang%20layanan%20${encodeURIComponent(service)}.%20Mohon%20info%20jadwal%20dan%20estimasi%20harga.`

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
        'Perawatan medis steril, nyaman, dan aman untuk keluarga Anda dengan layanan homecare dan dokter/perawat tersertifikasi.',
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
            'Moisture Balance',
            'Cegah Amputasi',
            'Higienis',
        ],
    },
]

export const profile = {
    name: 'Perawat Randi Baskoro, S.Kep',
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
        title: 'Metode Ring/Klamp',
        subtitle: 'Paling Popular untuk Anak',
        age: 'Usia 1-12 Tahun',
        benefits: ['Cepat', 'Minim Risiko', 'Proses Pengeringan Stabil'],
    },
    {
        title: 'Metode Laser / Cauter',
        subtitle: 'Pilihan Dewasa & Pasca Operasi',
        age: 'Usia 13+ Tahun',
        benefits: ['Presisi Tinggi', 'Minimal Perdarahan', 'Penyembuhan Lebih Rapi'],
    },
    {
        title: 'Metode Sealer / Glue',
        subtitle: 'Alternatif Non-Suntik',
        age: 'Semua Usia',
        benefits: ['Tanpa Jahitan', 'Cepat Selesai', 'Nyeri Lebih Rendah'],
    },
]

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
        title: 'Surat Tanda Registrasi (STR) Aktif',
        subtitle: 'Konsil Kedokteran Indonesia',
        image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCs9vTVACrCuHJT2nJMdw57dV7ZpPtif5TQiBDCjWVsBh2XeSrLsHqVZCli8M1CDiSVQF6H5dhbUCdCukY_gvkbfLabYiLz0hUAOY4QI5JJbZaCtTLqLyz8G-31x2O2HOLRT-je9rwgivGZ0YznvhW8i6imb9x54cvUapgXdweLAjJZfFGJnGByoJdnflMFnfUKkfM7nr6xU5OTdnifJp1EpHWV-Qx0K23x4RekL26lyTc6LmsWQBQyeQ',
    },
    {
        title: 'Surat Tanda Registrasi (STR) Aktif',
        subtitle: 'Konsil Kedokteran Indonesia',
        image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCs9vTVACrCuHJT2nJMdw57dV7ZpPtif5TQiBDCjWVsBh2XeSrLsHqVZCli8M1CDiSVQF6H5dhbUCdCukY_gvkbfLabYiLz0hUAOY4QI5JJbZaCtTLqLyz8G-31x2O2HOLRT-je9rwgivGZ0YznvhW8i6imb9x54cvUapgXdweLAjJZfFGJnGByoJdnflMFnfUKkfM7nr6xU5OTdnifJp1EpHWV-Qx0K23x4RekL26lyTc6LmsWQBQyeQ',
    },
    {
        title: 'Certified Wound Care Specialist',
        subtitle: 'InWCCA Certification',
        image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuB_gmyQTdM2K82H5Srb_9H4YUsGUx8wT8CIrknuzC9aDJB7bTUZjX7_l7hOWAV8xrY29Tr6qS5brqkii1Sgd9ERpEEl500K-p9FVeHZq2NWFKeew8YcOWpo-uYawtRBcnSFD1Mf-MeLuBWYukZddI3L6AEQG-TSSunZZg-rUuOcPQN4TtH5o82s_QB-DRYDh-zRq6uWyylfMftJAs7d5mwcYDOLyZMOM84-UTDfh-Sb25tGUacG6bOntQ',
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
        name: 'Ibu Sarah',
        detail: 'Sunat Anak',
    },
    {
        quote:
            'Perawatan luka diabetes bapak saya memudahkannya. Tim sangat komunikatif dan profesional.',
        name: 'Bpk. Ahmad',
        detail: 'Wound Care Homecare',
    },
    {
        quote:
            'Layanan sangat ramah dan cepat. Tessa menjaga semua protokol kebersihan dengan baik.',
        name: 'Keluarga Tono',
        detail: 'Sunat & Homecare',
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
            'Pemulihan tergantung kondisi masing-masing pasien, namun perawatan moisture balance membantu mempercepat penyembuhan dengan meminimalkan iritasi.',
    },
    {
        question: 'Apakah homecare tersedia di luar Jakarta Selatan?',
        answer:
            'Layanan homecare kami saat ini melayani Jakarta Selatan, Jakarta Barat, dan Kota Depok dengan jadwal kunjungan yang fleksibel.',
    },
    {
        question: 'Bagaimana transparansi harga dan konsultasi?',
        answer:
            'Estimasi harga diberikan setelah konsultasi awal. Kami mengutamakan penjelasan lengkap sebelum tindakan dan tanpa biaya tersembunyi.',
    },
]

export const contact = {
    address: 'Jl. Kesehatan Raya No. 123, Kebayoran Baru, Jakarta Selatan, 12190',
    hours: 'Senin - Sabtu: 08:00 - 20:00 WIB | Minggu: Dengan Perjanjian',
    coverage: ['Jakarta Selatan', 'Jakarta Barat', 'Kota Depok'],
    disclaimer:
        'Informasi medis bersifat edukatif, penanganan akhir disesuaikan hasil pemeriksaan langsung.',
}
