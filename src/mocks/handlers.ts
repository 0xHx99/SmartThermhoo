import { http, HttpResponse, delay } from 'msw';
import { seedPatients, seedRecords } from './seed';
import type { Patient, TemperatureRecord, RiskLevel, PatientWithLatest } from '../types';

const LS_PATIENTS = 'mock_patients';
const LS_RECORDS = 'mock_records';

function load<T>(key: string, fallback: T): T {
  const raw = localStorage.getItem(key);
  if (!raw) {
    localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
  }
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}
function save<T>(key: string, data: T) {
  localStorage.setItem(key, JSON.stringify(data));
}
function getPatients(): Patient[] {
  return load(LS_PATIENTS, seedPatients);
}
function getRecords(): TemperatureRecord[] {
  return load(LS_RECORDS, seedRecords);
}

function riskOf(temp?: number): RiskLevel {
  if (temp == null) return 'normal';
  if (temp < 35) return 'elevated';
  if (temp < 37.5) return 'normal';
  if (temp < 38.5) return 'fever';
  return 'high-fever';
}

function withLatest(p: Patient, records: TemperatureRecord[]): PatientWithLatest {
  const rs = records
    .filter((r) => r.patientId === p.id)
    .sort((a, b) => b.measuredAt.localeCompare(a.measuredAt));
  const latest = rs[0];
  return {
    ...p,
    latestTemp: latest?.value,
    latestMeasuredAt: latest?.measuredAt,
    risk: riskOf(latest?.value),
    recordCount: rs.length,
  };
}

function nextId(list: { id: string }[], prefix: string) {
  return `${prefix}${String(list.length + 1).padStart(3, '0')}`;
}

export const handlers = [
  http.get('/api/patients', async () => {
    await delay(200);
    const patients = getPatients();
    const records = getRecords();
    return HttpResponse.json(patients.map((p) => withLatest(p, records)));
  }),

  http.get('/api/patients/:id', async ({ params }) => {
    await delay(150);
    const p = getPatients().find((x) => x.id === params.id);
    if (!p) return new HttpResponse(null, { status: 404 });
    return HttpResponse.json(p);
  }),

  http.post('/api/patients', async ({ request }) => {
    await delay(250);
    const body = (await request.json()) as Record<string, unknown>;
    if (!body.name || !body.phone) {
      return HttpResponse.json({ message: 'name and phone are required' }, { status: 400 });
    }
    const list = getPatients();
    const patient: Patient = {
      id: nextId(list, 'P'),
      name: String(body.name),
      phone: String(body.phone),
      age: body.age != null ? Number(body.age) : undefined,
      note: body.note != null ? String(body.note) : undefined,
      createdAt: new Date().toISOString(),
    };
    save(LS_PATIENTS, [...list, patient]);
    return HttpResponse.json(patient, { status: 201 });
  }),

  http.patch('/api/patients/:id', async ({ request, params }) => {
    await delay(250);
    const body = (await request.json()) as Record<string, unknown>;
    const list = getPatients();
    const idx = list.findIndex((p) => p.id === params.id);
    if (idx === -1) return new HttpResponse(null, { status: 404 });
    const updated: Patient = {
      ...list[idx],
      name: body.name != null ? String(body.name) : list[idx].name,
      phone: body.phone != null ? String(body.phone) : list[idx].phone,
      age: body.age != null ? Number(body.age) : undefined,
      note: body.note != null ? String(body.note) : undefined,
    };
    const next = [...list];
    next[idx] = updated;
    save(LS_PATIENTS, next);
    return HttpResponse.json(updated);
  }),

  http.delete('/api/patients/:id', async ({ params }) => {
    await delay(200);
    save(LS_PATIENTS, getPatients().filter((p) => p.id !== params.id));
    save(LS_RECORDS, getRecords().filter((r) => r.patientId !== params.id));
    return new HttpResponse(null, { status: 204 });
  }),

  http.get('/api/patients/:id/records', async ({ params }) => {
    await delay(150);
    const list = getRecords()
      .filter((r) => r.patientId === params.id)
      .sort((a, b) => a.measuredAt.localeCompare(b.measuredAt));
    return HttpResponse.json(list);
  }),

  http.post('/api/records', async ({ request }) => {
    await delay(300);
    const body = (await request.json()) as Record<string, unknown>;
    const value = Number(body.value);
    if (!Number.isFinite(value) || value < 33 || value > 42) {
      return HttpResponse.json({ message: 'value must be 33-42 °C' }, { status: 400 });
    }
    if (!body.patientId) {
      return HttpResponse.json({ message: 'patientId is required' }, { status: 400 });
    }
    const list = getRecords();
    const record: TemperatureRecord = {
      id: nextId(list, 'R'),
      patientId: String(body.patientId),
      value: Math.round(value * 10) / 10,
      measuredAt: new Date().toISOString(),
      source: (body.source as TemperatureRecord['source']) ?? 'manual',
    };
    save(LS_RECORDS, [...list, record]);
    return HttpResponse.json(record, { status: 201 });
  }),

  // จำลองยิงเครื่องวัด — สุ่มค่าแบบสมจริง
  http.post('/api/devices/measure', async ({ request }) => {
    await delay(800);
    const body = (await request.json()) as { patientId: string };
    const temp = +(36.2 + Math.random() * 3.2).toFixed(1);
    const list = getRecords();
    const record: TemperatureRecord = {
      id: nextId(list, 'R'),
      patientId: body.patientId,
      value: temp,
      measuredAt: new Date().toISOString(),
      source: 'device',
    };
    save(LS_RECORDS, [...list, record]);
    return HttpResponse.json(record, { status: 201 });
  }),
];
