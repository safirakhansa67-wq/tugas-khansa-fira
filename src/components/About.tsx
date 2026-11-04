import { Moon, BookOpen, HeartHandshake, Award, Target, Eye } from 'lucide-react';
import Reveal from './Reveal';
import { VALUES } from '@/data';

const ICONS: Record<string, typeof Award> = {
  Moon,
  BookOpen,
  HeartHandshake,
  Award,
};

export default function About() {
  return (
    <section id="tentang" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="absolute -left-4 -top-4 h-24 w-24 rounded-2xl bg-primary-100" />
              <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-2xl bg-accent-100" />
              <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-ink-900/10">
                <img
                  src="https://images.pexels.com/photos/35865693/pexels-photo-35865693.jpeg?auto=compress&cs=tinysrgb&h=750&w=1000"
                  alt="Siswa MA Muhammadiyah"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-4 rounded-2xl bg-white px-6 py-4 shadow-xl shadow-ink-900/10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success-100 text-success-600">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-display text-xl font-bold text-ink-900">Terakreditasi B</div>
                  <div className="text-xs text-ink-500">BAN-S/M 2024</div>
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary-700">
                Tentang Madrasah
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-display text-3xl font-bold leading-tight text-ink-900 text-balance sm:text-4xl lg:text-5xl">
                Madrasah yang Menggabungkan Ilmu & Iman
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 text-lg leading-relaxed text-ink-500">
                Sejak 2001, MA Muhammadiyah 1 Karangasem Paciran Lamongan telah berkomitmen
                mencetak generasi muslim yang cerdas, berakhlak, dan berdaya saing. Kami memadukan
                kurikulum nasional dengan pendidikan keislaman yang kuat, termasuk program tahfidz
                Al-Quran dan pembinaan akhlak harian.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <Reveal delay={200}>
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-600">
                    <Target className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-ink-900">Visi</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-500">
                      Mewujudkan madrasah unggul yang melahirkan generasi Qur'ani, berakhlak mulia,
                      dan berdaya saing global.
                    </p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={280}>
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-100 text-accent-600">
                    <Eye className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-ink-900">Misi</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-500">
                      Menyelenggarakan pendidikan islam yang holistik dengan kurikulum inovatif,
                      tahfidz Al-Quran, dan pendidik berdedikasi.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        <div className="mt-24">
          <Reveal>
            <div className="mb-12 text-center">
              <h3 className="font-display text-2xl font-bold text-ink-900 sm:text-3xl">Nilai yang Kami Junjung</h3>
              <p className="mt-3 text-ink-500">Empat pilar yang menjadi fondasi setiap aktivitas di MA Muhammadiyah 1</p>
            </div>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value, i) => {
              const Icon = ICONS[value.icon] ?? Award;
              return (
                <Reveal key={value.title} delay={i * 80}>
                  <div className="group h-full rounded-2xl border border-ink-100 bg-white p-6 transition-all hover:border-primary-200 hover:shadow-xl hover:shadow-primary-100/50">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-all group-hover:bg-primary-600 group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h4 className="mt-5 font-display text-lg font-bold text-ink-900">{value.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink-500">{value.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
