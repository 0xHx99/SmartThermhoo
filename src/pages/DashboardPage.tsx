import { Users, Activity, AlertTriangle, Thermometer } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { StatCard } from '../components/features/StatCard';
import { PatientTable } from '../components/features/PatientTable';
import { usePatients } from '../hooks/usePatients';

export function DashboardPage() {
  const { data = [], isLoading } = usePatients();

  const total = data.length;
  const feverCount = data.filter((p) => p.risk === 'fever' || p.risk === 'high-fever').length;
  const today = new Date().toDateString();
  const measuredToday = data.filter(
    (p) => p.latestMeasuredAt && new Date(p.latestMeasuredAt).toDateString() === today
  ).length;
  const withTemp = data.filter((p) => p.latestTemp != null);
  const avgTemp = withTemp.length
    ? (withTemp.reduce((s, p) => s + (p.latestTemp ?? 0), 0) / withTemp.length).toFixed(1)
    : '—';

  const riskSorted = [...data].sort((a, b) => {
    const order = { 'high-fever': 0, fever: 1, elevated: 2, normal: 3 } as const;
    return order[a.risk] - order[b.risk];
  });

  return (
    <div className="py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">ภาพรวมผู้ป่วยและการติดตามอาการ</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard label="ผู้ป่วยทั้งหมด" value={total} icon={Users} />
        <StatCard label="วัดวันนี้" value={measuredToday} icon={Activity} accent="var(--accent-green)" />
        <StatCard label="มีไข้" value={feverCount} icon={AlertTriangle} accent="var(--accent-red)" />
        <StatCard label="อุณหภูมิเฉลี่ย" value={`${avgTemp}°C`} icon={Thermometer} accent="var(--accent-yellow)" />
      </div>

      <GlassCard>
        <h2 className="text-sm font-medium text-slate-700 mb-3">รายชื่อผู้ป่วย (เรียงตามความเสี่ยง)</h2>
        {isLoading ? (
          <div className="h-32 animate-pulse bg-slate-100 rounded-lg" />
        ) : (
          <PatientTable patients={riskSorted} />
        )}
      </GlassCard>
    </div>
  );
}
