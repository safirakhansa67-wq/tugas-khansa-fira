import Reveal from './Reveal';
import { FACULTY } from '@/data';

const AVATAR_COLORS = [
  'from-primary-400 to-primary-600',
  'from-accent-400 to-accent-600',
  'from-success-400 to-success-600',
  'from-ink-400 to-ink-600',
];

export default function Faculty() {
  return (
    <section id="guru" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary-700">
              Tenaga Pendidik
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 font-display text-3xl font-bold leading-tight text-ink-900 text-balance sm:text-4xl lg:text-5xl">
              Ustadz & Ustadzah Berdedikasi
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 text-lg text-ink-500">
              Tim pendidik tersertifikasi dengan komitmen menghasilkan generasi Qur'ani yang cerdas dan berakhlak.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {FACULTY.map((member, i) => (
            <Reveal key={member.name} delay={i * 100}>
              <article className="group h-full rounded-3xl border border-ink-100 bg-white p-6 text-center transition-all hover:border-primary-200 hover:shadow-xl hover:shadow-primary-100/50">
                <div className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${AVATAR_COLORS[i % AVATAR_COLORS.length]} font-display text-2xl font-bold text-white shadow-lg`}>
                  {member.initials}
                </div>
                <h3 className="mt-5 font-display text-base font-bold text-ink-900">{member.name}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-primary-600">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">{member.bio}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
