import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, LayoutDashboard, ChevronRight, Stethoscope } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { GlassButton } from '../components/ui/GlassButton';
import { GlassModal } from '../components/ui/GlassModal';
import { GlassBadge } from '../components/ui/GlassBadge';
import { PatientForm } from '../components/features/PatientForm';
import { usePatients } from '../hooks/usePatients';
import { timeAgo } from '../lib/utils';

const riskOrder = { 'high-fever': 0, fever: 1, elevated: 2, normal: 3 } as const;

export function HomePage() {
  const [openModal, setOpenModal] = useState(false);
  const { data = [], isLoading, isError } = usePatients();

  const sorted = [...data].sort((a, b) => riskOrder[a.risk] - riskOrder[b.risk]);

  return (
    <div className="py-8 space-y-8">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">ผู้ป่วย</h1>
            <p className="text-slate-500 text-sm mt-1">
              บันทึกอุณหภูมิคนไข้ ติดตามแนวโน้มอาการ พร้อมคำแนะนำการดูแลเบื้องต้น
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 w-full sm:flex sm:w-auto">
            <GlassButton onClick={() => setOpenModal(true)} className="col-span-2 sm:col-auto w-full sm:w-auto min-h-11">
              <Plus size={16} /> เพิ่มผู้ป่วย
            </GlassButton>
            <Link to="/check" className="w-full sm:w-auto">
              <GlassButton variant="secondary" className="w-full sm:w-auto min-h-11">
                <Stethoscope size={16} /> เช็กด่วน
              </GlassButton>
            </Link>
            <Link to="/dashboard" className="w-full sm:w-auto">
              <GlassButton variant="secondary" className="w-full sm:w-auto min-h-11">
                <LayoutDashboard size={16} /> Dashboard
              </GlassButton>
            </Link>
          </div>
        </div>
      </div>

      {isError && (
        <div className="rounded-lg border border-red-200 bg-red-50 text-red-700 px-4 py-3 text-sm">
          โหลดข้อมูลผู้ป่วยไม่สำเร็จ — ลองรีเฟรชหน้าใหม่
        </div>
      )}

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-medium text-slate-700">รายชื่อทั้งหมด</h2>
          <span className="text-xs text-slate-400">{data.length} คน</span>
        </div>
        {isLoading ? (
          <div className="grid gap-3 md:grid-cols-2">
            {[1, 2].map((i) => (
              <GlassCard key={i} className="h-24 animate-pulse bg-slate-50" />
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <GlassCard className="text-center py-12">
            <p className="text-slate-500 text-sm">ยังไม่มีผู้ป่วย</p>
            <GlassButton onClick={() => setOpenModal(true)} className="mt-4">
              <Plus size={16} /> เพิ่มผู้ป่วยรายแรก
            </GlassButton>
          </GlassCard>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {sorted.map((p) => (
              <Link key={p.id} to={`/patient/${p.id}`} className="block">
                <GlassCard className="h-full hover:border-[color:var(--accent)]/40 cursor-pointer">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h3 className="font-medium text-slate-900 truncate">{p.name}</h3>
                        <GlassBadge level={p.risk} />
                      </div>
                      <p className="text-sm text-slate-500 tabular-nums">{p.phone}</p>
                      <p className="text-xs text-slate-400 mt-2">
                        {p.latestMeasuredAt ? `วัดล่าสุด ${timeAgo(p.latestMeasuredAt)}` : 'ยังไม่มีข้อมูล'}
                        {p.recordCount > 0 && ` · ${p.recordCount} ครั้ง`}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-2xl font-semibold text-slate-900 tabular-nums tracking-tight">
                        {p.latestTemp != null ? p.latestTemp.toFixed(1) : '—'}
                      </div>
                      <div className="text-xs text-slate-400">°C</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-end mt-3 text-xs text-slate-400">
                    <span>ดูรายละเอียด</span>
                    <ChevronRight size={14} />
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
        )}
      </div>

      <GlassModal open={openModal} onClose={() => setOpenModal(false)} title="สร้างโปรไฟล์ผู้ป่วย">
        <PatientForm onSaved={() => setOpenModal(false)} />
      </GlassModal>
    </div>
  );
}
