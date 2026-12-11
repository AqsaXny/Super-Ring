import { whatsappBase } from '../data/clinicData.js'

const STORAGE_KEY = 'srb_schedule_records_v1'
const WEBHOOK_STORAGE_KEY = 'srb_spreadsheet_webhook_url'

export const DEFAULT_WEBHOOK_URL =
  import.meta.env?.VITE_SPREADSHEET_WEBHOOK_URL?.trim() || ''

const HARI_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
const BULAN_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
]

export function getWebhookUrl() {
  try {
    const saved = localStorage.getItem(WEBHOOK_STORAGE_KEY)
    if (saved && saved.trim()) return saved.trim()
  } catch {
    // ignore storage errors
  }
  return DEFAULT_WEBHOOK_URL
}

export function setWebhookUrl(url) {
  try {
    const cleaned = (url || '').trim()
    if (cleaned) {
      localStorage.setItem(WEBHOOK_STORAGE_KEY, cleaned)
    } else {
      localStorage.removeItem(WEBHOOK_STORAGE_KEY)
    }
  } catch {
    // ignore storage errors
  }
}

export function formatHariTanggal(dateStr) {
  if (!dateStr) return ''
  const parts = dateStr.split('-')
  if (parts.length !== 3) return dateStr
  const year = Number(parts[0])
  const month = Number(parts[1]) - 1
  const day = Number(parts[2])
  const dateObj = new Date(year, month, day)
  if (Number.isNaN(dateObj.getTime())) return dateStr
  const hari = HARI_ID[dateObj.getDay()]
  const bulan = BULAN_ID[dateObj.getMonth()]
  return `${hari}, ${day} ${bulan} ${year}`
}

export function formatCurrentDateTimeWIB() {
  const now = new Date()
  const hari = HARI_ID[now.getDay()]
  const tanggal = now.getDate()
  const bulan = BULAN_ID[now.getMonth()]
  const tahun = now.getFullYear()
  const jam = String(now.getHours()).padStart(2, '0')
  const menit = String(now.getMinutes()).padStart(2, '0')
  return {
    tanggal: `${hari}, ${tanggal} ${bulan} ${tahun}`,
    waktu: `${jam}:${menit} WIB`,
    iso: now.toISOString(),
  }
}

export function buildSunatWhatsAppMessage(form) {
  const hariTanggal = formatHariTanggal(form.tanggalSunat)
  const jamDisplay = form.jamSunat ? `${form.jamSunat} WIB` : '-'
  const ukuranFinal =
    form.ukuranCelana === 'Custom'
      ? form.ukuranCelanaCustom?.trim() || 'Custom'
      : form.ukuranCelana

  return [
    'Halo Admin Super Ring Baskoro, saya ingin mendaftar layanan *Sunat Modern* dengan data berikut:',
    '',
    `- Nama : ${form.nama.trim()}`,
    `- Alamat : ${form.alamat.trim()}`,
    `- Umur : ${form.umur.trim()}`,
    `- Hari/tanggal sunat dan jam sunat : ${hariTanggal} pukul ${jamDisplay}`,
    `- Berat Badan : ${form.beratBadan.trim()} kg`,
    `- Ukuran Celana dalam sunat : ${ukuranFinal}`,
    `- Obat pil/sirup : ${form.obat}`,
    `- Metode sunat : ${form.metodeSunat}`,
    `- Paket & Bonus : ${form.bonusLabel || 'Include Celana Dalam Sunat'}`,
    `- Estimasi Harga : ${form.estimasiHarga || '-'}`,
    '',
    'Mohon konfirmasi jadwal pelaksanaannya. Terima kasih.',
  ].join('\n')
}

export function buildSunatWhatsAppUrl(form) {
  const message = buildSunatWhatsAppMessage(form)
  return `${whatsappBase}?text=${encodeURIComponent(message)}`
}

export function buildPerawatanLukaWhatsAppUrl() {
  const message =
    'Halo Admin Super Ring Baskoro, saya ingin konsultasi langsung terkait layanan Perawatan Luka Modern.'
  return `${whatsappBase}?text=${encodeURIComponent(message)}`
}

export function getSavedSchedules() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveSchedules(records) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records))
  } catch {
    // ignore storage errors
  }
}

export function clearSavedSchedules() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore storage errors
  }
}

export function deleteSavedSchedule(id) {
  const next = getSavedSchedules().filter((item) => item.id !== id)
  saveSchedules(next)
  return next
}

export async function recordScheduleToSpreadsheet(entry) {
  const nowInfo = formatCurrentDateTimeWIB()
  const webhookUrl = getWebhookUrl()

  const record = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: nowInfo.iso,
    jenisLayanan: entry.jenisLayanan || 'Sunat Modern',
    nama: entry.nama || '-',
    tanggalPelaksanaan: entry.tanggalPelaksanaan || nowInfo.tanggal,
    waktuPelaksanaan: entry.waktuPelaksanaan || nowInfo.waktu,
    alamat: entry.alamat || '-',
    umur: entry.umur || '-',
    beratBadan: entry.beratBadan || '-',
    ukuranCelana: entry.ukuranCelana || '-',
    obat: entry.obat || '-',
    metodeSunat: entry.metodeSunat || '-',
    jenisBonus: entry.jenisBonus || '-',
    estimasiHarga: entry.estimasiHarga || '-',
    status: entry.status || 'Terjadwal via Web',
    syncedToGoogleSheets: Boolean(webhookUrl),
  }

  const existing = getSavedSchedules()
  saveSchedules([record, ...existing])

  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        keepalive: true,
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(record),
      })
    } catch {
      // Keep local record even if offline
      const updated = getSavedSchedules().map((item) =>
        item.id === record.id ? { ...item, syncedToGoogleSheets: false } : item
      )
      saveSchedules(updated)
    }
  }

  return record
}

export function exportSchedulesToCsv(records = getSavedSchedules()) {
  const headers = [
    'No',
    'Waktu Input',
    'Jenis Layanan',
    'Nama Pasien',
    'Tanggal Pelaksanaan',
    'Waktu Pelaksanaan',
    'Alamat',
    'Umur',
    'Berat Badan (kg)',
    'Ukuran Celana Dalam',
    'Obat (Pil/Sirup)',
    'Metode Sunat',
    'Paket / Bonus',
    'Estimasi Harga',
    'Status',
  ]

  const escapeCsv = (value) => {
    const str = String(value ?? '').replace(/"/g, '""')
    return `"${str}"`
  }

  const rows = records.map((item, idx) => [
    idx + 1,
    new Date(item.timestamp).toLocaleString('id-ID'),
    item.jenisLayanan,
    item.nama,
    item.tanggalPelaksanaan,
    item.waktuPelaksanaan,
    item.alamat,
    item.umur,
    item.beratBadan,
    item.ukuranCelana,
    item.obat,
    item.metodeSunat,
    item.jenisBonus || '-',
    item.estimasiHarga || '-',
    item.status,
  ])

  const csvContent =
    '\uFEFF' +
    [headers, ...rows].map((row) => row.map(escapeCsv).join(',')).join('\r\n')

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  const today = new Date().toISOString().slice(0, 10)
  link.href = url
  link.setAttribute('download', `rekap-jadwal-super-ring-baskoro-${today}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
