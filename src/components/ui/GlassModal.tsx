import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { GlassCard } from './GlassCard';

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export function GlassModal({ open, onClose, title, children }: Props) {
  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-slate-900/40 animate-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <GlassCard
        className="w-full sm:max-w-lg max-h-[92vh] sm:max-h-[90vh] overflow-y-auto animate-in zoom-in-95 shadow-xl rounded-b-none sm:rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white flex items-center justify-between mb-5 pb-3 border-b border-slate-100">
          {/* drag handle สไตล์ bottom sheet */}
          <span className="sm:hidden absolute left-1/2 -translate-x-1/2 top-1.5 w-10 h-1 rounded-full bg-slate-200" />
          <h2 className="text-lg font-semibold text-slate-900 pt-2 sm:pt-0">{title}</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition active:bg-slate-200"
            aria-label="ปิด"
            type="button"
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </GlassCard>
    </div>
  );
}
