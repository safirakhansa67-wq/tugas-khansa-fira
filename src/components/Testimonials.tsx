import { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import Reveal from './Reveal';
import { TESTIMONIALS } from '@/data';

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const count = TESTIMONIALS.length;

  const go = (dir: number) => setActive((prev) => (prev + dir + count) % count);

  return (
    <section className="relative overflow-hidden bg-ink-900 py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-ink-950 via-ink-900 to-primary-950" />
      <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-primary-600/15 blur-3xl" />
      <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-accent-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="mb-12 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white/80 backdrop-blur-md">
              Apa Kata Mereka
            </span>
            <h2 className="mt-6 font-display text-3xl font-bold leading-tight text-white text-balance sm:text-4xl lg:text-5xl">
              Kisah dari Keluarga Madrasah
            </h2>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative">
            <Quote className="absolute -top-6 left-0 h-16 w-16 text-primary-500/30" />

            <div className="relative overflow-hidden">
              {TESTIMONIALS.map((t, i) => (
                <div
                  key={t.name}
                  className={`transition-all duration-500 ${
                    i === active ? 'block opacity-100' : 'hidden opacity-0'
                  }`}
                >
                  <blockquote className="text-center font-display text-xl leading-relaxed text-white/90 sm:text-2xl lg:text-3xl">
                    "{t.quote}"
                  </blockquote>
                  <div className="mt-8 flex flex-col items-center gap-3">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-primary-600 font-display text-lg font-bold text-white">
                      {t.initials}
                    </div>
                    <div>
                      <div className="font-display text-base font-bold text-white">{t.name}</div>
                      <div className="text-sm text-white/60">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                onClick={() => go(-1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur-md transition-all hover:bg-white/15"
                aria-label="Previous"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === active ? 'w-8 bg-accent-400' : 'w-2 bg-white/30'
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={() => go(1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur-md transition-all hover:bg-white/15"
                aria-label="Next"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
