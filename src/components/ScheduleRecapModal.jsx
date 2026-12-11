import { useEffect, useState } from 'react'
import {
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Lock,
  LogOut,
  Plus,
  Settings,
  Trash2,
  X,
} from 'lucide-react'
import {
  clearSavedSchedules,
  deleteSavedSchedule,
  exportSchedulesToCsv,
  formatHariTanggal,
  getSavedSchedules,
  getWebhookUrl,
  recordScheduleToSpreadsheet,
  setWebhookUrl,
} from '../utils/spreadsheet'

const ADMIN_PASSWORD = import.meta.env?.VITE_ADMIN_PASSWORD || 'BaskoroCare123'
const ADMIN_SESSION_KEY = 'srb_admin_authenticated'

function isSessionAuthenticated() {
  try {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true'
  } catch {
    return false
  }
}

export default function ScheduleRecapModal({ isOpen, onClose }) {
  const [authenticated, setAuthenticated] = useState(() => isSessionAuthenticated())
  const [passwordInput, setPasswordInput] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [authError, setAuthError] = useState('')

  const [records, setRecords] = useState(() => getSavedSchedules())
  const [tab, setTab] = useState('list') // 'list' | 'add' | 'settings'
  const [webhookInput, setWebhookInput] = useState(() => getWebhookUrl())
  const [savedNotice, setSavedNotice] = useState('')

  const [manualForm, setManualForm] = useState({
    jenisLayanan: 'Perawatan Luka',
    nama: '',
    tanggal: '',
    waktu: '',
    status: 'Terjadwal (Admin)',
  })

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleLogin = (e) => {
    e.preventDefault()
    if (passwordInput === ADMIN_PASSWORD) {
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, 'true')
      } catch {
        // ignore storage errors
      }
      setAuthenticated(true)
      setPasswordInput('')
      setAuthError('')
      setRecords(getSavedSchedules())
    } else {
      setAuthError('Password salah. Silakan coba lagi.')
    }
  }

  const handleLogout = () => {
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY)
    } catch {
      // ignore storage errors
    }
    setAuthenticated(false)
    setPasswordInput('')
    setAuthError('')
  }

  const sunatCount = records.filter((r) => r.jenisLayanan === 'Sunat Modern').length
  const lukaCount = records.filter((r) => r.jenisLayanan.includes('Perawatan Luka')).length

  const handleSaveWebhook = (e) => {
    e.preventDefault()
    setWebhookUrl(webhookInput)
    setSavedNotice('URL Webhook Google Sheets berhasil disimpan.')
  }

  const handleAddManual = async (e) => {
    e.preventDefault()
    if (!manualForm.nama.trim() || !manualForm.tanggal || !manualForm.waktu) return
    await recordScheduleToSpreadsheet({
      jenisLayanan: manualForm.jenisLayanan,
      nama: manualForm.nama.trim(),
      tanggalPelaksanaan: formatHariTanggal(manualForm.tanggal),
      waktuPelaksanaan: `${manualForm.waktu} WIB`,
      status: manualForm.status,
    })
    setRecords(getSavedSchedules())
    setManualForm({
      jenisLayanan: 'Perawatan Luka',
      nama: '',
      tanggal: '',
      waktu: '',
      status: 'Terjadwal (Admin)',
    })
    setTab('list')
  }

  const handleDelete = (id) => {
    setRecords(deleteSavedSchedule(id))
  }

  const handleClearAll = () => {
    clearSavedSchedules()
    setRecords([])
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/55 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="recap-modal-title"
    >
      <div
        className={`flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-surface-bright shadow-2xl sm:rounded-[32px] ${
          authenticated ? 'sm:max-w-4xl' : 'sm:max-w-md'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-surface-high bg-surface px-4 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              {authenticated ? <FileSpreadsheet size={20} /> : <Lock size={20} />}
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-secondary">
                {authenticated ? 'Spreadsheet & Jadwal' : 'Proteksi Admin'}
              </p>
              <h3
                id="recap-modal-title"
                className="truncate text-base font-bold text-on-surface sm:text-lg"
              >
                {authenticated
                  ? 'Rekap Jadwal Sunat & Perawatan Luka'
                  : 'Login Admin Diperlukan'}
              </h3>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {authenticated && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-surface-high bg-white px-3 text-xs font-semibold text-on-surface-variant transition hover:border-red-300 hover:text-red-600"
                title="Kunci kembali akses admin"
              >
                <LogOut size={14} />
                <span className="hidden sm:inline">Kunci</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-surface-high bg-white text-on-surface transition hover:bg-surface-low"
              aria-label="Tutup modal rekap"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {!authenticated ? (
          <form onSubmit={handleLogin} className="space-y-4 p-5 sm:p-6">
            <p className="text-sm leading-relaxed text-on-surface-variant">
              Masukkan password admin untuk mengakses daftar rekap jadwal pasien, pengaturan Google Sheets, dan export spreadsheet.
            </p>

            <div>
              <label
                htmlFor="admin-password-input"
                className="mb-1.5 block text-xs font-semibold text-on-surface sm:text-sm"
              >
                Password Admin
              </label>
              <div className="relative">
                <input
                  id="admin-password-input"
                  type={showPassword ? 'text' : 'password'}
                  autoFocus
                  required
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value)
                    if (authError) setAuthError('')
                  }}
                  placeholder="Masukkan password admin"
                  className="min-h-[46px] w-full rounded-xl border border-surface-high bg-white px-3.5 py-2.5 pr-11 text-sm text-on-surface outline-none transition focus:border-primary"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-on-surface-variant transition hover:bg-surface-low hover:text-primary"
                  aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {authError && (
                <p className="mt-1.5 text-xs font-medium text-red-600">{authError}</p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-primary-container"
            >
              <Lock size={16} />
              <span>Masuk ke Panel Admin</span>
            </button>
          </form>
        ) : (
          <>
            {/* Navigation Tabs */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-surface-high bg-white px-4 py-3 sm:px-6">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setTab('list')}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    tab === 'list'
                      ? 'bg-primary text-white'
                      : 'bg-surface text-on-surface-variant hover:text-primary'
                  }`}
                >
                  Daftar Jadwal ({records.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTab('add')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    tab === 'add'
                      ? 'bg-primary text-white'
                      : 'bg-surface text-on-surface-variant hover:text-primary'
                  }`}
                >
                  <Plus size={15} />
                  Catat Jadwal
                </button>
                <button
                  type="button"
                  onClick={() => setTab('settings')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    tab === 'settings'
                      ? 'bg-primary text-white'
                      : 'bg-surface text-on-surface-variant hover:text-primary'
              }`}
            >
              <Settings size={15} />
              Google Sheets
            </button>
          </div>

          <button
            type="button"
            onClick={() => exportSchedulesToCsv(records)}
            disabled={records.length === 0}
            className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-white transition hover:bg-accent-container disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
          >
            <Download size={15} />
            Export Excel (.CSV)
          </button>
        </div>

        {/* Content */}
        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
          {tab === 'list' && (
            <div className="space-y-4">
              {/* Stats */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-surface-high bg-surface p-3.5">
                  <p className="text-[11px] font-medium text-on-surface-variant sm:text-xs">
                    Total Rekap
                  </p>
                  <p className="mt-1 text-xl font-bold text-on-surface sm:text-2xl">
                    {records.length}
                  </p>
                </div>
                <div className="rounded-2xl border border-surface-high bg-primary/5 p-3.5">
                  <p className="text-[11px] font-medium text-primary sm:text-xs">
                    Sunat Modern
                  </p>
                  <p className="mt-1 text-xl font-bold text-primary sm:text-2xl">
                    {sunatCount}
                  </p>
                </div>
                <div className="rounded-2xl border border-surface-high bg-secondary/5 p-3.5">
                  <p className="text-[11px] font-medium text-secondary sm:text-xs">
                    Perawatan Luka
                  </p>
                  <p className="mt-1 text-xl font-bold text-secondary sm:text-2xl">
                    {lukaCount}
                  </p>
                </div>
              </div>

              {records.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-surface-high bg-surface p-8 text-center">
                  <p className="text-sm font-semibold text-on-surface">
                    Belum ada data jadwal yang terekam di browser ini.
                  </p>
                  <p className="mt-1 text-xs text-on-surface-variant">
                    Setiap pasien yang mengirim formulir Sunat Modern atau menekan konsultasi Perawatan Luka akan otomatis tercatat di sini dan dikirim ke Google Sheets (jika webhook terpasang).
                  </p>
                </div>
              ) : (
                <>
                  {/* Desktop Table */}
                  <div className="hidden overflow-x-auto rounded-2xl border border-surface-high md:block">
                    <table className="w-full border-collapse text-left text-xs sm:text-sm">
                      <thead className="bg-surface text-on-surface-variant">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Jenis Layanan</th>
                          <th className="px-4 py-3 font-semibold">Nama</th>
                          <th className="px-4 py-3 font-semibold">Tanggal Pelaksanaan</th>
                          <th className="px-4 py-3 font-semibold">Waktu</th>
                          <th className="px-4 py-3 font-semibold">Detail</th>
                          <th className="px-4 py-3 text-right font-semibold">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-surface-high bg-white">
                        {records.map((item) => (
                          <tr key={item.id} className="hover:bg-surface/60">
                            <td className="px-4 py-3 font-semibold text-primary">
                              {item.jenisLayanan}
                            </td>
                            <td className="px-4 py-3 font-medium text-on-surface">
                              {item.nama}
                            </td>
                            <td className="px-4 py-3 text-on-surface-variant">
                              {item.tanggalPelaksanaan}
                            </td>
                            <td className="px-4 py-3 text-on-surface-variant">
                              {item.waktuPelaksanaan}
                            </td>
                            <td className="px-4 py-3 text-xs text-on-surface-variant">
                              {item.jenisLayanan === 'Sunat Modern'
                                ? `${item.metodeSunat} • ${item.obat} • Celana ${item.ukuranCelana}${
                                    item.jenisBonus && item.jenisBonus !== '-'
                                      ? ` • ${item.jenisBonus}`
                                      : ''
                                  }${
                                    item.estimasiHarga && item.estimasiHarga !== '-'
                                      ? ` (${item.estimasiHarga})`
                                      : ''
                                  }`
                                : item.status}
                            </td>
                            <td className="px-4 py-3 text-right">
                              <button
                                type="button"
                                onClick={() => handleDelete(item.id)}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-on-surface-variant transition hover:bg-red-50 hover:text-red-600"
                                aria-label="Hapus baris"
                              >
                                <Trash2 size={15} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Card List */}
                  <div className="space-y-3 md:hidden">
                    {records.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-2xl border border-surface-high bg-white p-4 shadow-xs"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                              {item.jenisLayanan}
                            </span>
                            <p className="mt-1.5 text-sm font-bold text-on-surface">
                              {item.nama}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDelete(item.id)}
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-on-surface-variant hover:bg-red-50 hover:text-red-600"
                            aria-label="Hapus baris"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                        <div className="mt-2 space-y-1 text-xs text-on-surface-variant">
                          <p>
                            <strong className="text-on-surface">Tanggal:</strong>{' '}
                            {item.tanggalPelaksanaan}
                          </p>
                          <p>
                            <strong className="text-on-surface">Waktu:</strong>{' '}
                            {item.waktuPelaksanaan}
                          </p>
                          {item.jenisLayanan === 'Sunat Modern' && (
                            <p>
                              <strong className="text-on-surface">Detail:</strong>{' '}
                              {item.metodeSunat} • {item.obat} • Celana {item.ukuranCelana} • BB{' '}
                              {item.beratBadan}
                              {item.jenisBonus && item.jenisBonus !== '-'
                                ? ` • ${item.jenisBonus}`
                                : ''}
                              {item.estimasiHarga && item.estimasiHarga !== '-'
                                ? ` (${item.estimasiHarga})`
                                : ''}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleClearAll}
                      className="text-xs font-semibold text-red-600 hover:underline"
                    >
                      Bersihkan Daftar Lokal
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {tab === 'add' && (
            <form onSubmit={handleAddManual} className="space-y-4">
              <p className="text-xs leading-relaxed text-on-surface-variant sm:text-sm">
                Gunakan form ini jika Admin sudah menyepakati jadwal tindakan (misalnya setelah konsultasi WhatsApp Perawatan Luka) agar tercatat lengkap dengan jenis layanan, nama, tanggal, dan waktu pelaksanaan di Spreadsheet.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-on-surface sm:text-sm">
                    Jenis Layanan
                  </label>
                  <select
                    value={manualForm.jenisLayanan}
                    onChange={(e) =>
                      setManualForm((prev) => ({ ...prev, jenisLayanan: e.target.value }))
                    }
                    className="min-h-[44px] w-full rounded-xl border border-surface-high bg-white px-3.5 py-2.5 text-sm text-on-surface outline-none focus:border-primary"
                  >
                    <option value="Perawatan Luka">Perawatan Luka</option>
                    <option value="Sunat Modern">Sunat Modern</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-on-surface sm:text-sm">
                    Nama Pasien
                  </label>
                  <input
                    type="text"
                    required
                    value={manualForm.nama}
                    onChange={(e) =>
                      setManualForm((prev) => ({ ...prev, nama: e.target.value }))
                    }
                    placeholder="Nama pasien"
                    className="min-h-[44px] w-full rounded-xl border border-surface-high bg-white px-3.5 py-2.5 text-sm text-on-surface outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-on-surface sm:text-sm">
                    Tanggal Pelaksanaan
                  </label>
                  <input
                    type="date"
                    required
                    value={manualForm.tanggal}
                    onChange={(e) =>
                      setManualForm((prev) => ({ ...prev, tanggal: e.target.value }))
                    }
                    className="min-h-[44px] w-full rounded-xl border border-surface-high bg-white px-3.5 py-2.5 text-sm text-on-surface outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-on-surface sm:text-sm">
                    Waktu Pelaksanaan (WIB)
                  </label>
                  <input
                    type="time"
                    required
                    value={manualForm.waktu}
                    onChange={(e) =>
                      setManualForm((prev) => ({ ...prev, waktu: e.target.value }))
                    }
                    className="min-h-[44px] w-full rounded-xl border border-surface-high bg-white px-3.5 py-2.5 text-sm text-on-surface outline-none focus:border-primary"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-container sm:w-auto"
              >
                <Plus size={16} />
                Simpan &amp; Kirim ke Spreadsheet
              </button>
            </form>
          )}

          {tab === 'settings' && (
            <form onSubmit={handleSaveWebhook} className="space-y-4">
              <div className="rounded-2xl border border-surface-high bg-surface p-4 text-xs leading-relaxed text-on-surface-variant sm:text-sm">
                <p className="font-semibold text-on-surface">
                  Cara Sinkronisasi Otomatis ke Google Sheets:
                </p>
                <ol className="mt-2 list-decimal space-y-1 pl-5">
                  <li>Buka Google Sheets baru, pilih <strong>Ekstensi &gt; Apps Script</strong>.</li>
                  <li>Tempel kode dari file <code className="rounded bg-white px-1.5 py-0.5 text-primary">google-apps-script/Code.gs</code>.</li>
                  <li>Klik <strong>Deploy &gt; New deployment &gt; Web app</strong> (Who has access: <strong>Anyone</strong>).</li>
                  <li>Tempel Web App URL di kolom bawah ini lalu klik Simpan.</li>
                </ol>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-on-surface sm:text-sm">
                  URL Google Apps Script Web App
                </label>
                <input
                  type="url"
                  value={webhookInput}
                  onChange={(e) => setWebhookInput(e.target.value)}
                  placeholder="https://script.google.com/macros/s/.../exec"
                  className="min-h-[44px] w-full rounded-xl border border-surface-high bg-white px-3.5 py-2.5 text-sm text-on-surface outline-none focus:border-primary"
                />
              </div>

              {savedNotice && (
                <div className="flex items-center gap-2 rounded-xl bg-primary/10 px-3.5 py-2.5 text-xs font-semibold text-primary">
                  <CheckCircle2 size={16} />
                  <span>{savedNotice}</span>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-container"
              >
                Simpan Pengaturan Spreadsheet
              </button>
            </form>
          )}
        </div>
          </>
        )}
      </div>
    </div>
  )
}
