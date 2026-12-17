import { useEffect, useState } from 'react';
import { SiteDataProvider } from './context/SiteDataContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProjectBuilderSection } from './components/ProjectBuilderSection';
import { ServicesAndProcessSection } from './components/ServicesAndProcessSection';
import { ContactFooter } from './components/ContactFooter';
import { AdminPanel } from './components/AdminPanel';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import type { ProductItem } from './types/site';

function AppShell() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [builderBaseProduct, setBuilderBaseProduct] = useState<ProductItem | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#admin') {
        setAdminOpen(true);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const handleCustomizeProduct = (product: ProductItem) => {
    setSelectedProduct(null);
    setBuilderBaseProduct(product);
    const el = document.getElementById('arma-tu-idea');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-[#070b14] dark:text-slate-100">
      <Navbar onOpenAdmin={() => setAdminOpen(true)} />

      <main>
        <HeroSection onSelectProduct={setSelectedProduct} />
        <CatalogSection onSelectProduct={setSelectedProduct} />
        <ProjectBuilderSection
          preselectedProduct={builderBaseProduct}
          onClearPreselected={() => setBuilderBaseProduct(null)}
        />
        <ServicesAndProcessSection />
      </main>

      <ContactFooter onOpenAdmin={() => setAdminOpen(true)} />
      <FloatingWhatsApp />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onCustomizeProduct={handleCustomizeProduct}
      />

      <AdminPanel
        open={adminOpen}
        onClose={() => {
          setAdminOpen(false);
          if (window.location.hash === '#admin') {
            window.history.replaceState(null, '', window.location.pathname);
          }
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <SiteDataProvider>
      <AppShell />
    </SiteDataProvider>
  );
}
