import { ArrowRight, PlayCircle, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section id="beranda" className="relative min-h-screen overflow-hidden bg-ink-900">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/35266859/pexels-photo-35266859.jpeg?auto=compress&cs=tinysrgb&h=1080&w=1920"
          alt="Madrasah Aliyah Muhammadiyah"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-ink-950/90 via-ink-900/75 to-primary-950/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-ink-950/20" />
      </div>

      <div className="absolute right-0 top-1/4 -mr-32 h-96 w-96 rounded-full bg-primary-500/20 blur-3xl" />
      <div className="absolute left-0 bottom-1/4 -ml-32 h-96 w-96 rounded-full bg-accent-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 pt-24 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur-md animate-fade-up">
            <span className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-accent-400 text-accent-400" />
              ))}
            </span>
            <span className="text-xs font-medium text-white/80">Terakreditasi B • Sejak 2001</span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.1] text-white text-balance sm:text-5xl lg:text-7xl animate-fade-up" style={{ animationDelay: '100ms' }}>
            Mendidik Generasi
            <span className="block bg-gradient-to-r from-accent-300 via-accent-400 to-accent-500 bg-clip-text text-transparent">
              Qur'ani & Cerdas
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 animate-fade-up" style={{ animationDelay: '200ms' }}>
            MA Muhammadiyah 1 Karangasem Paciran Lamongan — madrasah aliyah yang memadukan
            keunggulan akademik dengan pembinaan keislaman, tahfidz Al-Quran, dan akhlak mulia.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up" style={{ animationDelay: '300ms' }}>
            <a
              href="#kontak"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#kontak')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group inline-flex items-center gap-2 rounded-xl bg-primary-600 px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-primary-600/30 transition-all hover:bg-primary-700 hover:shadow-primary-700/40"
            >
              Daftar Sekarang
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#tentang"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#tentang')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/10"
            >
              <PlayCircle className="h-5 w-5" />
              Pelajari Lebih Lanjut
            </a>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4 animate-fade-up" style={{ animationDelay: '400ms' }}>
            {[
              { v: '450+', l: 'Siswa' },
              { v: '35', l: 'Pendidik' },
              { v: '25+', l: 'Tahun' },
              { v: '95%', l: 'Lulusan PTN' },
            ].map((s) => (
              <div key={s.l} className="border-l-2 border-white/15 pl-4">
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">{s.v}</div>
                <div className="text-xs font-medium uppercase tracking-wider text-white/60">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
