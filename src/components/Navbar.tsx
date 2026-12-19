import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { buildWhatsAppUrl } from '../utils/contactLinks';

interface NavbarProps {
  onOpenAdmin: () => void;
}

export function Navbar({ onOpenAdmin }: NavbarProps) {
  const { data, theme, toggleTheme } = useSiteData();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { company } = data;

  const navLinks = [
    { href: '#catalogo', label: 'Catálogo' },
    { href: '#cotizar', label: 'Cotizar' },
    { href: '#servicios', label: 'Servicios' },
    { href: '#contacto', label: 'Contacto' },
  ];

  const logoSrc = theme === 'dark' ? company.logoDarkUrl : company.logoLightUrl;
  const waHref = buildWhatsAppUrl(
    company,
    `Hola ${company.name}, quisiera cotizar una solución web.`
  );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-md transition-colors dark:border-slate-800/70 dark:bg-[#060a14]/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex items-center gap-2.5" aria-label={company.name}>
          <img
            src={logoSrc}
            alt={company.name}
            className="h-9 w-auto object-contain sm:h-10"
          />
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-[15px] font-medium text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-slate-400 hover:text-slate-950 dark:border-slate-800 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:text-white"
            aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="brand-btn-primary hidden rounded-lg px-4 py-2 text-sm font-semibold text-white sm:inline-flex"
          >
            Contactar
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden dark:border-slate-800 dark:text-slate-200"
            aria-label="Abrir menú"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 md:hidden dark:border-slate-800 dark:bg-[#0b1222]">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 flex items-center gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="brand-btn-primary flex-1 rounded-lg px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAdmin();
                }}
                className="rounded-lg border border-slate-300 px-3 py-2.5 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
              >
                Admin
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
