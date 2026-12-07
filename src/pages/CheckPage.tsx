import { useMemo, useState } from 'react';
import { Stethoscope } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { TemperatureGauge } from '../components/ui/TemperatureGauge';
import { AdvicePanel } from '../components/features/AdvicePanel';
import { clampTemp, isValidTemp } from '../lib/utils';

export function CheckPage() {
  const [raw, setRaw] = useState('37.0');
  const num = Number(raw);
  const valid = raw !== '' && isValidTemp(num);

  const message = useMemo(() => {
    if (raw === '') return 'กรอกอุณหภูมิเพื่อดูคำแนะนำ';
    if (!Number.isFinite(num)) return 'กรุณากรอกเป็นตัวเลข';
    if (!valid) return 'รองรับช่วง 33.0 – 42.0 °C';
    return 'ปรับค่าละเอียดได้ทีละ 0.1 °C';
  }, [raw, num, valid]);

  function step(delta: number) {
    const base = Number.isFinite(num) ? num : 37;
    setRaw(clampTemp(Math.round((base + delta) * 10) / 10).toFixed(1));
  }

  return (
    <div className="py-8 space-y-6 max-w-3xl mx-auto">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 text-[color:var(--accent)] text-xs font-medium">
          <Stethoscope size={14} />
          ประเมินอุณหภูมิเบื้องต้น
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">กรอกอุณหภูมิ แล้วดูคำแนะนำทันที</h1>
        <p className="text-slate-500 text-sm">ไม่ต้องมีโปรไฟล์ผู้ป่วย — ใช้ตรวจสอบค่าที่อ่านได้จากเครื่องวัด</p>
      </div>

      <GlassCard>
        <div className="flex flex-col sm:flex-row sm:items-end gap-4">
          <div className="flex-1">
            <label htmlFor="quick-temp" className="block text-sm font-medium text-slate-700 mb-1.5">
              อุณหภูมิร่างกาย (°C)
            </label>
            <input
              id="quick-temp"
              type="number"
              step="0.1"
              min={33}
              max={42}
              value={raw}
              onChange={(e) => setRaw(e.target.value)}
              className="w-full bg-transparent text-4xl sm:text-5xl font-semibold tabular-nums tracking-tight text-slate-900 border-b-2 border-slate-200 focus:border-[color:var(--accent)] outline-none py-1.5 transition-colors"
              placeholder="37.0"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => step(-0.1)}
              className="w-12 h-12 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 active:bg-slate-100 transition-colors text-xl text-slate-700"
              type="button"
              aria-label="ลด 0.1"
            >
              −
            </button>
            <button
              onClick={() => step(0.1)}
              className="w-12 h-12 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 active:bg-slate-100 transition-colors text-xl text-slate-700"
              type="button"
              aria-label="เพิ่ม 0.1"
            >
              +
            </button>
          </div>
        </div>
        <p className="text-xs text-slate-400 mt-3">{message}</p>
      </GlassCard>

      <div className="grid gap-4 md:grid-cols-2">
        <GlassCard>
          <h2 className="text-sm font-medium text-slate-700 mb-4">ค่าที่วัดได้</h2>
          <TemperatureGauge value={valid ? Math.round(num * 10) / 10 : undefined} />
        </GlassCard>
        <GlassCard>
          <h2 className="text-sm font-medium text-slate-700 mb-4">คำแนะนำการดูแล</h2>
          <AdvicePanel temp={valid ? Math.round(num * 10) / 10 : undefined} />
        </GlassCard>
      </div>

      <p className="text-center text-xs text-slate-400 px-4">
        ข้อมูลนี้เป็นคำแนะนำเบื้องต้นเพื่อประกอบการดูแลตัวเอง ไม่ใช่การวินิจฉัยทางการแพทย์
        หากมีอาการรุนแรงควรปรึกษาแพทย์
      </p>
    </div>
  );
}
