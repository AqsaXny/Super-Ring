/**
 * Google Apps Script untuk Rekap Otomatis Jadwal Sunat & Perawatan Luka
 * Super Ring Baskoro
 *
 * Cara pasang:
 * 1. Buka Google Sheets -> Ekstensi -> Apps Script
 * 2. Hapus kode default, tempel seluruh kode ini, lalu Simpan
 * 3. Klik Deploy -> New deployment -> Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Salin Web App URL dan masukkan ke menu "Rekap Jadwal (Admin)" di website
 *    atau ke file .env sebagai VITE_SPREADSHEET_WEBHOOK_URL
 */

const SHEET_NAME = 'Rekap Jadwal'

const HEADERS = [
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

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet()
  let sheet = ss.getSheetByName(SHEET_NAME)
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME)
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS)
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length)
    headerRange.setFontWeight('bold')
    headerRange.setBackground('#00685f')
    headerRange.setFontColor('#ffffff')
    sheet.setFrozenRows(1)
  }
  return sheet
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}'
    const data = JSON.parse(raw)
    const sheet = getOrCreateSheet()

    const waktuInput = data.timestamp
      ? Utilities.formatDate(new Date(data.timestamp), 'Asia/Jakarta', 'dd/MM/yyyy HH:mm:ss')
      : Utilities.formatDate(new Date(), 'Asia/Jakarta', 'dd/MM/yyyy HH:mm:ss')

    sheet.appendRow([
      waktuInput,
      data.jenisLayanan || '-',
      data.nama || '-',
      data.tanggalPelaksanaan || '-',
      data.waktuPelaksanaan || '-',
      data.alamat || '-',
      data.umur || '-',
      data.beratBadan || '-',
      data.ukuranCelana || '-',
      data.obat || '-',
      data.metodeSunat || '-',
      data.jenisBonus || '-',
      data.estimasiHarga || '-',
      data.status || 'Terjadwal via Web',
    ])

    sheet.autoResizeColumns(1, HEADERS.length)

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, message: 'Data berhasil direkap ke Spreadsheet' })
    ).setMimeType(ContentService.MimeType.JSON)
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON)
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, service: 'Super Ring Baskoro Spreadsheet Webhook' })
  ).setMimeType(ContentService.MimeType.JSON)
}
