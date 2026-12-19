import { useState } from 'react';
import { Film, MonitorPlay } from 'lucide-react';
import type { ProductItem } from '../../types/site';
import { InteractivePreview } from './InteractivePreview';

interface ProductMediaRendererProps {
  product: ProductItem;
  compact?: boolean;
}

export function ProductMediaRenderer({ product, compact = false }: ProductMediaRendererProps) {
  const hasMedia = product.media.length > 0;
  const defaultTab =
    product.previewMode === 'media' && hasMedia ? 'media' : 'interactive';
  const [activeView, setActiveView] = useState<'interactive' | 'media'>(defaultTab);
  const [mediaIdx, setMediaIdx] = useState(0);

  const showToggle = product.previewMode === 'hybrid' && hasMedia;
  const currentMedia = product.media[Math.min(mediaIdx, Math.max(0, product.media.length - 1))];

  return (
    <div className="relative h-full w-full">
      {activeView === 'media' && currentMedia ? (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-slate-700/70 bg-[#0b1222]">
          {currentMedia.type === 'video' ? (
            <video
              src={currentMedia.url}
              autoPlay
              loop
              muted
              playsInline
              controls={!compact}
              className="h-full w-full object-cover"
            />
          ) : (
            <img
              src={currentMedia.url}
              alt={currentMedia.caption || product.name}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          )}

          {!compact && product.media.length > 1 && (
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-slate-950/80 px-2.5 py-1 backdrop-blur">
              {product.media.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMediaIdx(idx);
                  }}
                  className={`h-2 rounded-full transition-all ${
                    idx === mediaIdx ? 'w-5 bg-sky-400' : 'w-2 bg-slate-500'
                  }`}
                  aria-label={`Ver multimedia ${idx + 1}`}
                />
              ))}
            </div>
          )}

          {!compact && currentMedia.caption && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent px-4 py-3 text-xs text-slate-200">
              {currentMedia.caption}
            </div>
          )}
        </div>
      ) : (
        <InteractivePreview
          variant={product.previewVariant}
          compact={compact}
          accentColor={product.accentColor}
        />
      )}

      {showToggle && (
        <div
          className="absolute right-2.5 bottom-2.5 z-10 flex items-center gap-1 rounded-full border border-slate-700/80 bg-slate-950/85 p-0.5 text-[10px] font-semibold text-slate-200 shadow-lg backdrop-blur"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => setActiveView('interactive')}
            className={`inline-flex items-center gap-1 rounded-full px-2 py-1 transition ${
              activeView === 'interactive'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
            title="Vista interactiva en vivo"
          >
            <MonitorPlay className="h-3 w-3" />
            <span>Interactivo</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveView('media')}
            className={`inline-flex items-center gap-1 rounded-full px-2 py-1 transition ${
              activeView === 'media'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
            title="Ver GIF / video"
          >
            <Film className="h-3 w-3" />
            <span>{currentMedia?.type === 'video' ? 'Video' : 'GIF'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
