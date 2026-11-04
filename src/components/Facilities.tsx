import { FlaskConical, Library, Trophy, Landmark } from 'lucide-react';
import Reveal from './Reveal';
import { FACILITIES } from '@/data';

const ICONS: Record<string, typeof Trophy> = {
  FlaskConical,
  Library,
  Trophy,
  Landmark,
};

export default function Facilities() {
  return (
    <section id="fasilitas" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary-700">
              Fasilitas
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 font-display text-3xl font-bold leading-tight text-ink-900 text-balance sm:text-4xl lg:text-5xl">
              Sarana yang Mendukung Ilmu & Ibadah
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 text-lg text-ink-500">
              Fasilitas lengkap untuk pembelajaran akademik, pembinaan rohani, dan pengembangan minat santri.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {FACILITIES.map((facility, i) => {
            const Icon = ICONS[facility.icon] ?? Trophy;
            return (
              <Reveal key={facility.title} delay={i * 100}>
                <article className="group relative overflow-hidden rounded-3xl shadow-lg shadow-ink-200/40 transition-all hover:shadow-2xl hover:shadow-ink-300/40">
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={facility.image}
                      alt={facility.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-900/30 to-transparent" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-7">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-md transition-all group-hover:bg-primary-600">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-white">{facility.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-white/75">{facility.description}</p>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
