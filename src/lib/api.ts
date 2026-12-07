import type { TemperatureRecord, Patient, PatientWithLatest, CreatePatientInput } from '../types';

const base = '/api';

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const r = await fetch(`${base}${url}`, init);
  if (!r.ok) throw new Error(`API ${r.status}: ${url}`);
  if (r.status === 204) return undefined as T;
  return r.json() as Promise<T>;
}

export async function fetchPatients(): Promise<PatientWithLatest[]> {
  return request<PatientWithLatest[]>('/patients');
}

export async function fetchPatient(id: string): Promise<Patient> {
  return request<Patient>(`/patients/${id}`);
}

export async function fetchRecords(patientId: string): Promise<TemperatureRecord[]> {
  return request<TemperatureRecord[]>(`/patients/${patientId}/records`);
}

export async function createPatient(input: CreatePatientInput): Promise<Patient> {
  return request<Patient>('/patients', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
}

export async function measureDevice(patientId: string): Promise<TemperatureRecord> {
  return request<TemperatureRecord>('/devices/measure', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ patientId }),
  });
}

export async function addRecord(input: { patientId: string; value: number }): Promise<TemperatureRecord> {
  return request<TemperatureRecord>('/records', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
}

export async function updatePatient(id: string, input: CreatePatientInput): Promise<Patient> {
  return request<Patient>(`/patients/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
}

export async function deletePatient(id: string): Promise<void> {
  await fetch(`${base}/patients/${id}`, { method: 'DELETE' });
}
