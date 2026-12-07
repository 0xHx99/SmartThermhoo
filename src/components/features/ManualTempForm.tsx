import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { GlassButton } from '../ui/GlassButton';
import { useAddRecord } from '../../hooks/usePatients';
import { isValidTemp } from '../../lib/utils';

export function ManualTempForm({ patientId }: { patientId: string }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState<string | null>(null);
  const add = useAddRecord();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const num = Number(value);
    if (!isValidTemp(num)) {
      setError('กรุณากรอกอุณหภูมิระหว่าง 33.0 – 42.0 °C');
      return;
    }
    setError(null);
    await add.mutateAsync({ patientId, value: num });
    setValue('');
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <label htmlFor="manual-temp" className="block text-sm font-medium text-slate-700">
        กรอกค่าอุณหภูมิเอง
      </label>
      <div className="flex gap-2">
        <input
          id="manual-temp"
          type="number"
          step="0.1"
          min={33}
          max={42}
          inputMode="decimal"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="เช่น 38.2"
          className="flex-1 min-w-0 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[color:var(--accent)] focus:ring-2 focus:ring-[color:var(--accent)]/20 transition tabular-nums"
        />
        <GlassButton type="submit" variant="secondary" disabled={add.isPending || value === ''}>
          <Check size={16} />
          {add.isPending ? 'บันทึก...' : 'บันทึก'}
        </GlassButton>
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </form>
  );
}
