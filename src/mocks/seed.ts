import type { Patient, TemperatureRecord } from '../types';

export const seedPatients: Patient[] = [
  { id: 'P001', name: 'สมชาย ใจดี', phone: '0812345678', age: 45, createdAt: '2026-11-01T08:00:00Z' },
  { id: 'P002', name: 'สมหญิง รักสุขภาพ', phone: '0898765432', age: 32, createdAt: '2026-11-15T10:30:00Z' },
  { id: 'P003', name: 'อาทิตย์ พากเพียร', phone: '0823456789', age: 58, createdAt: '2026-11-20T14:15:00Z' },
];

export const seedRecords: TemperatureRecord[] = [
  { id: 'R001', patientId: 'P001', value: 36.5, measuredAt: '2026-12-01T08:00:00Z', source: 'mock' },
  { id: 'R002', patientId: 'P001', value: 36.8, measuredAt: '2026-12-02T08:00:00Z', source: 'mock' },
  { id: 'R003', patientId: 'P001', value: 37.2, measuredAt: '2026-12-03T08:00:00Z', source: 'mock' },
  { id: 'R004', patientId: 'P001', value: 37.8, measuredAt: '2026-12-04T08:00:00Z', source: 'mock' },
  { id: 'R005', patientId: 'P001', value: 38.1, measuredAt: '2026-12-05T08:00:00Z', source: 'mock' },
  { id: 'R006', patientId: 'P001', value: 37.4, measuredAt: '2026-12-06T08:00:00Z', source: 'mock' },
  { id: 'R007', patientId: 'P001', value: 36.9, measuredAt: '2026-12-07T08:00:00Z', source: 'mock' },
  { id: 'R008', patientId: 'P002', value: 36.4, measuredAt: '2026-12-04T09:00:00Z', source: 'mock' },
  { id: 'R009', patientId: 'P002', value: 36.6, measuredAt: '2026-12-05T09:00:00Z', source: 'mock' },
  { id: 'R010', patientId: 'P002', value: 36.7, measuredAt: '2026-12-06T09:00:00Z', source: 'mock' },
  { id: 'R011', patientId: 'P002', value: 36.5, measuredAt: '2026-12-07T09:00:00Z', source: 'mock' },
  { id: 'R012', patientId: 'P003', value: 38.9, measuredAt: '2026-12-06T10:00:00Z', source: 'mock' },
  { id: 'R013', patientId: 'P003', value: 39.2, measuredAt: '2026-12-07T10:00:00Z', source: 'mock' },
  { id: 'R014', patientId: 'P003', value: 39.6, measuredAt: '2026-12-07T16:00:00Z', source: 'mock' },
];
