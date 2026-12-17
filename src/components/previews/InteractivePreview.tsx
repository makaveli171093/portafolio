import { useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  FileSpreadsheet,
  GraduationCap,
  Heart,
  Layers,
  PawPrint,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Syringe,
  Users,
} from 'lucide-react';
import { gsap, useGSAP } from '../../lib/gsap';
import type { PreviewVariantId } from '../../types/site';

interface InteractivePreviewProps {
  variant: PreviewVariantId;
  compact?: boolean;
  accentColor?: string;
}

function BrowserFrame({
  url,
  badge,
  accentColor = '#2563eb',
  children,
}: {
  url: string;
  badge: string;
  accentColor?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-700/70 bg-[#0b1222] text-slate-100 shadow-inner">
      <div className="flex items-center justify-between border-b border-slate-800 bg-[#101a30] px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className="mx-2 hidden truncate rounded-md border border-slate-700/70 bg-[#090f1d] px-2.5 py-0.5 font-mono-tech text-[10px] text-slate-400 sm:block">
          {url}
        </div>
        <span
          className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wide"
          style={{
            backgroundColor: `${accentColor}22`,
            color: '#e2e8f0',
            border: `1px solid ${accentColor}55`,
          }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: accentColor }}
          />
          {badge}
        </span>
      </div>
      <div className="relative flex-1 overflow-hidden p-3">{children}</div>
    </div>
  );
}

/* 1. FERIA MARKETPLACE */
function FeriaPreview({ compact }: { compact?: boolean }) {
  const [storeIdx, setStoreIdx] = useState(0);
  const [cartCount, setCartCount] = useState(3);
  const stores = [
    {
      name: 'Café Yungas',
      sales: 'Bs. 4.820',
      items: [
        { name: 'Café Altura 500g', price: 'Bs. 85', stock: '24 uds' },
        { name: 'Pack Degustación', price: 'Bs. 145', stock: '12 uds' },
      ],
    },
    {
      name: 'Tech La Paz',
      sales: 'Bs. 12.640',
      items: [
        { name: 'Teclado Mecánico', price: 'Bs. 420', stock: '8 uds' },
        { name: 'Mouse Ergonómico', price: 'Bs. 190', stock: '15 uds' },
      ],
    },
    {
      name: 'Andina Moda',
      sales: 'Bs. 7.310',
      items: [
        { name: 'Chompa Alpaca', price: 'Bs. 260', stock: '9 uds' },
        { name: 'Mochila Urbana', price: 'Bs. 185', stock: '18 uds' },
      ],
    },
  ];
  const current = stores[storeIdx];

  return (
    <BrowserFrame url="feria.helptech-lp.bo/marketplace" badge="Multi-Tienda" accentColor="#2563eb">
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-1.5">
            {stores.map((s, i) => (
              <button
                key={s.name}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setStoreIdx(i);
                }}
                className={`rounded-lg px-2 py-1 text-[10px] font-semibold transition ${
                  i === storeIdx
                    ? 'bg-blue-600 text-white shadow'
                    : 'bg-slate-800/90 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 px-2 py-1 text-[10px] font-semibold text-blue-300">
            <ShoppingBag className="h-3 w-3" />
            <span>{cartCount} pedidos</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {current.items.map((item) => (
            <div
              key={item.name}
              className="preview-card rounded-lg border border-slate-700/70 bg-slate-900/90 p-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="rounded bg-blue-500/20 px-1.5 py-0.5 text-[9px] text-blue-300">
                  {current.name}
                </span>
                <span className="text-[9px] text-emerald-400">{item.stock}</span>
              </div>
              <p className="mt-1.5 truncate text-xs font-semibold text-white">{item.name}</p>
              <div className="mt-2 flex items-center justify-between">
                <span className="font-mono-tech text-xs font-bold text-sky-400">{item.price}</span>
                {!compact && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCartCount((c) => c + 1);
                    }}
                    className="rounded bg-blue-600 px-2 py-0.5 text-[10px] font-medium text-white hover:bg-blue-500"
                  >
                    + Pedir
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#0d1629] px-2.5 py-1.5 text-[10px]">
          <span className="text-slate-400">Plan Tienda Activo · Ventas hoy:</span>
          <span className="font-mono-tech font-bold text-emerald-400">{current.sales}</span>
        </div>
      </div>
    </BrowserFrame>
  );
}

/* 2. CERTIX */
function CertixPreview({ compact }: { compact?: boolean }) {
  const [paper, setPaper] = useState<'Carta' | 'Oficio' | 'Legal'>('Carta');
  const [nameIdx, setNameIdx] = useState(0);
  const [generated, setGenerated] = useState(false);
  const participants = ['María Fernanda Quispe', 'Carlos Andrés Mamani', 'Lucía Alejandra Rojas'];

  return (
    <BrowserFrame url="certix.helptech-lp.bo/editor" badge="Lote PDF" accentColor="#0ea5e9">
      <div className="grid h-full grid-cols-12 gap-2.5">
        <div className="col-span-5 flex flex-col justify-between rounded-lg border border-slate-800 bg-[#0e172a] p-2">
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5">
              <img src="/assets/certix_logo.png" alt="Certix" className="h-5 w-5 rounded" />
              <span className="text-[11px] font-bold text-white">Certix</span>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-sky-300">
              <FileSpreadsheet className="h-3 w-3 shrink-0" />
              <span className="truncate">lista_150.xlsx</span>
            </div>
            <div className="flex gap-1 pt-1">
              {(['Carta', 'Oficio', 'Legal'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPaper(sz);
                  }}
                  className={`rounded px-1.5 py-0.5 text-[9px] font-medium transition ${
                    paper === sz
                      ? 'bg-sky-500 text-slate-950'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-2 space-y-1.5">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-400 transition-all duration-500"
                style={{ width: generated ? '100%' : '76%' }}
              />
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setNameIdx((n) => (n + 1) % participants.length);
                setGenerated(true);
              }}
              className="w-full rounded-md bg-sky-500/90 px-2 py-1 text-[10px] font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              {generated ? '150 PDFs listos ✓' : compact ? 'Lote 150 PDFs' : 'Probar siguiente'}
            </button>
          </div>
        </div>

        <div className="relative col-span-7 flex flex-col items-center justify-center rounded-lg border-2 border-sky-400/50 bg-slate-100 p-2.5 text-center text-slate-900">
          <div className="pointer-events-none absolute inset-y-2 left-1/2 w-px -translate-x-1/2 border-l border-dashed border-sky-500/60" />
          <span className="font-mono-tech text-[8px] font-bold uppercase tracking-widest text-blue-900">
            Certificado · {paper}
          </span>
          <span className="mt-0.5 text-[9px] text-slate-500">Otorgado a:</span>
          <div className="preview-card relative mt-1.5 rounded border border-blue-600 bg-blue-50 px-2 py-1 shadow-sm">
            <span className="text-[11px] font-extrabold text-slate-900">
              {participants[nameIdx]}
            </span>
          </div>
          <span className="mt-1.5 text-[8px] text-slate-600">
            Guías magnéticas + autoajuste de texto
          </span>
          <Award className="mt-1 h-4 w-4 text-blue-700" />
        </div>
      </div>
    </BrowserFrame>
  );
}

/* 3. SGAF */
function SgafPreview({ compact }: { compact?: boolean }) {
  const [role, setRole] = useState<'Admin' | 'Docente' | 'Estudiante'>('Admin');
  const metrics = {
    Admin: [
      { label: 'Estudiantes', val: '1.240', color: 'text-sky-400' },
      { label: 'Cobros al día', val: '94%', color: 'text-emerald-400' },
      { label: 'Alertas mora', val: '18', color: 'text-amber-400' },
    ],
    Docente: [
      { label: 'Grupos activos', val: '6', color: 'text-indigo-400' },
      { label: 'Entregas hoy', val: '42', color: 'text-sky-400' },
      { label: 'Prom. notas', val: '86/100', color: 'text-emerald-400' },
    ],
    Estudiante: [
      { label: 'Materias', val: '7', color: 'text-sky-400' },
      { label: 'Asistencia', val: '98%', color: 'text-emerald-400' },
      { label: 'Estado pago', val: 'Al día', color: 'text-emerald-400' },
    ],
  }[role];

  return (
    <BrowserFrame url="sgaf-frontend.vercel.app/panel" badge="Académico" accentColor="#6366f1">
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex gap-1">
            {(['Admin', 'Docente', 'Estudiante'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setRole(r);
                }}
                className={`rounded-md px-2 py-1 text-[10px] font-semibold transition ${
                  role === r
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <GraduationCap className="h-4 w-4 text-indigo-400" />
        </div>

        <div className="grid grid-cols-3 gap-2">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="preview-card rounded-lg border border-slate-800 bg-slate-900/90 p-2"
            >
              <p className="text-[9px] text-slate-400">{m.label}</p>
              <p className={`mt-0.5 font-mono-tech text-sm font-bold ${m.color}`}>{m.val}</p>
            </div>
          ))}
        </div>

        <div className="space-y-1.5 rounded-lg border border-slate-800 bg-[#0d1629] p-2">
          {[
            { name: 'Ana Morales · 6to Sec.', status: 'Pagado', ok: true },
            { name: 'Jorge Vargas · 4to Sec.', status: 'Pagado', ok: true },
            ...(!compact
              ? [{ name: 'Mateo Pérez · 5to Sec.', status: 'Recordatorio', ok: false }]
              : []),
          ].map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between rounded bg-slate-900/70 px-2 py-1 text-[10px]"
            >
              <span className="truncate text-slate-200">{row.name}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${
                  row.ok
                    ? 'bg-emerald-500/15 text-emerald-300'
                    : 'bg-amber-500/15 text-amber-300'
                }`}
              >
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

/* 4. NEXORA ACADEMY */
function NexoraPreview() {
  const [enrolled, setEnrolled] = useState<string[]>(['web']);
  const courses = [
    { id: 'web', title: 'Desarrollo Web Moderno', hours: '40h · Certificado', pct: 86 },
    { id: 'excel', title: 'Excel Gerencial y BI', hours: '24h · Certificado', pct: 64 },
    { id: 'mkt', title: 'Marketing para Negocios', hours: '18h · Virtual', pct: 92 },
  ];

  const toggleEnroll = (id: string) => {
    setEnrolled((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <BrowserFrame url="nexora-drab-two.vercel.app/cursos" badge="E-Learning" accentColor="#0284c7">
      <div className="flex flex-col gap-2">
        {courses.map((c) => {
          const isIn = enrolled.includes(c.id);
          return (
            <div
              key={c.id}
              className="preview-card flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/90 p-2"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] font-semibold text-white">{c.title}</p>
                <p className="text-[9px] text-slate-400">{c.hours}</p>
                <div className="mt-1 h-1 w-28 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full rounded-full bg-sky-400" style={{ width: `${c.pct}%` }} />
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleEnroll(c.id);
                }}
                className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-semibold transition ${
                  isIn
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-sky-600 text-white hover:bg-sky-500'
                }`}
              >
                {isIn ? 'Inscrito ✓' : 'Inscribirme'}
              </button>
            </div>
          );
        })}
      </div>
    </BrowserFrame>
  );
}

/* 5. CAJA CHICA PRO */
function CajaChicaPreview() {
  const [unitIdx, setUnitIdx] = useState(0);
  const units = [
    { name: 'Sucursal Central', used: 72, spent: 'Bs. 14.400', limit: 'Bs. 20.000', log: 'Partida 25200 conciliada' },
    { name: 'Agencia Zona Sur', used: 48, spent: 'Bs. 4.800', limit: 'Bs. 10.000', log: 'Apertura #04 aprobada' },
    { name: 'Unidad El Alto', used: 86, spent: 'Bs. 12.900', limit: 'Bs. 15.000', log: 'Alerta tope 85% activa' },
  ];

  return (
    <BrowserFrame url="cajachica.helptech-lp.bo/dashboard" badge="Auditoría" accentColor="#10b981">
      <div className="flex flex-col gap-2">
        {units.map((u, i) => (
          <button
            key={u.name}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setUnitIdx(i);
            }}
            className={`preview-card w-full rounded-lg border p-2 text-left transition ${
              unitIdx === i
                ? 'border-emerald-500/60 bg-slate-900'
                : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between text-[10px]">
              <span className="inline-flex items-center gap-1 font-semibold text-white">
                <Building2 className="h-3 w-3 text-emerald-400" />
                {u.name}
              </span>
              <span className="font-mono-tech text-slate-300">
                {u.spent} / {u.limit}
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className={`h-full rounded-full transition-all ${
                  u.used > 80 ? 'bg-amber-400' : 'bg-emerald-400'
                }`}
                style={{ width: `${u.used}%` }}
              />
            </div>
          </button>
        ))}

        <div className="flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-[10px] text-emerald-200">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
          <span className="truncate">{units[unitIdx].log}</span>
        </div>
      </div>
    </BrowserFrame>
  );
}

/* 6. VACUNATRACK */
function VacunatorioPreview() {
  const [duplicateAlert, setDuplicateAlert] = useState(false);

  return (
    <BrowserFrame url="vacunatrack.local/registro-diario" badge="Red LAN" accentColor="#06b6d4">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between rounded-lg border border-cyan-500/40 bg-slate-950/90 px-2.5 py-1.5 text-[10px]">
          <span className="font-mono-tech text-cyan-300">C.I. 6842910 LP · Sofía Mendoza</span>
          <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[9px] text-emerald-300">
            Encontrada
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="preview-card rounded-lg border border-slate-800 bg-slate-900/90 p-2">
            <div className="flex items-center gap-1 text-[10px] font-semibold text-white">
              <Syringe className="h-3 w-3 text-cyan-400" />
              <span>Influenza</span>
            </div>
            <p className="mt-0.5 text-[9px] text-emerald-400">Aplicada hoy ✓</p>
          </div>
          <div className="preview-card rounded-lg border border-slate-800 bg-slate-900/90 p-2">
            <div className="flex items-center gap-1 text-[10px] font-semibold text-white">
              <Syringe className="h-3 w-3 text-cyan-400" />
              <span>Hepatitis B</span>
            </div>
            <p className="mt-0.5 text-[9px] text-sky-400">2da dosis lista</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#0d1629] px-2.5 py-1.5">
          {duplicateAlert ? (
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-rose-300">
              <AlertTriangle className="h-3.5 w-3.5 text-rose-400" />
              Dosis ya registrada hoy (bloqueada)
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[10px] text-slate-300">
              <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
              Control anti-duplicados activo
            </span>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setDuplicateAlert((v) => !v);
            }}
            className="shrink-0 rounded bg-cyan-500/20 px-2 py-0.5 text-[9px] font-semibold text-cyan-200 hover:bg-cyan-500/30"
          >
            {duplicateAlert ? 'Reiniciar' : 'Probar alerta'}
          </button>
        </div>
      </div>
    </BrowserFrame>
  );
}

/* 7. CLÍNICA SALUD INTEGRAL */
function ClinicaPreview() {
  const [selected, setSelected] = useState(0);
  const appointments = [
    { hour: '09:00', area: 'Pediatría', doctor: 'Dr. R. Salvatierra', rule: 'Edad 0–14 validada', state: 'Programada' },
    { hour: '10:30', area: 'Ginecología', doctor: 'Dra. C. Paredes', rule: 'Regla clínica OK', state: 'En consulta' },
    { hour: '11:15', area: 'Med. General', doctor: 'Dr. L. Gutiérrez', rule: 'Todo público', state: 'Confirmada' },
  ];

  return (
    <BrowserFrame url="saludintegral.helptech-lp.bo/citas" badge="Clínica" accentColor="#3b82f6">
      <div className="flex flex-col gap-1.5">
        {appointments.map((a, i) => (
          <button
            key={a.hour}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelected(i);
            }}
            className={`preview-card flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition ${
              selected === i
                ? 'border-blue-500/70 bg-blue-950/50'
                : 'border-slate-800 bg-slate-900/80 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="rounded bg-blue-600/90 px-1.5 py-0.5 font-mono-tech text-[10px] font-bold text-white">
                {a.hour}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-semibold text-white">
                  {a.area} · {a.doctor}
                </p>
                <p className="truncate text-[9px] text-slate-400">{a.rule}</p>
              </div>
            </div>
            <span className="shrink-0 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] font-semibold text-emerald-300">
              {a.state}
            </span>
          </button>
        ))}

        <div className="mt-0.5 flex items-center justify-between text-[9px] text-slate-400">
          <span className="inline-flex items-center gap-1">
            <Stethoscope className="h-3 w-3 text-blue-400" />
            Recepción · Médico · Gerencia
          </span>
          <span className="inline-flex items-center gap-1 text-blue-300">
            <Calendar className="h-3 w-3" />
            Sin cruces de horario
          </span>
        </div>
      </div>
    </BrowserFrame>
  );
}

/* 8. ALBERGUE ESPERANZA */
function AlberguePreview() {
  const [filter, setFilter] = useState<'Todos' | 'Disponible'>('Todos');
  const pets = [
    { name: 'Max', breed: 'Mestizo · 1 año', status: 'Disponible' },
    { name: 'Luna', breed: 'Labrador · 8m', status: 'Disponible' },
    { name: 'Toby', breed: 'Beagle · 2 años', status: 'Adoptado' },
  ].filter((p) => (filter === 'Todos' ? true : p.status === 'Disponible'));

  return (
    <BrowserFrame url="esperanza.helptech-lp.bo/adopcion" badge="Refugio" accentColor="#f59e0b">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            {(['Todos', 'Disponible'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFilter(f);
                }}
                className={`rounded-md px-2 py-0.5 text-[10px] font-semibold transition ${
                  filter === f
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] text-amber-300">
            <Heart className="h-3 w-3 fill-amber-400 text-amber-400" />
            31 adoptados
          </span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {pets.map((p) => (
            <div
              key={p.name}
              className="preview-card rounded-lg border border-slate-800 bg-slate-900/90 p-2 text-center"
            >
              <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-amber-500/20 text-amber-300">
                <PawPrint className="h-4 w-4" />
              </div>
              <p className="mt-1 text-[11px] font-bold text-white">{p.name}</p>
              <p className="truncate text-[9px] text-slate-400">{p.breed}</p>
              <span
                className={`mt-1 inline-block rounded-full px-1.5 py-0.5 text-[8px] font-semibold ${
                  p.status === 'Disponible'
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-blue-500/20 text-blue-300'
                }`}
              >
                {p.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

/* CUSTOM FALLBACK */
function CustomPreview({ accentColor = '#2563eb' }: { accentColor?: string }) {
  return (
    <BrowserFrame url="app.helptech-lp.bo/demo" badge="Sistema Web" accentColor={accentColor}>
      <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${accentColor}25`, color: accentColor }}
        >
          <Layers className="h-6 w-6" />
        </div>
        <p className="text-xs font-semibold text-white">Solución Web HelpTech_LP</p>
        <p className="max-w-[220px] text-[10px] text-slate-400">
          Agrega tus imágenes, GIFs o videos desde el Panel de Administración.
        </p>
        <div className="flex items-center gap-3 pt-1 text-[10px] text-slate-400">
          <span className="inline-flex items-center gap-1">
            <Users className="h-3 w-3 text-sky-400" /> Roles
          </span>
          <span className="inline-flex items-center gap-1">
            <Sparkles className="h-3 w-3 text-blue-400" /> A medida
          </span>
        </div>
      </div>
    </BrowserFrame>
  );
}

export function InteractivePreview({
  variant,
  compact = false,
  accentColor,
}: InteractivePreviewProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.preview-card', {
          y: 8,
          opacity: 0,
          duration: 0.45,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      });
    },
    { scope: rootRef, dependencies: [variant] }
  );

  return (
    <div ref={rootRef} className="h-full w-full select-none">
      {variant === 'feria' && <FeriaPreview compact={compact} />}
      {variant === 'certix' && <CertixPreview compact={compact} />}
      {variant === 'sgaf' && <SgafPreview compact={compact} />}
      {variant === 'nexora' && <NexoraPreview />}
      {variant === 'cajachica' && <CajaChicaPreview />}
      {variant === 'vacunatorio' && <VacunatorioPreview />}
      {variant === 'clinica' && <ClinicaPreview />}
      {variant === 'albergue' && <AlberguePreview />}
      {variant === 'custom' && <CustomPreview accentColor={accentColor} />}
    </div>
  );
}
