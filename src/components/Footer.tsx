import { Moon, Facebook, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { NAV_LINKS } from '@/data';

export default function Footer() {
  const handleNav = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-ink-950 text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white">
                <Moon className="h-5 w-5" />
              </div>
              <div className="leading-tight">
                <span className="block font-display text-base font-bold">MA Muhammadiyah 1</span>
                <span className="block text-[10px] font-medium uppercase tracking-widest text-white/50">
                  Karangasem Paciran Lamongan
                </span>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-white/60">
              Mencetak generasi Qur'ani yang cerdas, berakhlak mulia, dan berdaya saing sejak 2001.
            </p>
            <div className="mt-6 flex gap-3">
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#beranda"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-white/70 transition-all hover:bg-primary-600 hover:text-white"
                  aria-label="Social media link"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white/90">Navigasi</h4>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(link.href);
                    }}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white/90">Program</h4>
            <ul className="mt-5 space-y-3">
              {['Kelas X MIPA', 'Kelas XI MIPA & IPS', 'Kelas XII Final', 'Tahfidz Al-Quran', 'Ekstrakurikuler'].map((item) => (
                <li key={item}>
                  <a
                    href="#program"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav('#program');
                    }}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white/90">Kontak</h4>
            <ul className="mt-5 space-y-4">
              <li className="flex items-start gap-3 text-sm text-white/60">
                <MapPin className="h-4 w-4 shrink-0 text-primary-400" />
                Karangasem, Paciran, Lamongan, Jawa Timur
              </li>
              <li className="flex items-center gap-3 text-sm text-white/60">
                <Phone className="h-4 w-4 shrink-0 text-primary-400" />
                (0322) 555-0123
              </li>
              <li className="flex items-center gap-3 text-sm text-white/60">
                <Mail className="h-4 w-4 shrink-0 text-primary-400" />
                mamuh1.karangasem@gmail.com
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} MA Muhammadiyah 1 Karangasem Paciran Lamongan. Hak cipta dilindungi.
          </p>
          <div className="flex gap-6">
            <a href="#beranda" className="text-xs text-white/40 transition-colors hover:text-white/70">
              Kebijakan Privasi
            </a>
            <a href="#beranda" className="text-xs text-white/40 transition-colors hover:text-white/70">
              Syarat & Ketentuan
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
