import { FlaskConical, BookOpen, GraduationCap, Check, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';
import { PROGRAMS } from '@/data';

const ICONS: Record<string, typeof BookOpen> = {
  BookOpen,
  FlaskConical,
  GraduationCap,
};

export default function Programs() {
  return (
    <section id="program" className="relative bg-ink-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary-700 shadow-sm">
              Program Akademik
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 font-display text-3xl font-bold leading-tight text-ink-900 text-balance sm:text-4xl lg:text-5xl">
              Program Pembelajaran untuk Setiap Tingkatan
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 text-lg text-ink-500">
              Kurikulum KMA 183 yang diperkaya dengan pendidikan keislaman, tahfidz, dan pengembangan karakter santri.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {PROGRAMS.map((program, i) => {
            const Icon = ICONS[program.icon] ?? BookOpen;
            return (
              <Reveal key={program.title} delay={i * 120}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-lg shadow-ink-200/40 transition-all hover:shadow-2xl hover:shadow-primary-200/40">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 to-transparent" />
                    <div className="absolute bottom-4 left-4 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-primary-600 backdrop-blur-sm">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                        {program.grade}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-display text-xl font-bold text-ink-900">{program.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-500">{program.description}</p>
                    <ul className="mt-6 space-y-2.5">
                      {program.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3 text-sm text-ink-600">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success-100 text-success-600">
                            <Check className="h-3 w-3" />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#kontak"
                      onClick={(e) => {
                        e.preventDefault();
                        document.querySelector('#kontak')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="group/btn mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700"
                    >
                      Info Pendaftaran
                      <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </a>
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
