export type ProductCategory =
  | 'Comercio'
  | 'Educación'
  | 'Salud'
  | 'Finanzas'
  | 'Automatización'
  | 'Social';

export type DeliveryModality = 'Licencia' | 'SaaS' | 'A medida';

export type PreviewMode = 'hybrid' | 'interactive' | 'media';

export type MediaType = 'gif' | 'image' | 'video';

export interface ProductMediaItem {
  id: string;
  type: MediaType;
  url: string;
  caption: string;
}

export type PreviewVariantId =
  | 'feria'
  | 'certix'
  | 'sgaf'
  | 'nexora'
  | 'cajachica'
  | 'vacunatorio'
  | 'clinica'
  | 'albergue'
  | 'custom';

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  category: ProductCategory;
  modalities: DeliveryModality[];
  statusBadge: string;
  featured: boolean;
  visible: boolean;
  accentColor: string;
  summary: string;
  realWorldApplication: string;
  idealFor: string[];
  highlights: string[];
  impactMetric: {
    value: string;
    label: string;
  };
  techStack: string[];
  repoUrl?: string;
  liveDemoUrl?: string;
  previewVariant: PreviewVariantId;
  previewMode: PreviewMode;
  media: ProductMediaItem[];
}

export interface CompanyInfo {
  name: string;
  slogan: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  email: string;
  location: string;
  facebookUrl: string;
  instagramUrl: string;
  githubUrl: string;
  logoLightUrl: string;
  logoDarkUrl: string;
  primaryColor: string;
  accentColor: string;
}

export interface SiteData {
  version: number;
  adminPin: string;
  company: CompanyInfo;
  products: ProductItem[];
}
