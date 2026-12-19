import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_SITE_DATA } from '../data/defaultSiteData';
import type { CompanyInfo, ProductItem, SiteData } from '../types/site';

const STORAGE_KEY = 'helptech_lp_site_data_v2';
const THEME_KEY = 'helptech_lp_theme';

export type ThemeMode = 'dark' | 'light';

interface SiteDataContextValue {
  data: SiteData;
  theme: ThemeMode;
  toggleTheme: () => void;
  updateCompany: (patch: Partial<CompanyInfo>) => void;
  updateProduct: (id: string, patch: Partial<ProductItem>) => void;
  addProduct: (product: ProductItem) => void;
  deleteProduct: (id: string) => void;
  updateAdminPin: (pin: string) => void;
  importSiteData: (rawJson: string) => { ok: boolean; error?: string };
  resetToDefaults: () => void;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

function loadInitialData(): SiteData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_DATA;
    const parsed = JSON.parse(raw) as Partial<SiteData>;
    if (!parsed.company || !Array.isArray(parsed.products)) {
      return DEFAULT_SITE_DATA;
    }
    return {
      version: parsed.version ?? DEFAULT_SITE_DATA.version,
      adminPin: parsed.adminPin ?? DEFAULT_SITE_DATA.adminPin,
      company: { ...DEFAULT_SITE_DATA.company, ...parsed.company },
      products: parsed.products,
    };
  } catch {
    return DEFAULT_SITE_DATA;
  }
}

function loadInitialTheme(): ThemeMode {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<SiteData>(loadInitialData);
  const [theme, setTheme] = useState<ThemeMode>(loadInitialTheme);

  // Persist site data safely
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // If quota exceeded (e.g., large uploaded media), keep in memory without crashing
    }
  }, [data]);

  // Apply theme class to document root
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Apply customizable brand CSS variables live
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--brand-primary', data.company.primaryColor || '#2563eb');
    root.style.setProperty('--brand-accent', data.company.accentColor || '#38bdf8');
  }, [data.company.primaryColor, data.company.accentColor]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const updateCompany = (patch: Partial<CompanyInfo>) => {
    setData((prev) => ({
      ...prev,
      company: { ...prev.company, ...patch },
    }));
  };

  const updateProduct = (id: string, patch: Partial<ProductItem>) => {
    setData((prev) => ({
      ...prev,
      products: prev.products.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  const addProduct = (product: ProductItem) => {
    setData((prev) => ({
      ...prev,
      products: [product, ...prev.products],
    }));
  };

  const deleteProduct = (id: string) => {
    setData((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }));
  };

  const updateAdminPin = (pin: string) => {
    setData((prev) => ({ ...prev, adminPin: pin.trim() || prev.adminPin }));
  };

  const importSiteData = (rawJson: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<SiteData>;
      if (!parsed.company || !Array.isArray(parsed.products)) {
        return { ok: false, error: 'El JSON no tiene la estructura válida de HelpTech_LP.' };
      }
      setData({
        version: parsed.version ?? 1,
        adminPin: parsed.adminPin ?? data.adminPin,
        company: { ...DEFAULT_SITE_DATA.company, ...parsed.company },
        products: parsed.products,
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'No se pudo leer el archivo JSON. Verifica el formato.' };
    }
  };

  const resetToDefaults = () => {
    setData(DEFAULT_SITE_DATA);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <SiteDataContext.Provider
      value={{
        data,
        theme,
        toggleTheme,
        updateCompany,
        updateProduct,
        addProduct,
        deleteProduct,
        updateAdminPin,
        importSiteData,
        resetToDefaults,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) throw new Error('useSiteData must be used inside SiteDataProvider');
  return ctx;
}
