import { Phone, AlertTriangle } from 'lucide-react';
import { assessTemperature } from '../../lib/temperature';

export function AdvicePanel({ temp }: { temp?: number }) {
  if (temp == null) {
    return <p className="text-slate-500 text-sm">ยังไม่มีข้อมูลอุณหภูมิสำหรับประเมิน</p>;
  }
  const a = assessTemperature(temp);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        {a.emergency && <AlertTriangle size={20} style={{ color: a.color }} />}
        <div>
          <div className="text-xs uppercase tracking-wide text-slate-400">การประเมิน</div>
          <div className="text-lg font-semibold" style={{ color: a.color }}>
            {a.label}
          </div>
        </div>
      </div>

      <ul className="space-y-2">
        {a.advice.map((item, i) => (
          <li key={i} className="flex gap-2 text-sm text-slate-600 leading-relaxed">
            <span className="text-slate-300">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {a.emergency && (
        <a
          href="tel:1669"
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40"
        >
          <Phone size={16} />
          โทรสายด่วนแพทย์ 1669
        </a>
      )}
    </div>
  );
}
