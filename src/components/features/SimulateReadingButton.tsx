import { Thermometer } from 'lucide-react';
import { GlassButton } from '../ui/GlassButton';
import { useMeasureDevice } from '../../hooks/usePatients';

export function SimulateReadingButton({ patientId }: { patientId: string }) {
  const measure = useMeasureDevice();
  return (
    <GlassButton
      onClick={() => measure.mutate(patientId)}
      disabled={measure.isPending}
      className="w-full"
      size="lg"
    >
      <Thermometer size={20} className={measure.isPending ? 'animate-pulse' : ''} />
      {measure.isPending ? 'กำลังวัดอุณหภูมิ...' : 'ยิงเครื่องวัด (จำลอง)'}
    </GlassButton>
  );
}
