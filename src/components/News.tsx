import { Calendar, ArrowRight, Tag } from 'lucide-react';
import Reveal from './Reveal';
import { NEWS } from '@/data';

const CATEGORY_STYLES: Record<string, string> = {
  Prestasi: 'bg-success-100 text-success-700',
  Pengumuman: 'bg-primary-100 text-primary-700',
  Kegiatan: 'bg-accent-100 text-accent-700',
};

export default function News() {
  return (
    <section id="berita" className="bg-ink-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary-700 shadow-sm">
                Berita & Kegiatan
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-display text-3xl font-bold leading-tight text-ink-900 text-balance sm:text-4xl lg:text-5xl">
                Kabar Terbaru dari Madrasah
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160}>
            <a
              href="#berita"
              className="group inline-flex items-center gap-2 rounded-xl border border-ink-200 bg-white px-5 py-3 text-sm font-semibold text-ink-700 transition-all hover:border-primary-300 hover:text-primary-700"
            >
              Semua Berita
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {NEWS.map((item, i) => (
            <Reveal key={item.title} delay={i * 120}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-lg shadow-ink-200/40 transition-all hover:shadow-2xl hover:shadow-primary-200/40">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span
                    className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${CATEGORY_STYLES[item.category] ?? 'bg-ink-100 text-ink-600'}`}
                  >
                    <Tag className="h-3 w-3" />
                    {item.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-ink-400">
                    <Calendar className="h-3.5 w-3.5" />
                    {item.date}
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ink-900 group-hover:text-primary-700">
                    {item.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-500">{item.excerpt}</p>
                  <a
                    href="#berita"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700"
                  >
                    Baca Selengkapnya
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
