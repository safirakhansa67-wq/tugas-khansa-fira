import { ArrowRight, Calendar } from 'lucide-react';
import Reveal from './Reveal';

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-primary-600 py-20">
      <div className="absolute inset-0 bg-gradient-to-r from-primary-700 via-primary-600 to-primary-500" />
      <div className="absolute -right-10 top-0 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -left-10 bottom-0 h-64 w-64 rounded-full bg-accent-400/20 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-left">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold leading-tight text-white text-balance sm:text-4xl">
                Siap Bergabung dengan Keluarga Madrasah?
              </h2>
              <p className="mt-4 text-lg text-white/80">
                Penerimaan peserta didik baru tahun ajaran 2027/2028 telah dibuka. Daftarkan putra-putri
                Anda sekarang sebelum kuota terpenuhi.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a
                href="#kontak"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#kontak')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-bold text-primary-700 shadow-xl transition-all hover:bg-ink-50"
              >
                Daftar Sekarang
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#kontak"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#kontak')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white/20"
              >
                <Calendar className="h-4 w-4" />
                Jadwal Kunjungan
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
