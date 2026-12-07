import { useState, type FormEvent } from 'react';
import { GlassInput } from '../ui/GlassInput';
import { GlassButton } from '../ui/GlassButton';
import { useCreatePatient, useUpdatePatient } from '../../hooks/usePatients';
import type { Patient } from '../../types';

interface Props {
  onSaved?: () => void;
  existing?: Patient;
}

export function PatientForm({ onSaved, existing }: Props) {
  const [name, setName] = useState(existing?.name ?? '');
  const [phone, setPhone] = useState(existing?.phone ?? '');
  const [age, setAge] = useState(existing?.age != null ? String(existing.age) : '');
  const [note, setNote] = useState(existing?.note ?? '');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const create = useCreatePatient();
  const update = useUpdatePatient();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!name.trim()) next.name = 'กรุณากรอกชื่อ-นามสกุล';
    if (!phone.trim()) next.phone = 'กรุณากรอกเบอร์โทร';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const input = {
      name: name.trim(),
      phone: phone.trim(),
      age: age ? Number(age) : undefined,
      note: note.trim() || undefined,
    };
    if (existing) {
      await update.mutateAsync({ id: existing.id, input });
    } else {
      await create.mutateAsync(input);
    }
    if (!existing) {
      setName('');
      setPhone('');
      setAge('');
      setNote('');
    }
    onSaved?.();
  }

  const pending = create.isPending || update.isPending;
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <GlassInput
        label="ชื่อ-นามสกุล"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={errors.name}
        placeholder="เช่น สมชาย ใจดี"
        autoFocus
      />
      <GlassInput
        label="เบอร์โทร"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        error={errors.phone}
        placeholder="เช่น 0812345678"
        inputMode="tel"
      />
      <GlassInput
        label="อายุ (ปี)"
        type="number"
        min={0}
        max={150}
        value={age}
        onChange={(e) => setAge(e.target.value)}
        placeholder="ไม่บังคับ"
      />
      <GlassInput label="หมายเหตุ" value={note} onChange={(e) => setNote(e.target.value)} placeholder="โรคประจำตัว อาการเบื้องต้น ฯลฯ" />
      <GlassButton type="submit" disabled={pending} className="w-full">
        {pending ? 'กำลังบันทึก...' : existing ? 'บันทึกการแก้ไข' : 'บันทึกข้อมูลผู้ป่วย'}
      </GlassButton>
    </form>
  );
}
