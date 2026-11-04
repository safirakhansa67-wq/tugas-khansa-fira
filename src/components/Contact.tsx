import { useState, type FormEvent } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import Reveal from './Reveal';

const CONTACT_INFO = [
  { icon: MapPin, label: 'Alamat', value: 'Karangasem, Kec. Paciran, Kab. Lamongan, Jawa Timur 62264' },
  { icon: Phone, label: 'Telepon', value: '(0322) 555-0123' },
  { icon: Mail, label: 'Email', value: 'mamuh1.karangasem@gmail.com' },
  { icon: Clock, label: 'Jam Operasional', value: 'Senin–Sabtu, 07.00–15.30 WIB' },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const inputClass =
    'w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-800 placeholder:text-ink-400 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200';

  return (
    <section id="kontak" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary-700">
                Hubungi Kami
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-display text-3xl font-bold leading-tight text-ink-900 text-balance sm:text-4xl lg:text-5xl">
                Mulai Perjalanan Pendidikan Islami Anak Anda
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-5 text-lg text-ink-500">
                Punya pertanyaan atau ingin mendaftarkan putra-putri Anda? Tim kami siap membantu
                dengan informasi yang Anda butuhkan.
              </p>
            </Reveal>

            <div className="mt-10 space-y-5">
              {CONTACT_INFO.map((info, i) => {
                const Icon = info.icon;
                return (
                  <Reveal key={info.label} delay={200 + i * 80}>
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-600">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-ink-400">
                          {info.label}
                        </div>
                        <div className="mt-0.5 text-sm font-medium text-ink-700">{info.value}</div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <Reveal delay={120}>
            <div className="rounded-3xl border border-ink-100 bg-white p-8 shadow-xl shadow-ink-200/30">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success-100 text-success-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-ink-900">Pesan Terkirim!</h3>
                  <p className="mt-2 text-sm text-ink-500">
                    Jazakumullah khairan. Tim MA Muhammadiyah 1 akan menghubungi Anda segera.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="font-display text-xl font-bold text-ink-900">Kirim Pesan</h3>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-ink-700">Nama Lengkap</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Nama Anda"
                      className={inputClass}
                    />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-ink-700">Email</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="email@contoh.com"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-ink-700">Telepon</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="08xx-xxxx-xxxx"
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-ink-700">Pesan</label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tulis pertanyaan atau pesan Anda di sini..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>
                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700 hover:shadow-primary-700/30"
                  >
                    Kirim Pesan
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
