export type RiskLevel = 'normal' | 'elevated' | 'fever' | 'high-fever';

export interface Patient {
  id: string;
  name: string;
  phone: string;
  age?: number;
  note?: string;
  createdAt: string;
}

export interface TemperatureRecord {
  id: string;
  patientId: string;
  value: number;
  measuredAt: string;
  source: 'device' | 'manual' | 'mock';
}

export interface PatientWithLatest extends Patient {
  latestTemp?: number;
  latestMeasuredAt?: string;
  risk: RiskLevel;
  recordCount: number;
}

export interface CreatePatientInput {
  name: string;
  phone: string;
  age?: number;
  note?: string;
}

export interface CreateRecordInput {
  patientId: string;
  value: number;
  source?: 'device' | 'manual' | 'mock';
}
