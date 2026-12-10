export const whatsappBase = 'https://wa.me/+6282279795023'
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
            'Berpengalaman',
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
        title: 'Pengembangan Profesi Berkelanjutan (PPO) Aktif',
        subtitle: 'Pelatihan Ilmu Keperawatan Indonesia (PIKI)',
        image:'src/assets/certi1.jpg',
    },
    {
        title: 'Certified Wound Care Clinician Associate Program',
        subtitle: 'InWCCA Certification',
        image:
            'src/assets/certi2.jpg',
    },
    {
        title: 'Fundamental Hipnosis and Hipno Sunat',
        subtitle: 'Sunathrone Indonesia',
        image:
            'src/assets/certi3.jpg',
    },
    {
        title: 'Certidfied Hipno Sunat (C.HSn)',
        subtitle: 'The Indonesian Mind Of Hypnotherapy (IMH)',
        image:
            'src/assets/certi4.jpg',
    },
    {
        title: 'Sunathrone Circumicision Methode Training',
        subtitle: 'Sunathrone Indonesia',
        image:
            'src/assets/certi5.jpg',
    },
    {
        title: 'Certified Superring Indonesia (C.SI)',
        subtitle: 'LKP Sunat Modern Indonesia Herbal Academy Indonesia',
        image:
            'src/assets/certi6.jpg',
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
        photo: 'src/assets/testimoni_sunat4.jpeg',
    },
    {
        quote:
            'Perawatan luka diabetes bapak saya memudahkannya. Tim sangat komunikatif dan profesional.',
        name: 'Bpk. Ahmad',
        detail: 'Sunat Anak',
        photo: 'src/assets/testimoni_sunat2.jpeg',
    },
    {
        quote:
            'Layanan sangat ramah dan cepat. Tessa menjaga semua protokol kebersihan dengan baik.',
        name: 'Keluarga Tono',
        detail: 'Sunat Anak',
        photo: 'src/assets/testimoni_sunat3.jpeg',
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
