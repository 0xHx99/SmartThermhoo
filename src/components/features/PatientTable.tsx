import { Link } from 'react-router-dom';
import { Trash2, ChevronRight } from 'lucide-react';
import { GlassBadge } from '../ui/GlassBadge';
import { GlassCard } from '../ui/GlassCard';
import { useDeletePatient } from '../../hooks/usePatients';
import { timeAgo } from '../../lib/utils';
import { assessTemperature } from '../../lib/temperature';
import type { PatientWithLatest } from '../../types';

function RowActions({ p, onDelete }: { p: PatientWithLatest; onDelete: () => void }) {
  return (
    <div className="flex items-center gap-1">
      <Link
        to={`/patient/${p.id}`}
        className="p-1.5 rounded-md text-slate-500 hover:text-[color:var(--accent)] hover:bg-slate-100 transition-colors"
        title="ดูรายละเอียด"
      >
        <ChevronRight size={16} />
      </Link>
      <button
        onClick={onDelete}
        className="p-1.5 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
        title="ลบ"
        type="button"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}

export function PatientTable({ patients }: { patients: PatientWithLatest[] }) {
  const del = useDeletePatient();

  if (patients.length === 0) {
    return <p className="text-center text-slate-500 py-8 text-sm">ไม่พบข้อมูลผู้ป่วย</p>;
  }

  const remove = (p: PatientWithLatest) => {
    if (confirm(`ลบข้อมูล ${p.name}?`)) del.mutate(p.id);
  };

  /* มือถือ: การ์ดแต่ละคน / เดสก์ท็อป: ตาราง */
  return (
    <>
      {/* Mobile cards */}
      <div className="sm:hidden space-y-3">
        {patients.map((p) => {
          const a = p.latestTemp != null ? assessTemperature(p.latestTemp) : null;
          return (
            <GlassCard key={p.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-medium text-slate-900 truncate">{p.name}</h3>
                    <GlassBadge level={p.risk} />
                  </div>
                  <p className="text-xs text-slate-500 tabular-nums mt-1">โทร {p.phone}</p>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xl font-semibold text-slate-900 tabular-nums">
                    {p.latestTemp != null ? p.latestTemp.toFixed(1) : '—'}
                  </div>
                  <div className="text-[10px] text-slate-400">°C</div>
                </div>
              </div>
              {a && (
                <div className="flex items-center gap-1.5 mt-2 text-xs" style={{ color: a.color }}>
                  <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: a.color }} />
                  {a.label}
                </div>
              )}
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                <span className="text-xs text-slate-400">
                  {p.latestMeasuredAt ? timeAgo(p.latestMeasuredAt) : 'ยังไม่วัด'}
                </span>
                <RowActions p={p} onDelete={() => remove(p)} />
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Desktop table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-slate-500 border-b border-slate-200">
              <th className="text-left py-2.5 px-2 font-medium text-xs uppercase tracking-wide">ชื่อ</th>
              <th className="text-left py-2.5 px-2 font-medium text-xs uppercase tracking-wide">เบอร์โทร</th>
              <th className="text-right py-2.5 px-2 font-medium text-xs uppercase tracking-wide">อุณหภูมิล่าสุด</th>
              <th className="text-center py-2.5 px-2 font-medium text-xs uppercase tracking-wide">สถานะ</th>
              <th className="text-left py-2.5 px-2 font-medium text-xs uppercase tracking-wide">วัดเมื่อ</th>
              <th className="text-right py-2.5 px-2 font-medium text-xs uppercase tracking-wide">การกระทำ</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                <td className="py-3 px-2 font-medium text-slate-900">{p.name}</td>
                <td className="py-3 px-2 text-slate-600 tabular-nums">{p.phone}</td>
                <td className="py-3 px-2 text-right tabular-nums text-slate-900">
                  {p.latestTemp != null ? `${p.latestTemp.toFixed(1)} °C` : <span className="text-slate-300">—</span>}
                </td>
                <td className="py-3 px-2 text-center">
                  <GlassBadge level={p.risk} />
                </td>
                <td className="py-3 px-2 text-slate-500 text-xs">
                  {p.latestMeasuredAt ? timeAgo(p.latestMeasuredAt) : '—'}
                </td>
                <td className="py-3 px-2 text-right">
                  <RowActions p={p} onDelete={() => remove(p)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
