# Panduan Integrasi Otomatis Google Sheets (Spreadsheet)

Website **Super Ring Baskoro** sudah dilengkapi sistem rekap otomatis untuk setiap jadwal **Sunat Modern** maupun konsultasi/jadwal **Perawatan Luka**, mencakup:
- **Jenis Layanan**
- **Nama Pasien**
- **Tanggal Pelaksanaan**
- **Waktu Pelaksanaan**
- Serta detail lengkap form Sunat Modern (Alamat, Umur, Berat Badan, Ukuran Celana Dalam, Obat Pil/Sirup, Metode Sunat).

## Langkah Menghubungkan ke Google Spreadsheet (Gratis)

1. Buka [Google Sheets](https://sheets.google.com) dan buat spreadsheet baru (misalnya: `Rekap Jadwal Super Ring Baskoro`).
2. Klik menu **Ekstensi** > **Apps Script**.
3. Hapus semua kode bawaan, lalu salin seluruh isi file `google-apps-script/Code.gs` ke editor Apps Script.
4. Klik ikon **Save** (Simpan).
5. Klik tombol **Deploy** > **New deployment**.
6. Pada bagian **Select type**, pilih **Web app**:
   - **Description**: `Rekap Jadwal Website`
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
7. Klik **Deploy**, berikan izin akses akun Google jika diminta, lalu salin **Web app URL** (`https://script.google.com/macros/s/.../exec`).
8. Tempel URL tersebut ke salah satu tempat berikut:
   - Langsung di website melalui link **"Rekap Jadwal (Admin)"** pada bagian Footer > tab **Pengaturan Spreadsheet**, ATAU
   - Di file `.env` sebelum build:
     ```env
     VITE_SPREADSHEET_WEBHOOK_URL=https://script.google.com/macros/s/ISI_URL_ANDA/exec
     ```

## Export Excel / CSV Langsung dari Website
Selain sinkronisasi otomatis ke Google Sheets, seluruh jadwal juga tersimpan sebagai cadangan lokal dan dapat diunduh kapan saja dalam format `.csv` (siap dibuka langsung di Microsoft Excel atau diimpor ke Google Sheets) lewat menu **Rekap Jadwal (Admin)** di Footer.
