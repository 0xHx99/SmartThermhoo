import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  CartesianGrid,
} from 'recharts';
import type { TemperatureRecord } from '../../types';

export function TemperatureChart({ records }: { records: TemperatureRecord[] }) {
  const data = records.map((r) => ({
    time: new Date(r.measuredAt).toLocaleString('th-TH', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }),
    temp: r.value,
  }));

  if (data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-slate-400 text-sm">
        ยังไม่มีข้อมูลอุณหภูมิ
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid stroke="#eef2f7" vertical={false} />
        <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
        <YAxis domain={[35, 41]} stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: 8,
            boxShadow: '0 4px 12px rgba(15,23,42,0.08)',
            fontSize: 12,
          }}
          labelStyle={{ color: '#0f172a' }}
          formatter={(v) => [`${Number(v).toFixed(1)} °C`, 'อุณหภูมิ']}
        />
        <ReferenceLine
          y={37.5}
          stroke="#16a34a"
          strokeOpacity={0.35}
          strokeDasharray="4 4"
          label={{ value: '37.5°C', fill: '#16a34a', fontSize: 10, position: 'right' }}
        />
        <ReferenceLine
          y={38.5}
          stroke="#d97706"
          strokeOpacity={0.35}
          strokeDasharray="4 4"
          label={{ value: '38.5°C', fill: '#d97706', fontSize: 10, position: 'right' }}
        />
        <Line
          type="monotone"
          dataKey="temp"
          stroke="var(--accent)"
          strokeWidth={2}
          dot={{ r: 3, fill: '#ffffff', stroke: 'var(--accent)', strokeWidth: 2 }}
          activeDot={{ r: 5, fill: 'var(--accent)', stroke: '#ffffff', strokeWidth: 2 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
