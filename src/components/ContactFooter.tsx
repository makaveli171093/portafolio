import {
  Facebook,
  Github,
  Instagram,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/contactLinks';
import { CtaShaderBackdrop } from './ShaderBackdrop';

interface ContactFooterProps {
  onOpenAdmin: () => void;
}

export function ContactFooter({ onOpenAdmin }: ContactFooterProps) {
  const { data, theme } = useSiteData();
  const { company } = data;
  const logoSrc = theme === 'dark' ? company.logoDarkUrl : company.logoLightUrl;

  const waGeneral = buildWhatsAppUrl(
    company,
    `Hola ${company.name}, quiero conversar sobre un proyecto web.`
  );

  return (
    <footer
      id="contacto"
      className="border-t border-slate-200/80 bg-[#f6f8fc] dark:border-slate-800/80 dark:bg-[#060a14]"
    >
      {/* Closing CTA with Paper Shaders MeshGradient */}
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-slate-800/70 bg-[#071226] p-8 text-white shadow-2xl sm:p-12">
          <CtaShaderBackdrop
            primaryColor={company.primaryColor}
            accentColor={company.accentColor}
          />
          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-5xl">
                Hablemos de tu próximo proyecto.
              </h2>
              <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-slate-300">
                Solicita una demostración en vivo o cuéntanos qué proceso deseas digitalizar.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <a
                href={waGeneral}
                target="_blank"
                rel="noopener noreferrer"
                className="brand-btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-bold text-white"
              >
                <MessageCircle className="h-5 w-5" />
                <span>WhatsApp {company.whatsappDisplay}</span>
              </a>
              <a
                href={buildMailtoUrl(company, `Consulta - ${company.name}`, 'Hola HelpTech_LP,\n\n')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <Mail className="h-4 w-4" />
                <span>{company.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer info */}
      <div className="border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-6 md:grid-cols-12 lg:px-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img src={logoSrc} alt={company.name} className="h-10 w-auto object-contain" />
              <div>
                <p className="font-display text-sm font-extrabold text-slate-950 dark:text-white">
                  {company.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{company.slogan}</p>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-xs text-slate-600 md:col-span-4 dark:text-slate-300">
            <p className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-blue-500" />
              <span>{company.whatsappDisplay}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 text-blue-500" />
              <span>{company.email}</span>
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-blue-500" />
              <span>{company.location}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-start gap-2 md:col-span-3 md:justify-end">
            {company.facebookUrl && (
              <a
                href={company.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-400 dark:border-slate-800 dark:text-slate-300 dark:hover:border-slate-600"
              >
                <Facebook className="h-3.5 w-3.5" />
                <span>Facebook</span>
              </a>
            )}
            {company.instagramUrl && (
              <a
                href={company.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-400 dark:border-slate-800 dark:text-slate-300 dark:hover:border-slate-600"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>Instagram</span>
              </a>
            )}
            {company.githubUrl && (
              <a
                href={company.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-400 dark:border-slate-800 dark:text-slate-300 dark:hover:border-slate-600"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>

        <div className="border-t border-slate-200/70 dark:border-slate-800/70">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 text-xs text-slate-500 sm:px-6 lg:px-8 dark:text-slate-400">
            <p>
              © {new Date().getFullYear()} {company.name} — {company.slogan}
            </p>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-slate-500 transition hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-sky-400"
            >
              <Lock className="h-3 w-3" />
              <span>Admin</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
