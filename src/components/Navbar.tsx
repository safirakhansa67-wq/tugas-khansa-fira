import { useEffect, useState } from 'react';
import { Menu, X, Moon } from 'lucide-react';
import { NAV_LINKS } from '@/data';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-lg shadow-sm' : 'bg-transparent'
      }`}
    >
      <nav className="container-px mx-auto flex max-w-7xl items-center justify-between py-4">
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            handleNav('#beranda');
          }}
          className="flex items-center gap-2.5"
        >
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${scrolled ? 'bg-primary-600' : 'bg-white/15 backdrop-blur-md'} text-white shadow-lg`}>
            <Moon className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className={`block font-display text-base font-bold ${scrolled ? 'text-ink-900' : 'text-white'}`}>
              MA Muhammadiyah 1
            </span>
            <span className={`block text-[10px] font-medium uppercase tracking-widest ${scrolled ? 'text-ink-400' : 'text-white/70'}`}>
              Karangasem Paciran Lamongan
            </span>
          </div>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.href);
                }}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  scrolled
                    ? 'text-ink-600 hover:bg-primary-50 hover:text-primary-700'
                    : 'text-white/90 hover:bg-white/10 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <button
            onClick={() => handleNav('#kontak')}
            className="rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700 hover:shadow-primary-700/30"
          >
            Daftar Sekarang
          </button>
        </div>

        <button
          className={`lg:hidden ${scrolled ? 'text-ink-700' : 'text-white'}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden">
          <div className="mx-4 mb-4 rounded-2xl bg-white p-4 shadow-xl">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(link.href);
                    }}
                    className="block rounded-lg px-4 py-3 text-sm font-medium text-ink-600 transition-colors hover:bg-primary-50 hover:text-primary-700"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <button
                  onClick={() => handleNav('#kontak')}
                  className="w-full rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white"
                >
                  Daftar Sekarang
                </button>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
