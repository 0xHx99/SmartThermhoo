import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Phone, Pencil } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { GlassButton } from '../components/ui/GlassButton';
import { GlassBadge } from '../components/ui/GlassBadge';
import { GlassModal } from '../components/ui/GlassModal';
import { TemperatureGauge } from '../components/ui/TemperatureGauge';
import { TemperatureChart } from '../components/features/TemperatureChart';
import { AdvicePanel } from '../components/features/AdvicePanel';
import { SimulateReadingButton } from '../components/features/SimulateReadingButton';
import { ManualTempForm } from '../components/features/ManualTempForm';
import { PatientForm } from '../components/features/PatientForm';
import { usePatient, useRecords } from '../hooks/usePatients';
import { assessTemperature } from '../lib/temperature';
import { formatThaiDate } from '../lib/utils';

export function PatientPage() {
  const { id = '' } = useParams();
  const { data: patient, isLoading: pLoading } = usePatient(id);
  const { data: records = [], isLoading: rLoading } = useRecords(id);
  const [editOpen, setEditOpen] = useState(false);

  if (pLoading) return <div className="py-12 text-center text-slate-500 text-sm">กำลังโหลด...</div>;
  if (!patient) return <div className="py-12 text-center text-slate-500">ไม่พบผู้ป่วย</div>;

  const sorted = [...records].sort((a, b) => b.measuredAt.localeCompare(a.measuredAt));
  const latest = sorted[0];

  return (
    <div className="py-6 space-y-5">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft size={16} /> กลับ
      </Link>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-1">
          <GlassCard>
            <div className="flex items-center justify-between mb-2 gap-2">
              <h2 className="text-lg font-semibold text-slate-900 truncate">{patient.name}</h2>
              <button
                onClick={() => setEditOpen(true)}
                className="p-1.5 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0"
                title="แก้ไขข้อมูล"
                type="button"
              >
                <Pencil size={15} />
              </button>
            </div>
            {latest && <GlassBadge level={assessTemperature(latest.value).level} />}
            {patient.age != null && <p className="text-sm text-slate-600 mt-2">อายุ {patient.age} ปี</p>}
            <p className="text-sm text-slate-600 mt-1 tabular-nums">โทร {patient.phone}</p>
            {patient.note && <p className="text-sm text-slate-500 mt-2 italic">&ldquo;{patient.note}&rdquo;</p>}
            <a href={`tel:${patient.phone}`} className="block mt-4">
              <GlassButton variant="secondary" className="w-full">
                <Phone size={16} /> โทรหาผู้ป่วย
              </GlassButton>
            </a>
          </GlassCard>

          <GlassCard>
            <TemperatureGauge value={latest?.value} />
            <div className="mt-5 space-y-4 pt-5 border-t border-slate-100">
              <SimulateReadingButton patientId={patient.id} />
              <ManualTempForm patientId={patient.id} />
            </div>
          </GlassCard>
        </div>

        <div className="space-y-5 lg:col-span-2">
          <GlassCard>
            <h3 className="text-sm font-medium text-slate-700 mb-4">กราฟอุณหภูมิ</h3>
            {rLoading ? (
              <div className="h-64 animate-pulse bg-slate-100 rounded-lg" />
            ) : (
              <TemperatureChart records={records} />
            )}
          </GlassCard>

          <GlassCard>
            <h3 className="text-sm font-medium text-slate-700 mb-4">คำแนะนำการดูแล</h3>
            <AdvicePanel temp={latest?.value} />
          </GlassCard>

          <GlassCard>
            <h3 className="text-sm font-medium text-slate-700 mb-4">
              ประวัติการวัด <span className="text-slate-400 font-normal">({sorted.length} ครั้ง)</span>
            </h3>
            {sorted.length === 0 ? (
              <p className="text-slate-500 text-sm">ยังไม่มีประวัติ</p>
            ) : (
              <div className="space-y-2 max-h-[28rem] overflow-y-auto pr-1">
                {sorted.map((r) => {
                  const a = assessTemperature(r.value);
                  return (
                    <div
                      key={r.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100"
                    >
                      <div>
                        <div className="font-medium tabular-nums text-slate-900">
                          <span className="inline-block w-2 h-2 rounded-full mr-2 align-middle" style={{ background: a.color }} />
                          {r.value.toFixed(1)} °C
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {formatThaiDate(r.measuredAt)} ·{' '}
                          {r.source === 'device' ? 'เครื่องวัด' : r.source === 'manual' ? 'กรอกเอง' : 'ตัวอย่าง'}
                        </div>
                      </div>
                      <GlassBadge level={a.level} label={a.label} />
                    </div>
                  );
                })}
              </div>
            )}
          </GlassCard>
        </div>
      </div>

      <GlassModal open={editOpen} onClose={() => setEditOpen(false)} title="แก้ไขข้อมูลผู้ป่วย">
        <PatientForm existing={patient} onSaved={() => setEditOpen(false)} />
      </GlassModal>
    </div>
  );
}
