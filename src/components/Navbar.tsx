import { useState } from 'react';
import { Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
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
    { href: '#arma-tu-idea', label: 'Arma tu idea' },
    { href: '#servicios', label: 'Servicios' },
    { href: '#proceso', label: 'Cómo trabajamos' },
    { href: '#contacto', label: 'Contacto' },
  ];

  const logoSrc = theme === 'dark' ? company.logoDarkUrl : company.logoLightUrl;
  const waHref = buildWhatsAppUrl(
    company,
    `Hola ${company.name}, vi su página web y me gustaría cotizar una solución web para mi negocio.`
  );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl transition-colors dark:border-slate-800/80 dark:bg-[#070b14]/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#inicio" className="group flex items-center gap-3">
          <img
            src={logoSrc}
            alt={company.name}
            className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="hidden sm:block">
            <p className="font-display text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
              {company.name}
            </p>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {company.slogan}
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-sky-400"
            aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="brand-btn-primary hidden items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-white transition sm:inline-flex"
          >
            <Sparkles className="h-4 w-4" />
            <span>Cotizar proyecto</span>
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
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-[#0b1222]">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="brand-btn-primary flex-1 rounded-lg px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Cotizar por WhatsApp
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
