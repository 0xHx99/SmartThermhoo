import { assessTemperature } from '../../lib/temperature';

export function TemperatureGauge({ value }: { value?: number }) {
  if (value == null) {
    return (
      <div className="text-center py-6">
        <div className="text-5xl font-bold text-slate-300">—</div>
        <div className="text-sm text-slate-500 mt-2">ยังไม่มีข้อมูล</div>
      </div>
    );
  }
  const assessment = assessTemperature(value);
  const pct = Math.max(0, Math.min(100, ((value - 34) / (41 - 34)) * 100));

  return (
    <div className="space-y-4">
      <div className="text-center">
        <div className="text-6xl font-bold tabular-nums tracking-tight" style={{ color: assessment.color }}>
          {value.toFixed(1)}
        </div>
        <div className="text-base text-slate-500 mt-0.5">°C</div>
        <div className="text-sm font-medium mt-2" style={{ color: assessment.color }}>
          {assessment.label}
        </div>
      </div>
      <div className="relative h-1.5 rounded-full bg-slate-100 overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, background: assessment.color }}
        />
      </div>
      <div className="flex justify-between text-xs text-slate-400">
        <span>34°C</span>
        <span>37.5°C</span>
        <span>41°C</span>
      </div>
    </div>
  );
}
