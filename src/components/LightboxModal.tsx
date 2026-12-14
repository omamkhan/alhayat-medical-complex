import React, { useEffect, useRef } from 'react';
import { X, Download } from 'lucide-react';

interface LightboxModalProps {
  isOpen: boolean;
  imageUrl: string;
  title: string;
  subtitle?: string;
  onClose: () => void;
}

export default function LightboxModal({ isOpen, imageUrl, title, subtitle, onClose }: LightboxModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-navy-950/90 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl w-full bg-white dark:bg-navy-900 rounded-xl overflow-hidden shadow-2xl border border-white/15"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-navy-900 text-white border-b border-white/10">
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-bold truncate">{title}</h3>
            {subtitle && <p className="text-xs text-slate-300 truncate">{subtitle}</p>}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={imageUrl}
              download
              aria-label="Download image"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <Download size={16} />
            </a>
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Close preview"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="bg-slate-950 flex items-center justify-center p-2 sm:p-4 max-h-[82vh] overflow-auto">
          <img
            src={imageUrl}
            alt={title}
            className="max-h-[76vh] w-auto max-w-full rounded-lg object-contain"
          />
        </div>
      </div>
    </div>
  );
}
