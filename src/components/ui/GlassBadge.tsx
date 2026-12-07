import { cn } from '../../lib/utils';
import type { RiskLevel } from '../../types';

const colors: Record<RiskLevel, string> = {
  normal: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  elevated: 'bg-amber-50 text-amber-700 border-amber-200',
  fever: 'bg-orange-50 text-orange-700 border-orange-200',
  'high-fever': 'bg-red-50 text-red-700 border-red-200',
};
const labels: Record<RiskLevel, string> = {
  normal: 'ปกติ',
  elevated: 'ต่ำกว่าปกติ',
  fever: 'มีไข้',
  'high-fever': 'ไข้สูงมาก',
};

export function GlassBadge({
  level,
  label,
  className,
}: {
  level: RiskLevel;
  label?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border whitespace-nowrap',
        colors[level],
        className
      )}
    >
      {label ?? labels[level]}
    </span>
  );
}
