import {Zap, Github, Mail} from 'lucide-react';

const navLinks = [
  {label: 'Uztura plāns', href: '#nutri-plan'},
  {label: 'Sliktie ieradumi', href: '#bad-habits'},
  {label: 'Produktivitāte', href: '#productivity'},
  {label: 'Par mums', href: '#about'},
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand column */}
          <div>
            <a
              href="#"
              className="flex items-center gap-2 font-heading font-bold text-xl text-white mb-4"
            >
              <Zap
                size={22}
                className="text-brand-400"
              />
              Code &amp; Calories
            </a>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Resurss datorzinātnieka studentiem par veselīga uztura un
              produktivitātes saikni ikdienas studijās.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Navigācija
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-brand-400 text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Author info */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Autore
            </h4>
            <div className="space-y-3">
              <div>
                <p className="text-white font-medium text-sm">
                  Anastasija Anciģina
                </p>
                <p className="text-slate-400 text-xs mt-0.5">
                  Studenta apliecības nr.: aa23137
                </p>
              </div>
              <div className="space-y-1 text-slate-400 text-sm">
                <p>Kurss: DatZB021</p>
                <p>Latvijas Universitāte</p>
                <p>2025./2026. studiju gads</p>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="mailto:aa23137@lu.lv"
                  className="flex items-center gap-1.5 text-slate-400 hover:text-brand-400 text-xs transition-colors"
                >
                  <Mail size={14} />
                  aa20006@lu.lv
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-xs text-center sm:text-left">
              © 2026 Code &amp; Calories — Anastasija Anciģina. Izstrādāts
              studiju projekta ietvaros.
            </p>
            <div className="flex items-center gap-2 text-slate-500 text-xs">
              <span className="px-2 py-0.5 rounded bg-brand-900/40 text-brand-400 border border-brand-800">
                Next.js 14
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                Tailwind CSS
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                Framer Motion
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
