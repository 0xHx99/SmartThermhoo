import type { LucideIcon } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';

interface Props {
  label: string;
  value: string | number;
  icon: LucideIcon;
  accent?: string;
}

export function StatCard({ label, value, icon: Icon, accent = 'var(--accent)' }: Props) {
  return (
    <GlassCard className="flex items-center gap-4">
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
        style={{ background: `color-mix(in srgb, ${accent} 12%, white)`, color: accent }}
      >
        <Icon size={20} />
      </div>
      <div className="min-w-0">
        <div className="text-sm text-slate-500">{label}</div>
        <div className="text-2xl font-semibold text-slate-900 tabular-nums tracking-tight">{value}</div>
      </div>
    </GlassCard>
  );
}
