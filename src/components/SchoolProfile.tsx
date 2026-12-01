import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Bus,
  Check,
  Copy,
  GraduationCap,
  Landmark,
  Mail,
  MapPin,
  Menu,
  School,
  Users,
  Wifi,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react';

const SCHOOL = {
  name: 'TK AISYIYAH BUSTANUL ATHFAL KARANGASEM 1 PACIRAN',
  address: 'KOMPLEK PONDOK KARANGASEM DESA PACIRAN, Kec. Paciran, Kab. Lamongan, Prov. Jawa Timur',
  npsn: '20567410',
  email: 'tkkarangasem01paciran@gmail.com',
  latitude: '-6.897876',
  longitude: '112.3451123',
  source: 'https://sekolah.data.kemendikdasmen.go.id/profil-sekolah/57F00D84-63CF-4837-8628-1707D50AF89E',
};

const stats: { label: string; value: string; detail: string; icon: LucideIcon; tone: string }[] = [
  { label: 'Peserta didik', value: '71', detail: '34 laki-laki · 37 perempuan', icon: Users, tone: 'bg-soft-pink-100 text-soft-pink-700' },
  { label: 'Guru', value: '4', detail: 'Rasio siswa-guru 18:1', icon: GraduationCap, tone: 'bg-soft-lilac-100 text-soft-lilac-700' },
  { label: 'Rombongan belajar', value: '4', detail: 'Semester 2026/2027 gasal', icon: BookOpen, tone: 'bg-soft-blue-100 text-soft-blue-700' },
  { label: 'Ruang kelas', value: '5', detail: '1 perpustakaan', icon: School, tone: 'bg-soft-blue-100 text-soft-blue-700' },
];

const profileDetails = [
  ['Bentuk pendidikan', 'Taman Kanak-kanak (TK)'],
  ['Status sekolah', 'Swasta'],
  ['NPSN', SCHOOL.npsn],
  ['Akreditasi', 'A'],
  ['Yayasan', 'Pimpinan Daerah Muhammadiyah (PDM) Kab. Lamongan'],
  ['Telepon', 'Belum tersedia'],
  ['Website sekolah', 'Belum terisi pada data resmi'],
  ['Email', SCHOOL.email],
];

const utilities: [string, string, LucideIcon][] = [
  ['Kurikulum', 'Kurikulum PAUD Merdeka', BookOpen],
  ['Penyelenggaraan', 'Pagi / 6 hari', Bus],
  ['Semester data', '2026/2027 Gasal', GraduationCap],
  ['Akses internet', 'Shared', Wifi],
  ['Sumber listrik', 'PLN', Zap],
  ['Daya listrik', '5.500 VA', Zap],
  ['Luas tanah', '120 m²', Landmark],
];

const learningMetrics = [
  ['Rasio siswa per rombongan belajar', '18'],
  ['Rasio rombongan belajar per ruang kelas', 'Belum tersedia'],
  ['Rasio siswa per guru', '18'],
  ['Guru berkualifikasi', '100%'],
  ['Guru bersertifikasi', '100%'],
  ['Guru PNS', 'Belum tersedia'],
  ['Ruang kelas layak', 'Belum tersedia'],
];

const nearbySchools = [
  ['LKP Sanggar Bakat Musik-1', '0,13 km'],
  ['MIS Muhammadiyah 13', '0,14 km'],
  ['KB Tarbiyatul Huda', '0,16 km'],
  ['TK Muslimat Tarbiyatul Huda Sendangduwur', '0,17 km'],
  ['TK Aisyiyah Bustanul Athfal Sendangagung', '0,17 km'],
];

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="mb-7">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-umm-red">{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{title}</h2>
      <span className="rainbow-soft-strip mt-3 block h-1 w-16 rounded-full" />
      {description && <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{description}</p>}
    </div>
  );
}

function DetailList({ items }: { items: string[][] }) {
  return (
    <dl className="divide-y divide-slate-100">
      {items.map(([label, value]) => (
        <div key={label} className="grid gap-1 py-3 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-4">
          <dt className="text-sm text-slate-500">{label}</dt>
          <dd className="break-words text-sm font-semibold text-slate-800">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function SchoolProfile() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(SCHOOL.address);
      setCopied(true);
      setCopyFailed(false);
      window.setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Gagal menyalin alamat sekolah.', error);
      setCopied(false);
      setCopyFailed(true);
      window.setTimeout(() => setCopyFailed(false), 3000);
    }
  };

  const navLinks = [
    ['Profil', '#profil'],
    ['Statistik', '#statistik'],
    ['Fasilitas & utilitas', '#fasilitas'],
    ['Alamat', '#alamat'],
  ];

  return (
    <div className="relative isolate min-h-screen text-slate-800">
      <div className="bubble-background" aria-hidden="true">
        <span className="background-bubble background-bubble--pink" />
        <span className="background-bubble background-bubble--purple" />
        <span className="background-bubble background-bubble--blue" />
        <span className="background-bubble background-bubble--lilac" />
        <span className="background-sparkle background-sparkle--pink" />
        <span className="background-sparkle background-sparkle--purple" />
        <span className="background-sparkle background-sparkle--blue" />
        <span className="background-sparkle background-sparkle--lilac" />
      </div>
      <header className="sticky top-0 z-40 border-b-[3px] border-umm-gold bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#beranda" className="flex min-w-0 items-center gap-3" aria-label="Profil sekolah, kembali ke atas">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-umm-red text-umm-gold shadow-sm">
              <School className="h-5 w-5" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block text-sm font-extrabold tracking-wide text-umm-red">PROFIL SEKOLAH</span>
              <span className="hidden text-xs text-slate-500 sm:block">Data satuan pendidikan</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
            {navLinks.map(([label, href]) => (
              <a key={href} href={href} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-umm-red-50 hover:text-umm-red">
                {label}
              </a>
            ))}
          </nav>

          <a href={SCHOOL.source} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-lg bg-umm-red px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-umm-red-dark sm:inline-flex">
            Sumber data resmi <ArrowUpRight className="h-4 w-4" />
          </a>
          <button type="button" className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden" aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-slate-100 bg-white px-4 py-3 lg:hidden" aria-label="Navigasi seluler">
            <div className="mx-auto flex max-w-7xl flex-col">
              {navLinks.map(([label, href]) => (
                <a key={href} href={href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-umm-red-50">
                  {label}
                </a>
              ))}
              <a href={SCHOOL.source} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 px-3 py-3 text-sm font-semibold text-umm-red">
                Buka sumber data resmi <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="beranda" className="relative z-10">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
          <div className="mb-5 flex items-center gap-2 text-xs text-slate-500 sm:text-sm" aria-label="Breadcrumb">
            <a href="#beranda" className="hover:text-umm-red">Beranda</a>
            <span aria-hidden="true">/</span>
            <span>Sekolah</span>
            <span aria-hidden="true">/</span>
            <span className="truncate font-medium text-slate-700">Profil satuan pendidikan</span>
          </div>

          <section id="profil" className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="rainbow-soft-banner relative overflow-hidden px-6 py-8 text-slate-800 sm:px-9 sm:py-10">
              <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border-[36px] border-white/5" />
              <div className="absolute -bottom-36 right-1/4 h-72 w-72 rounded-full bg-white/40 blur-3xl" />
              <div className="rainbow-soft-strip absolute bottom-0 left-0 h-1.5 w-full" />
              <div className="relative max-w-4xl">
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-white/70 bg-white/55 px-3 py-1 text-xs font-semibold tracking-wide text-slate-700">DATA SEKOLAH</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-lilac-100 px-3 py-1 text-xs font-semibold text-soft-lilac-700">
                    <Check className="h-3.5 w-3.5" /> Akreditasi A
                  </span>
                  <span className="rounded-full border border-white/60 bg-white/40 px-3 py-1 text-xs font-medium text-slate-700">Swasta · TK</span>
                </div>
                <h1 className="max-w-3xl text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                  {SCHOOL.name}
                </h1>
                <p className="mt-4 flex max-w-3xl items-start gap-2 text-sm leading-6 text-slate-700 sm:text-base">
                  <MapPin className="mt-1 h-4 w-4 shrink-0" />
                  {SCHOOL.address}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={`mailto:${SCHOOL.email}`} className="inline-flex items-center gap-2 rounded-lg bg-umm-red px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-umm-red-dark">
                    <Mail className="h-4 w-4" /> Hubungi sekolah
                  </a>
                  <a href="#alamat" className="inline-flex items-center gap-2 rounded-lg border border-white/70 bg-white/55 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-white/80">
                    <MapPin className="h-4 w-4" /> Lihat lokasi
                  </a>
                </div>
              </div>
            </div>

            <div className="grid gap-0 divide-y divide-slate-100 lg:grid-cols-[1.4fr_0.8fr] lg:divide-x lg:divide-y-0">
              <div className="p-5 sm:p-8">
                <div className="mb-4 flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-umm-red-50 text-umm-red"><Landmark className="h-4 w-4" /></span>
                  <h2 className="text-lg font-bold text-slate-900">Identitas sekolah</h2>
                </div>
                <DetailList items={profileDetails} />
              </div>
              <aside className="bg-slate-50/70 p-5 sm:p-8">
                <div className="mb-4 flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-700"><Award className="h-4 w-4" /></span>
                  <h2 className="text-lg font-bold text-slate-900">Akreditasi</h2>
                </div>
                <div className="rounded-xl border border-soft-lilac-100 bg-soft-lilac-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-soft-lilac-700">Peringkat saat ini</p>
                  <p className="mt-1 text-3xl font-extrabold text-soft-lilac-700">A</p>
                  <p className="mt-1 text-xs leading-5 text-soft-lilac-700">Data akreditasi sebagaimana tercantum pada profil resmi.</p>
                </div>
                <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
                  <table className="w-full min-w-[640px] text-left text-xs">
                    <thead className="bg-slate-100 text-slate-600">
                      <tr><th className="px-3 py-2.5 font-semibold">Tahun</th><th className="px-3 py-2.5 font-semibold">SK penetapan</th><th className="px-3 py-2.5 font-semibold">Tanggal SK</th><th className="px-3 py-2.5 font-semibold">Tanggal akhir</th><th className="px-3 py-2.5 font-semibold">Nilai akhir</th><th className="px-3 py-2.5 font-semibold">Peringkat</th></tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      <tr><td className="px-3 py-3">2025</td><td className="px-3 py-3">357/BAN-PDM/SK/2025</td><td className="px-3 py-3">04 Sep 2026</td><td className="px-3 py-3">31 Des 2026</td><td className="px-3 py-3">0</td><td className="px-3 py-3 font-semibold">A</td></tr>
                      <tr><td className="px-3 py-3">2018</td><td className="px-3 py-3">158/BAN PAUD DAN PNF/AKR/2018</td><td className="px-3 py-3">—</td><td className="px-3 py-3">—</td><td className="px-3 py-3">695</td><td className="px-3 py-3 font-semibold">A</td></tr>
                    </tbody>
                  </table>
                </div>
              </aside>
            </div>
          </section>

          <section id="statistik" className="scroll-mt-24 pt-12">
            <SectionHeading eyebrow="Ringkasan data" title="Statistik sekolah" description="Jumlah peserta didik, tenaga pendidik, rombongan belajar, dan ruang belajar pada semester data 2026/2027 gasal." />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map(({ label, value, detail, icon: Icon, tone }) => (
                <article key={label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div><p className="text-sm font-medium text-slate-500">{label}</p><p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">{value}</p></div>
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tone}`}><Icon className="h-5 w-5" /></span>
                  </div>
                  <p className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-500">{detail}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="fasilitas" className="scroll-mt-24 pt-12">
            <SectionHeading eyebrow="Pembelajaran & sarana" title="Kurikulum, fasilitas, dan utilitas" description="Rincian sarana prasarana dan layanan yang tercatat dalam data satuan pendidikan." />
            <div className="grid gap-5 lg:grid-cols-2">
              <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <h3 className="mb-2 text-base font-bold text-slate-900">Kurikulum dan utilitas</h3>
                <dl className="divide-y divide-slate-100">
                  {utilities.map(([label, value, Icon]) => {
                    const ItemIcon = Icon;
                    return (
                      <div key={label} className="flex items-center justify-between gap-4 py-3">
                        <dt className="flex items-center gap-3 text-sm text-slate-500">                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-umm-gold-50 text-umm-red"><ItemIcon className="h-4 w-4" /></span>{label}</dt>
                        <dd className="text-right text-sm font-semibold text-slate-800">{value}</dd>
                      </div>
                    );
                  })}
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="flex items-center gap-3 text-sm text-slate-500"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-umm-gold-50 text-umm-red"><BookOpen className="h-4 w-4" /></span>Perpustakaan</dt>
                    <dd className="text-right text-sm font-semibold text-slate-800">1</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="flex items-center gap-3 text-sm text-slate-500"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-umm-gold-50 text-umm-red"><School className="h-4 w-4" /></span>Laboratorium</dt>
                    <dd className="text-right text-sm font-semibold text-slate-800">0</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="flex items-center gap-3 text-sm text-slate-500"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-umm-gold-50 text-umm-red"><Users className="h-4 w-4" /></span>Daya tampung tingkat awal</dt>
                    <dd className="text-right text-sm font-semibold text-slate-500">Belum tersedia</dd>
                  </div>
                </dl>
              </article>

              <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <h3 className="mb-2 text-base font-bold text-slate-900">Proses pembelajaran</h3>
                <dl className="divide-y divide-slate-100">
                  {learningMetrics.map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-4 py-3">
                      <dt className="text-sm text-slate-500">{label}</dt>
                      <dd className="text-right text-sm font-semibold text-slate-800">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-xs leading-5 text-slate-500">Tanda “Belum tersedia” menunjukkan nilai yang tidak dicantumkan pada profil sumber.</p>
              </article>
            </div>
          </section>

          <section id="alamat" className="scroll-mt-24 pt-12">
            <SectionHeading eyebrow="Temukan lokasi" title="Alamat sekolah" description="Sekolah berada di lingkungan Pondok Karangasem, Desa Paciran, Kecamatan Paciran, Kabupaten Lamongan." />
            <div className="grid overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[1.25fr_0.75fr]">
              <div className="min-h-[300px] bg-slate-100">
                <iframe
                  title="Peta lokasi TK Aisyiyah Bustanul Athfal Karangasem 1 Paciran"
                  src={`https://maps.google.com/maps?q=${SCHOOL.latitude},${SCHOOL.longitude}&z=16&output=embed`}
                  className="h-full min-h-[300px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="p-5 sm:p-7">
                <h3 className="text-base font-bold text-slate-900">Informasi lokasi</h3>
                <p className="mt-3 flex items-start gap-2 text-sm leading-6 text-slate-600"><MapPin className="mt-1 h-4 w-4 shrink-0 text-umm-red" />{SCHOOL.address}</p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-slate-50 p-3"><p className="text-xs text-slate-500">Lintang</p><p className="mt-1 text-sm font-semibold text-slate-800">{SCHOOL.latitude}</p></div>
                  <div className="rounded-lg bg-slate-50 p-3"><p className="text-xs text-slate-500">Bujur</p><p className="mt-1 text-sm font-semibold text-slate-800">{SCHOOL.longitude}</p></div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a href={`https://www.google.com/maps?q=${SCHOOL.latitude},${SCHOOL.longitude}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-umm-red px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-umm-red-dark">
                    Buka Google Maps <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <button type="button" onClick={copyAddress} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                    {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                    {copied ? 'Alamat tersalin' : copyFailed ? 'Gagal menyalin' : 'Salin alamat'}
                  </button>
                </div>
                {copyFailed && <p role="status" className="mt-2 text-xs text-red-700">Browser tidak mengizinkan akses papan klip. Salin alamat secara manual.</p>}
                <div className="mt-7 border-t border-slate-100 pt-5">
                  <h3 className="text-sm font-bold text-slate-900">Sekolah sekitar</h3>
                  <ul className="mt-3 space-y-2">
                    {nearbySchools.map(([name, distance]) => (
                      <li key={name} className="flex items-center justify-between gap-3 text-xs">
                        <span className="text-slate-600">{name}</span><span className="shrink-0 font-semibold text-slate-500">{distance}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="mt-12 rounded-xl border border-umm-gold/40 bg-umm-gold-50 p-5 sm:p-6">
            <div className="rainbow-soft-banner flex flex-col gap-4 rounded-lg p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-bold text-slate-900">Pembaruan dan verifikasi data</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">Informasi halaman ini dirangkum dari profil sekolah resmi. Data dapat berubah mengikuti pembaruan dari satuan pendidikan.</p>
              </div>
              <a href={SCHOOL.source} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-umm-red/20 bg-white px-4 py-2.5 text-sm font-semibold text-umm-red hover:bg-umm-red-50 sm:self-auto">
                Lihat profil resmi <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </section>
        </div>
      </main>

      <footer className="relative z-10 border-t border-slate-200 bg-white">
        <div className="rainbow-soft-strip h-1" />
        <div className="rainbow-soft-banner mx-auto flex max-w-7xl flex-col gap-3 px-4 py-7 text-xs text-slate-700 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="font-bold text-slate-800">{SCHOOL.name}</p>
          <p>Data profil: semester 2026/2027 gasal · <a href={SCHOOL.source} target="_blank" rel="noreferrer" className="font-semibold text-umm-red-dark hover:underline">Sumber data resmi</a></p>
        </div>
      </footer>
      <a href="#beranda" className="sr-only focus:not-sr-only focus:fixed focus:bottom-4 focus:right-4 focus:z-50 focus:rounded-lg focus:bg-umm-red focus:px-4 focus:py-3 focus:text-white">Kembali ke atas</a>
    </div>
  );
}
