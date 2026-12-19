import { useState } from 'react';
import {
  Building2,
  Check,
  Download,
  Eye,
  EyeOff,
  Film,
  KeyRound,
  Layers,
  Lock,
  Plus,
  RotateCcw,
  Shield,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import type {
  DeliveryModality,
  MediaType,
  PreviewMode,
  ProductCategory,
  ProductItem,
} from '../types/site';

interface AdminPanelProps {
  open: boolean;
  onClose: () => void;
}

const CATEGORIES: ProductCategory[] = [
  'Comercio',
  'Educación',
  'Salud',
  'Finanzas',
  'Automatización',
  'Social',
];

const MODALITIES: DeliveryModality[] = ['Licencia', 'SaaS', 'A medida'];

export function AdminPanel({ open, onClose }: AdminPanelProps) {
  const {
    data,
    updateCompany,
    updateProduct,
    addProduct,
    deleteProduct,
    updateAdminPin,
    importSiteData,
    resetToDefaults,
  } = useSiteData();

  const [authenticated, setAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [tab, setTab] = useState<'company' | 'products' | 'backup'>('company');
  const [selectedProdId, setSelectedProdId] = useState<string>(data.products[0]?.id ?? '');
  const [newMediaUrl, setNewMediaUrl] = useState('');
  const [newMediaCaption, setNewMediaCaption] = useState('');
  const [newMediaType, setNewMediaType] = useState<MediaType>('gif');
  const [newPin, setNewPin] = useState('');
  const [feedback, setFeedback] = useState('');

  if (!open) return null;

  const showToast = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === data.adminPin) {
      setAuthenticated(true);
      setPinError('');
      setPinInput('');
    } else {
      setPinError('PIN incorrecto. Verifica tu clave de administrador.');
    }
  };

  const selectedProduct =
    data.products.find((p) => p.id === selectedProdId) ?? data.products[0];

  const handleFileUpload = (
    file: File | undefined,
    onLoaded: (dataUrl: string, guessedType: MediaType) => void
  ) => {
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      showToast(
        'Archivo mayor a 4 MB: para videos grandes, súbelo a /public/previews/ y pega la ruta.'
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      const guessed: MediaType = file.type.startsWith('video/')
        ? 'video'
        : file.type === 'image/gif'
          ? 'gif'
          : 'image';
      onLoaded(result, guessed);
    };
    reader.readAsDataURL(file);
  };

  const handleCreateProduct = () => {
    const id = `proyecto-${Date.now()}`;
    const created: ProductItem = {
      id,
      slug: id,
      name: 'Nuevo Sistema HelpTech_LP',
      shortName: 'Nuevo Sistema',
      tagline: 'Describe en una frase directa el beneficio principal de esta solución.',
      category: 'Comercio',
      modalities: ['Licencia', 'A medida'],
      statusBadge: 'Nuevo',
      featured: false,
      visible: true,
      accentColor: data.company.primaryColor,
      summary: 'Descripción comercial clara de lo que resuelve este proyecto.',
      realWorldApplication: 'Explica cómo lo usa un cliente real en su negocio día a día.',
      idealFor: ['Empresas', 'Emprendedores'],
      highlights: ['Interfaz rápida y moderna', 'Adaptable a celular', 'Soporte incluido'],
      impactMetric: { value: '100% Web', label: 'Listo para personalizar a tu negocio' },
      techStack: ['React', 'TypeScript'],
      previewVariant: 'custom',
      previewMode: 'hybrid',
      media: [],
    };
    addProduct(created);
    setSelectedProdId(id);
    showToast('Proyecto creado. Completa sus datos e imágenes/GIFs.');
  };

  const handleAddMediaToSelected = () => {
    if (!selectedProduct || !newMediaUrl.trim()) return;
    updateProduct(selectedProduct.id, {
      media: [
        ...selectedProduct.media,
        {
          id: `media-${Date.now()}`,
          type: newMediaType,
          url: newMediaUrl.trim(),
          caption: newMediaCaption.trim() || selectedProduct.shortName,
        },
      ],
    });
    setNewMediaUrl('');
    setNewMediaCaption('');
    showToast('Multimedia agregado al proyecto.');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'helptech-lp-config.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Configuración exportada en JSON.');
  };

  const handleImportFile = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importSiteData(String(reader.result ?? ''));
      showToast(res.ok ? 'Configuración importada correctamente.' : res.error || 'Error al importar.');
    };
    reader.readAsText(file);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-md sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Panel de Administración HelpTech_LP"
    >
      <div
        data-lenis-prevent
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0b1222]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-base font-extrabold text-slate-950 dark:text-white">
                Panel de Administración · {data.company.name}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Edita contacto, redes, logo, colores, proyectos e imágenes/GIFs/videos en vivo
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Cerrar panel"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!authenticated ? (
          <form onSubmit={handleLogin} className="mx-auto my-12 w-full max-w-sm space-y-4 px-6">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-600 dark:text-sky-400">
              <Lock className="h-6 w-6" />
            </div>
            <div className="text-center">
              <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                Acceso de Administrador
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Ingresa tu PIN para editar el contenido de tu sitio.
              </p>
            </div>

            <div>
              <input
                type="password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Ingresa tu PIN (inicial: 2026)"
                autoFocus
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-center font-mono-tech text-base tracking-widest text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
              {pinError && <p className="mt-2 text-center text-xs text-rose-500">{pinError}</p>}
            </div>

            <button
              type="submit"
              className="brand-btn-primary w-full rounded-xl py-3 text-sm font-semibold text-white"
            >
              Ingresar al Panel
            </button>
            <p className="text-center text-[11px] text-slate-400">
              PIN por defecto: <code className="font-mono-tech font-bold">2026</code> (puedes
              cambiarlo en la pestaña Respaldo y PIN).
            </p>
          </form>
        ) : (
          <>
            {/* Navigation tabs */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-5 py-2.5 dark:border-slate-800 dark:bg-[#090f1d]">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setTab('company')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    tab === 'company'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <Building2 className="h-3.5 w-3.5" />
                  <span>Marca, Logo y Contacto</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTab('products')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    tab === 'products'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>Proyectos y Multimedia ({data.products.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTab('backup')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    tab === 'backup'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <KeyRound className="h-3.5 w-3.5" />
                  <span>Publicar, Respaldo y PIN</span>
                </button>
              </div>

              {feedback && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                  <Check className="h-3.5 w-3.5" />
                  {feedback}
                </span>
              )}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5">
              {/* TAB 1: COMPANY */}
              {tab === 'company' && (
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="space-y-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      Identidad y Mensajes
                    </h3>
                    <Field
                      label="Nombre de la empresa"
                      value={data.company.name}
                      onChange={(v) => updateCompany({ name: v })}
                    />
                    <Field
                      label="Eslogan"
                      value={data.company.slogan}
                      onChange={(v) => updateCompany({ slogan: v })}
                    />
                    <Field
                      label="Etiqueta interna (opcional)"
                      value={data.company.heroEyebrow}
                      onChange={(v) => updateCompany({ heroEyebrow: v })}
                    />
                    <Field
                      label="Título principal (Hero)"
                      value={data.company.heroTitle}
                      onChange={(v) => updateCompany({ heroTitle: v })}
                    />
                    <TextAreaField
                      label="Subtítulo del Hero"
                      value={data.company.heroSubtitle}
                      onChange={(v) => updateCompany({ heroSubtitle: v })}
                    />
                  </div>

                  <div className="space-y-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      Contacto y Redes Sociales
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      <Field
                        label="WhatsApp (con código país)"
                        value={data.company.whatsappNumber}
                        onChange={(v) => updateCompany({ whatsappNumber: v })}
                      />
                      <Field
                        label="WhatsApp visible"
                        value={data.company.whatsappDisplay}
                        onChange={(v) => updateCompany({ whatsappDisplay: v })}
                      />
                    </div>
                    <Field
                      label="Correo electrónico"
                      value={data.company.email}
                      onChange={(v) => updateCompany({ email: v })}
                    />
                    <Field
                      label="Ubicación"
                      value={data.company.location}
                      onChange={(v) => updateCompany({ location: v })}
                    />
                    <Field
                      label="Facebook URL"
                      value={data.company.facebookUrl}
                      onChange={(v) => updateCompany({ facebookUrl: v })}
                    />
                    <Field
                      label="Instagram URL"
                      value={data.company.instagramUrl}
                      onChange={(v) => updateCompany({ instagramUrl: v })}
                    />
                    <Field
                      label="GitHub URL"
                      value={data.company.githubUrl}
                      onChange={(v) => updateCompany({ githubUrl: v })}
                    />
                  </div>

                  <div className="space-y-3 rounded-xl border border-slate-200 p-4 md:col-span-2 dark:border-slate-800">
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      Logo y Paleta de Colores (cambios instantáneos)
                    </h3>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                          Color Primario
                        </label>
                        <div className="mt-1.5 flex items-center gap-2">
                          <input
                            type="color"
                            value={data.company.primaryColor}
                            onChange={(e) => updateCompany({ primaryColor: e.target.value })}
                            className="h-9 w-12 cursor-pointer rounded border border-slate-300 bg-transparent"
                          />
                          <input
                            type="text"
                            value={data.company.primaryColor}
                            onChange={(e) => updateCompany({ primaryColor: e.target.value })}
                            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono-tech text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                          Color Acento
                        </label>
                        <div className="mt-1.5 flex items-center gap-2">
                          <input
                            type="color"
                            value={data.company.accentColor}
                            onChange={(e) => updateCompany({ accentColor: e.target.value })}
                            className="h-9 w-12 cursor-pointer rounded border border-slate-300 bg-transparent"
                          />
                          <input
                            type="text"
                            value={data.company.accentColor}
                            onChange={(e) => updateCompany({ accentColor: e.target.value })}
                            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono-tech text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                          Logo Modo Oscuro
                        </label>
                        <input
                          type="text"
                          value={data.company.logoDarkUrl}
                          onChange={(e) => updateCompany({ logoDarkUrl: e.target.value })}
                          className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                        />
                        <label className="mt-1.5 inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-blue-600 dark:text-sky-400">
                          <Upload className="h-3 w-3" />
                          <span>Subir imagen</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleFileUpload(e.target.files?.[0], (url) => {
                                updateCompany({ logoDarkUrl: url });
                                showToast('Logo oscuro actualizado.');
                              })
                            }
                          />
                        </label>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                          Logo Modo Claro
                        </label>
                        <input
                          type="text"
                          value={data.company.logoLightUrl}
                          onChange={(e) => updateCompany({ logoLightUrl: e.target.value })}
                          className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                        />
                        <label className="mt-1.5 inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-blue-600 dark:text-sky-400">
                          <Upload className="h-3 w-3" />
                          <span>Subir imagen</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleFileUpload(e.target.files?.[0], (url) => {
                                updateCompany({ logoLightUrl: url });
                                showToast('Logo claro actualizado.');
                              })
                            }
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: PRODUCTS & MEDIA */}
              {tab === 'products' && (
                <div className="grid gap-5 lg:grid-cols-12">
                  {/* Product selector list */}
                  <div className="space-y-2 lg:col-span-4">
                    <button
                      type="button"
                      onClick={handleCreateProduct}
                      className="brand-btn-primary flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-white"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Agregar nuevo proyecto</span>
                    </button>

                    <div className="max-h-[480px] space-y-1.5 overflow-y-auto pr-1">
                      {data.products.map((prod) => (
                        <div
                          key={prod.id}
                          onClick={() => setSelectedProdId(prod.id)}
                          className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border p-3 transition ${
                            selectedProduct?.id === prod.id
                              ? 'border-blue-500 bg-blue-50/80 dark:border-sky-400 dark:bg-blue-950/40'
                              : 'border-slate-200 bg-slate-50/70 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-slate-900 dark:text-white">
                              {prod.shortName}
                            </p>
                            <p className="truncate text-[10px] text-slate-500 dark:text-slate-400">
                              {prod.category} · {prod.media.length} multimedia
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              updateProduct(prod.id, { visible: !prod.visible });
                            }}
                            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
                            title={prod.visible ? 'Visible en catálogo' : 'Oculto'}
                          >
                            {prod.visible ? (
                              <Eye className="h-3.5 w-3.5 text-emerald-500" />
                            ) : (
                              <EyeOff className="h-3.5 w-3.5 text-slate-400" />
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Product editor */}
                  {selectedProduct && (
                    <div className="space-y-4 rounded-xl border border-slate-200 p-4 lg:col-span-8 dark:border-slate-800">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
                        <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                          Editando: {selectedProduct.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => {
                            if (data.products.length <= 1) return;
                            deleteProduct(selectedProduct.id);
                            showToast('Proyecto eliminado.');
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-rose-500/30 px-2.5 py-1 text-[11px] font-semibold text-rose-500 hover:bg-rose-500/10"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Eliminar</span>
                        </button>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <Field
                          label="Título comercial"
                          value={selectedProduct.name}
                          onChange={(v) => updateProduct(selectedProduct.id, { name: v })}
                        />
                        <Field
                          label="Nombre corto"
                          value={selectedProduct.shortName}
                          onChange={(v) => updateProduct(selectedProduct.id, { shortName: v })}
                        />
                        <div>
                          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                            Categoría
                          </label>
                          <select
                            value={selectedProduct.category}
                            onChange={(e) =>
                              updateProduct(selectedProduct.id, {
                                category: e.target.value as ProductCategory,
                              })
                            }
                            className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                          >
                            {CATEGORIES.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                        <Field
                          label="Etiqueta de estado"
                          value={selectedProduct.statusBadge}
                          onChange={(v) => updateProduct(selectedProduct.id, { statusBadge: v })}
                        />
                      </div>

                      <Field
                        label="Frase gancho (Tagline)"
                        value={selectedProduct.tagline}
                        onChange={(v) => updateProduct(selectedProduct.id, { tagline: v })}
                      />

                      <TextAreaField
                        label="Aplicación en la vida real"
                        value={selectedProduct.realWorldApplication}
                        onChange={(v) =>
                          updateProduct(selectedProduct.id, { realWorldApplication: v })
                        }
                      />

                      <div className="grid gap-3 sm:grid-cols-2">
                        <Field
                          label="URL de demo en vivo (opcional)"
                          value={selectedProduct.liveDemoUrl ?? ''}
                          onChange={(v) =>
                            updateProduct(selectedProduct.id, { liveDemoUrl: v || undefined })
                          }
                        />
                        <div>
                          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                            Modalidades disponibles
                          </label>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {MODALITIES.map((mod) => {
                              const active = selectedProduct.modalities.includes(mod);
                              return (
                                <button
                                  key={mod}
                                  type="button"
                                  onClick={() => {
                                    const next = active
                                      ? selectedProduct.modalities.filter((m) => m !== mod)
                                      : [...selectedProduct.modalities, mod];
                                    if (next.length > 0) {
                                      updateProduct(selectedProduct.id, { modalities: next });
                                    }
                                  }}
                                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                                    active
                                      ? 'bg-blue-600 text-white'
                                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                                  }`}
                                >
                                  {mod}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* MEDIA MANAGER */}
                      <div className="rounded-xl border border-blue-500/30 bg-blue-500/5 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-sky-300">
                            <Film className="h-4 w-4" />
                            Imágenes, GIFs y Videos de Vista Previa
                          </h4>

                          <select
                            value={selectedProduct.previewMode}
                            onChange={(e) =>
                              updateProduct(selectedProduct.id, {
                                previewMode: e.target.value as PreviewMode,
                              })
                            }
                            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                          >
                            <option value="hybrid">Modo Mixto (Interactivo + GIF/Video)</option>
                            <option value="media">Priorizar Imágenes / GIF / Video</option>
                            <option value="interactive">Solo Vista Interactiva</option>
                          </select>
                        </div>

                        {/* Existing media list */}
                        <div className="mt-3 space-y-2">
                          {selectedProduct.media.map((m) => (
                            <div
                              key={m.id}
                              className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="rounded bg-blue-600/15 px-2 py-0.5 font-mono-tech text-[10px] font-bold uppercase text-blue-600 dark:text-sky-300">
                                  {m.type}
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate text-xs font-semibold text-slate-800 dark:text-slate-100">
                                    {m.caption}
                                  </p>
                                  <p className="truncate font-mono-tech text-[10px] text-slate-400">
                                    {m.url.startsWith('data:') ? 'Archivo subido localmente' : m.url}
                                  </p>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  updateProduct(selectedProduct.id, {
                                    media: selectedProduct.media.filter((x) => x.id !== m.id),
                                  })
                                }
                                className="rounded p-1 text-rose-500 hover:bg-rose-500/10"
                                title="Quitar archivo"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>

                        {/* Add new media by URL or file */}
                        <div className="mt-3 grid gap-2 sm:grid-cols-12">
                          <select
                            value={newMediaType}
                            onChange={(e) => setNewMediaType(e.target.value as MediaType)}
                            className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs sm:col-span-3 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                          >
                            <option value="gif">GIF animado</option>
                            <option value="image">Imagen</option>
                            <option value="video">Video MP4/WebM</option>
                          </select>
                          <input
                            type="text"
                            value={newMediaUrl}
                            onChange={(e) => setNewMediaUrl(e.target.value)}
                            placeholder="URL (ej. /previews/mi-video.mp4 o https://...)"
                            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:col-span-5 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                          />
                          <input
                            type="text"
                            value={newMediaCaption}
                            onChange={(e) => setNewMediaCaption(e.target.value)}
                            placeholder="Descripción corta"
                            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:col-span-4 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                          />
                        </div>

                        <div className="mt-2.5 flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={handleAddMediaToSelected}
                            className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-500"
                          >
                            + Añadir por URL
                          </button>

                          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                            <Upload className="h-3.5 w-3.5" />
                            <span>Subir imagen / GIF / video corto</span>
                            <input
                              type="file"
                              accept="image/*,video/mp4,video/webm"
                              className="hidden"
                              onChange={(e) =>
                                handleFileUpload(e.target.files?.[0], (url, guessedType) => {
                                  updateProduct(selectedProduct.id, {
                                    media: [
                                      ...selectedProduct.media,
                                      {
                                        id: `media-${Date.now()}`,
                                        type: guessedType,
                                        url,
                                        caption:
                                          newMediaCaption.trim() ||
                                          `Vista de ${selectedProduct.shortName}`,
                                      },
                                    ],
                                  });
                                  showToast('Archivo cargado en la vista previa.');
                                })
                              }
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: BACKUP & PIN */}
              {tab === 'backup' && (
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="space-y-3 rounded-xl border border-slate-200 p-5 dark:border-slate-800">
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      Exportar e Importar Configuración
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      Tus cambios se guardan al instante en este navegador. Si deseas publicar tus
                      nuevos textos, proyectos o enlaces para todos tus visitantes, exporta el JSON
                      y actualiza <code className="font-mono-tech">src/data/defaultSiteData.ts</code>{' '}
                      en tu repositorio.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <button
                        type="button"
                        onClick={handleExportJson}
                        className="brand-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
                      >
                        <Download className="h-4 w-4" />
                        <span>Exportar JSON</span>
                      </button>

                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                        <Upload className="h-4 w-4" />
                        <span>Importar JSON</span>
                        <input
                          type="file"
                          accept="application/json"
                          className="hidden"
                          onChange={(e) => handleImportFile(e.target.files?.[0])}
                        />
                      </label>
                    </div>
                  </div>

                  <div className="space-y-4 rounded-xl border border-slate-200 p-5 dark:border-slate-800">
                    <div>
                      <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        Cambiar PIN del Panel
                      </h3>
                      <div className="mt-2 flex gap-2">
                        <input
                          type="password"
                          value={newPin}
                          onChange={(e) => setNewPin(e.target.value)}
                          placeholder="Nuevo PIN (ej. 4829)"
                          className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (newPin.trim().length < 4) {
                              showToast('Usa al menos 4 caracteres para el PIN.');
                              return;
                            }
                            updateAdminPin(newPin);
                            setNewPin('');
                            showToast('PIN actualizado correctamente.');
                          }}
                          className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white dark:bg-blue-600"
                        >
                          Guardar PIN
                        </button>
                      </div>
                    </div>

                    <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
                      <h4 className="text-xs font-bold text-rose-500">Zona de reinicio</h4>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        Restaura los textos, contacto y los 8 proyectos originales de HelpTech_LP.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          resetToDefaults();
                          showToast('Valores originales restaurados.');
                        }}
                        className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 px-3.5 py-2 text-xs font-semibold text-rose-500 hover:bg-rose-500/10"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Restaurar valores por defecto</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
      />
    </div>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
        {label}
      </label>
      <textarea
        rows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
      />
    </div>
  );
}
