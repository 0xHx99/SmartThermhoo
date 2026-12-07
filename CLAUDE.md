# 🩺 Smart Thermometer Web App - Master Specification

> **สำหรับ ClaudeCode**: ไฟล์นี้เป็น spec แบบครบถ้วนสำหรับสร้างโปรเจกต์ทั้งหมด อ่านให้จบก่อนเริ่มสร้าง แล้วสร้างไฟล์ทั้งหมดตามลำดับในหัวข้อ "ลำดับการสร้าง" ด้านล่าง

---

## 🎯 ภาพรวมโปรเจกต์

เว็บแอปสำหรับโครงงาน **เครื่องวัดอุณหภูมิอัจฉริยะ** ที่รับค่าจากเครื่องวัด (ตอนนี้ยังไม่มีฮาร์ดแวร์ → ใช้ Mock Data) และแสดงผลให้ผู้ใช้ พร้อม Dashboard สำหรับติดตามผู้ป่วย

**ข้อกำหนดหลัก:**
- ❌ ไม่มีระบบ Login
- ✅ ใช้ Mock Data แต่ต้อง "ใช้งานได้จริง" (CRUD ได้, filter ได้, สถานะเปลี่ยนได้, persist ผ่าน localStorage)
- ✅ Online ผ่าน Cloudflare Pages
- ✅ ธีม UI: **Liquid Glass macOS** (แบบ macOS Sonoma/Sequoia)
- ✅ ภาษาไทยเป็นหลัก (UI text ทั้งหมดเป็นภาษาไทย)

---

## 🛠️ Tech Stack

| ส่วน | เทคโนโลยี |
|------|-----------|
| Framework | **Vite + React 18 + TypeScript** |
| Styling | **TailwindCSS 3** + Custom CSS variables |
| Routing | **React Router v6** |
| State/Data | **TanStack Query (React Query) v5** |
| Mock API | **MSW (Mock Service Worker) v2** + localStorage backend |
| Charts | **Recharts** |
| Icons | **Lucide React** |
| Date | **date-fns** (ภาษาไทย locale) |
| Deploy | **Cloudflare Pages** |

---

## 📁 โครงสร้างโปรเจกต์

```
smart-thermometer/
├── public/
│   └── mockServiceWorker.js          # MSW generated
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── vite-env.d.ts
│   ├── types/index.ts
│   ├── mocks/
│   │   ├── browser.ts
│   │   ├── handlers.ts
│   │   └── seed.ts
│   ├── lib/
│   │   ├── api.ts
│   │   ├── queryClient.ts
│   │   ├── utils.ts
│   │   └── temperature.ts
│   ├── components/
│   │   ├── ui/
│   │   │   ├── GlassCard.tsx
│   │   │   ├── GlassButton.tsx
│   │   │   ├── GlassInput.tsx
│   │   │   ├── GlassModal.tsx
│   │   │   ├── GlassBadge.tsx
│   │   │   └── TemperatureGauge.tsx
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── AppLayout.tsx
│   │   └── features/
│   │       ├── PatientForm.tsx
│   │       ├── TemperatureChart.tsx
│   │       ├── AdvicePanel.tsx
│   │       ├── PatientTable.tsx
│   │       ├── StatCard.tsx
│   │       └── SimulateReadingButton.tsx
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── PatientPage.tsx
│   │   └── DashboardPage.tsx
│   └── hooks/
│       └── usePatients.ts
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── vite.config.ts
├── package.json
├── wrangler.toml
└── README.md
```

---

## 📦 package.json

```json
{
  "name": "smart-thermometer",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@tanstack/react-query": "^5.59.0",
    "clsx": "^2.1.1",
    "date-fns": "^4.1.0",
    "lucide-react": "^0.451.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.27.0",
    "recharts": "^2.13.0",
    "tailwind-merge": "^2.5.4"
  },
  "devDependencies": {
    "@types/react": "^18.3.11",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.3.2",
    "autoprefixer": "^10.4.20",
    "msw": "^2.5.1",
    "postcss": "^8.4.47",
    "tailwindcss": "^3.4.13",
    "typescript": "^5.6.3",
    "vite": "^5.4.9"
  },
  "msw": {
    "workerDirectory": ["public"]
  }
}
```

---

## 🎨 Design System - Liquid Glass

### CSS Variables (`src/index.css`)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --glass-bg: linear-gradient(135deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04));
  --glass-border: rgba(255,255,255,0.18);
  --glass-shadow: 0 8px 32px rgba(0,0,0,0.24);
  --glass-inset: inset 0 1px 0 rgba(255,255,255,0.35);
  --glass-blur: blur(20px) saturate(180%);
  --accent-blue: #0A84FF;
  --accent-green: #30D158;
  --accent-yellow: #FFD60A;
  --accent-red: #FF453A;
  --bg-base: #0B1020;
}

html, body, #root {
  min-height: 100vh;
  color: #f5f5f7;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "Sarabun", sans-serif;
  font-feature-settings: 'kern';
  -webkit-font-smoothing: antialiased;
}

body {
  background-color: var(--bg-base);
  background-image:
    radial-gradient(ellipse at top left, #1a2352 0%, transparent 45%),
    radial-gradient(ellipse at bottom right, #2a1a4a 0%, transparent 60%);
  background-attachment: fixed;
}

.glass {
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow), var(--glass-inset);
  border-radius: 20px;
  position: relative;
  overflow: hidden;
}

.glass::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(
    600px circle at var(--mx, 50%) var(--my, 50%),
    rgba(255,255,255,0.10),
    transparent 40%
  );
  opacity: 0;
  transition: opacity 0.3s;
  pointer-events: none;
}

.glass:hover::before { opacity: 1; }

/* scrollbar */
::-webkit-scrollbar { width: 8px; height: 8px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb {
  background: rgba(255,255,255,0.15);
  border-radius: 4px;
}
```

---

## 📊 Types (`src/types/index.ts`)

```ts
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
```

---

## 🌡️ Temperature Logic (`src/lib/temperature.ts`)

```ts
import type { RiskLevel } from '../types';

export interface TempAssessment {
  level: RiskLevel;
  label: string;
  color: string;
  advice: string[];
  emergency: boolean;
}

export function assessTemperature(temp: number): TempAssessment {
  if (temp < 35.0) return {
    level: 'elevated',
    label: 'ต่ำกว่าปกติ',
    color: 'var(--accent-yellow)',
    advice: [
      'ควรวัดซ้ำอีกครั้งใน 10 นาที',
      'ห่มผ้าให้ความอบอุ่น หลีกเลี่ยงที่เย็น',
      'หากอุณหภูมิยังต่ำกว่า 35°C ควรพบแพทย์',
    ],
    emergency: false,
  };
  if (temp < 37.5) return {
    level: 'normal',
    label: 'ปกติ',
    color: 'var(--accent-green)',
    advice: [
      'อุณหภูมิร่างกายอยู่ในเกณฑ์ปกติ',
      'ดื่มน้ำให้เพียงพอ พักผ่อนอย่างน้อย 7-8 ชั่วโมง',
      'ติดตามอาการต่อเนื่องหากมีอาการผิดปกติ',
    ],
    emergency: false,
  };
  if (temp < 38.5) return {
    level: 'fever',
    label: 'มีไข้ต่ำ',
    color: 'var(--accent-yellow)',
    advice: [
      'ดื่มน้ำมาก ๆ และพักผ่อนให้เพียงพอ',
      'เช็ดตัวด้วยน้ำอุณหภูมิปกติ (ไม่ใช่น้ำเย็นจัด)',
      'รับประทานยาลดไข้ตามคำแนะนำ',
      'วัดอุณหภูมิซ้ำทุก 4 ชั่วโมง',
    ],
    emergency: false,
  };
  if (temp < 39.5) return {
    level: 'fever',
    label: 'มีไข้สูง',
    color: '#FF9F0A',
    advice: [
      'รับประทานยาลดไข้ทันที',
      'เช็ดตัวลดไข้ทุก 30 นาที',
      'ดื่มน้ำเกลือแร่หรือน้ำเปล่ามาก ๆ',
      'หากไข้ไม่ลดภายใน 24 ชั่วโมง ควรพบแพทย์',
    ],
    emergency: true,
  };
  return {
    level: 'high-fever',
    label: 'ไข้สูงมาก ⚠️',
    color: 'var(--accent-red)',
    advice: [
      '🚨 อุณหภูมิสูงมาก ควรพบแพทย์ทันที',
      'โทรสายด่วนแพทย์ 1669',
      'เช็ดตัวลดไข้ระหว่างรอความช่วยเหลือ',
      'ไม่ควรอยู่ในที่อากาศร้อนหรืออบอ้าว',
    ],
    emergency: true,
  };
}
```

---

## 🧰 Utils (`src/lib/utils.ts`)

```ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { formatDistanceToNow } from 'date-fns';
import { th } from 'date-fns/locale';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatThaiDate(iso: string) {
  return new Date(iso).toLocaleString('th-TH', {
    dateStyle: 'medium', timeStyle: 'short',
  });
}

export function timeAgo(iso: string) {
  return formatDistanceToNow(new Date(iso), { addSuffix: true, locale: th });
}
```

---

## 🔌 Mock API - Seed (`src/mocks/seed.ts`)

```ts
import type { Patient, TemperatureRecord } from '../types';

export const seedPatients: Patient[] = [
  { id: 'P001', name: 'สมชาย ใจดี',         phone: '0812345678', age: 45, createdAt: '2026-11-01T08:00:00Z' },
  { id: 'P002', name: 'สมหญิง รักสุขภาพ',   phone: '0898765432', age: 32, createdAt: '2026-11-15T10:30:00Z' },
  { id: 'P003', name: 'อาทิตย์ พากเพียร',   phone: '0823456789', age: 58, createdAt: '2026-11-20T14:15:00Z' },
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
```

---

## 🔌 Mock API - Handlers (`src/mocks/handlers.ts`)

```ts
import { http, HttpResponse, delay } from 'msw';
import { seedPatients, seedRecords } from './seed';
import type { Patient, TemperatureRecord } from '../types';

const LS_PATIENTS = 'mock_patients';
const LS_RECORDS  = 'mock_records';

function load<T>(key: string, fallback: T): T {
  const raw = localStorage.getItem(key);
  if (!raw) {
    localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
  }
  try { return JSON.parse(raw) as T; } catch { return fallback; }
}
function save<T>(key: string, data: T) {
  localStorage.setItem(key, JSON.stringify(data));
}
function getPatients(): Patient[] { return load(LS_PATIENTS, seedPatients); }
function getRecords(): TemperatureRecord[] { return load(LS_RECORDS, seedRecords); }

function riskOf(temp?: number): 'normal' | 'elevated' | 'fever' | 'high-fever' {
  if (temp == null) return 'normal';
  if (temp < 35) return 'elevated';
  if (temp < 37.5) return 'normal';
  if (temp < 39.5) return 'fever';
  return 'high-fever';
}

export const handlers = [
  http.get('/api/patients', async () => {
    await delay(200);
    const patients = getPatients();
    const records = getRecords();
    const data = patients.map(p => {
      const rs = records.filter(r => r.patientId === p.id)
        .sort((a, b) => b.measuredAt.localeCompare(a.measuredAt));
      const latest = rs[0];
      return {
        ...p,
        latestTemp: latest?.value,
        latestMeasuredAt: latest?.measuredAt,
        risk: riskOf(latest?.value),
        recordCount: rs.length,
      };
    });
    return HttpResponse.json(data);
  }),

  http.get('/api/patients/:id', async ({ params }) => {
    await delay(150);
    const p = getPatients().find(x => x.id === params.id);
    if (!p) return new HttpResponse(null, { status: 404 });
    return HttpResponse.json(p);
  }),

  http.post('/api/patients', async ({ request }) => {
    await delay(250);
    const body = await request.json() as any;
    const list = getPatients();
    const newId = `P${String(list.length + 1).padStart(3, '0')}`;
    const patient: Patient = {
      id: newId,
      name: body.name,
      phone: body.phone,
      age: body.age,
      note: body.note,
      createdAt: new Date().toISOString(),
    };
    save(LS_PATIENTS, [...list, patient]);
    return HttpResponse.json(patient, { status: 201 });
  }),

  http.delete('/api/patients/:id', async ({ params }) => {
    await delay(200);
    const pats = getPatients().filter(p => p.id !== params.id);
    const recs = getRecords().filter(r => r.patientId !== params.id);
    save(LS_PATIENTS, pats);
    save(LS_RECORDS, recs);
    return new HttpResponse(null, { status: 204 });
  }),

  http.get('/api/patients/:id/records', async ({ params }) => {
    await delay(150);
    const list = getRecords().filter(r => r.patientId === params.id)
      .sort((a, b) => a.measuredAt.localeCompare(b.measuredAt));
    return HttpResponse.json(list);
  }),

  http.post('/api/records', async ({ request }) => {
    await delay(300);
    const body = await request.json() as any;
    const list = getRecords();
    const newId = `R${String(list.length + 1).padStart(3, '0')}`;
    const record: TemperatureRecord = {
      id: newId,
      patientId: body.patientId,
      value: body.value,
      measuredAt: new Date().toISOString(),
      source: body.source ?? 'manual',
    };
    save(LS_RECORDS, [...list, record]);
    return HttpResponse.json(record, { status: 201 });
  }),

  // จำลองยิงเครื่องวัด — สุ่มค่า
  http.post('/api/devices/measure', async ({ request }) => {
    await delay(800);
    const body = await request.json() as { patientId: string };
    const temp = +(36.2 + Math.random() * 3.2).toFixed(1);
    const list = getRecords();
    const newId = `R${String(list.length + 1).padStart(3, '0')}`;
    const record: TemperatureRecord = {
      id: newId,
      patientId: body.patientId,
      value: temp,
      measuredAt: new Date().toISOString(),
      source: 'device',
    };
    save(LS_RECORDS, [...list, record]);
    return HttpResponse.json(record, { status: 201 });
  }),
];
```

---

## 🔌 Mock API - Browser (`src/mocks/browser.ts`)

```ts
import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

export const worker = setupWorker(...handlers);
```

---

## 🌐 API Client (`src/lib/api.ts`)

```ts
import type { Patient, TemperatureRecord, PatientWithLatest, CreatePatientInput } from '../types';

const base = '/api';

export async function fetchPatients(): Promise<PatientWithLatest[]> {
  const r = await fetch(`${base}/patients`);
  return r.json();
}
export async function fetchPatient(id: string): Promise<Patient> {
  const r = await fetch(`${base}/patients/${id}`);
  if (!r.ok) throw new Error('not found');
  return r.json();
}
export async function fetchRecords(patientId: string): Promise<TemperatureRecord[]> {
  const r = await fetch(`${base}/patients/${patientId}/records`);
  return r.json();
}
export async function createPatient(input: CreatePatientInput): Promise<Patient> {
  const r = await fetch(`${base}/patients`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  return r.json();
}
export async function measureDevice(patientId: string): Promise<TemperatureRecord> {
  const r = await fetch(`${base}/devices/measure`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ patientId }),
  });
  return r.json();
}
export async function addRecord(input: { patientId: string; value: number }): Promise<TemperatureRecord> {
  const r = await fetch(`${base}/records`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  return r.json();
}
export async function deletePatient(id: string): Promise<void> {
  await fetch(`${base}/patients/${id}`, { method: 'DELETE' });
}
```

---

## ⚛️ React Query Setup (`src/lib/queryClient.ts`)

```ts
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});
```

---

## 🪝 Hooks (`src/hooks/usePatients.ts`)

```ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as api from '../lib/api';

export function usePatients() {
  return useQuery({ queryKey: ['patients'], queryFn: api.fetchPatients });
}
export function usePatient(id: string) {
  return useQuery({ queryKey: ['patient', id], queryFn: () => api.fetchPatient(id), enabled: !!id });
}
export function useRecords(patientId: string) {
  return useQuery({ queryKey: ['records', patientId], queryFn: () => api.fetchRecords(patientId), enabled: !!patientId });
}
export function useCreatePatient() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.createPatient,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['patients'] }),
  });
}
export function useMeasureDevice() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.measureDevice,
    onSuccess: (rec) => {
      qc.invalidateQueries({ queryKey: ['records', rec.patientId] });
      qc.invalidateQueries({ queryKey: ['patient', rec.patientId] });
      qc.invalidateQueries({ queryKey: ['patients'] });
    },
  });
}
export function useAddRecord() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.addRecord,
    onSuccess: (rec) => {
      qc.invalidateQueries({ queryKey: ['records', rec.patientId] });
      qc.invalidateQueries({ queryKey: ['patients'] });
    },
  });
}
export function useDeletePatient() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.deletePatient,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['patients'] }),
  });
}
```

---

## 🧩 UI Components

### `src/components/ui/GlassCard.tsx`

```tsx
import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

interface Props extends HTMLAttributes<HTMLDivElement> {
  spotlight?: boolean;
}

export const GlassCard = forwardRef<HTMLDivElement, Props>(
  ({ className, spotlight = true, onPointerMove, ...props }, ref) => {
    return (
      <div
        ref={ref}
        onPointerMove={(e) => {
          if (spotlight) {
            const rect = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
            e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
          }
          onPointerMove?.(e);
        }}
        className={cn('glass p-6', className)}
        {...props}
      />
    );
  }
);
GlassCard.displayName = 'GlassCard';
```

### `src/components/ui/GlassButton.tsx`

```tsx
import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variantStyles: Record<Variant, string> = {
  primary:   'bg-[color:var(--accent-blue)]/90 hover:bg-[color:var(--accent-blue)] text-white shadow-lg shadow-blue-500/20',
  secondary: 'glass text-white hover:bg-white/10',
  danger:    'bg-[color:var(--accent-red)]/90 hover:bg-[color:var(--accent-red)] text-white shadow-lg shadow-red-500/20',
  ghost:     'text-white/80 hover:text-white hover:bg-white/5',
};
const sizeStyles: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm rounded-lg',
  md: 'px-4 py-2 text-[15px] rounded-xl',
  lg: 'px-6 py-3 text-base rounded-2xl',
};

export const GlassButton = forwardRef<HTMLButtonElement, Props>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    />
  )
);
GlassButton.displayName = 'GlassButton';
```

### `src/components/ui/GlassInput.tsx`

```tsx
import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const GlassInput = forwardRef<HTMLInputElement, Props>(
  ({ label, className, id, ...props }, ref) => {
    const inputId = id ?? label.replace(/\s+/g, '-').toLowerCase();
    return (
      <div className="space-y-1.5">
        <label htmlFor={inputId} className="block text-sm font-medium text-white/80">
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'w-full rounded-xl bg-white/5 border border-white/15 px-3.5 py-2.5 text-white placeholder:text-white/30',
            'focus:outline-none focus:border-[color:var(--accent-blue)] focus:ring-2 focus:ring-[color:var(--accent-blue)]/30 transition',
            className
          )}
          {...props}
        />
      </div>
    );
  }
);
GlassInput.displayName = 'GlassInput';
```

### `src/components/ui/GlassBadge.tsx`

```tsx
import { cn } from '../../lib/utils';
import type { RiskLevel } from '../../types';

const colors: Record<RiskLevel, string> = {
  normal:       'bg-green-500/20 text-green-300 border-green-400/30',
  elevated:     'bg-yellow-500/20 text-yellow-300 border-yellow-400/30',
  fever:        'bg-orange-500/20 text-orange-300 border-orange-400/30',
  'high-fever': 'bg-red-500/20 text-red-300 border-red-400/30',
};
const labels: Record<RiskLevel, string> = {
  normal:       'ปกติ',
  elevated:     'ต่ำกว่าปกติ',
  fever:        'มีไข้',
  'high-fever': 'ไข้สูงมาก',
};

export function GlassBadge({ level, className }: { level: RiskLevel; className?: string }) {
  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border', colors[level], className)}>
      {labels[level]}
    </span>
  );
}
```

### `src/components/ui/GlassModal.tsx`

```tsx
import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { GlassCard } from './GlassCard';

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export function GlassModal({ open, onClose, title, children }: Props) {
  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (open) document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in"
      onClick={onClose}
    >
      <GlassCard
        className="w-full max-w-lg animate-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-semibold">{title}</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 transition"
            aria-label="ปิด"
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </GlassCard>
    </div>
  );
}
```

### `src/components/ui/TemperatureGauge.tsx`

```tsx
import { assessTemperature } from '../../lib/temperature';

export function TemperatureGauge({ value }: { value?: number }) {
  if (value == null) {
    return (
      <div className="text-center py-6">
        <div className="text-5xl font-bold text-white/30">—</div>
        <div className="text-sm text-white/50 mt-2">ยังไม่มีข้อมูล</div>
      </div>
    );
  }
  const assessment = assessTemperature(value);
  const pct = Math.max(0, Math.min(100, ((value - 34) / (41 - 34)) * 100));

  return (
    <div className="space-y-4">
      <div className="text-center">
        <div className="text-6xl font-bold tabular-nums" style={{ color: assessment.color }}>
          {value.toFixed(1)}
        </div>
        <div className="text-lg text-white/70 mt-1">°C</div>
        <div className="text-sm font-medium mt-2" style={{ color: assessment.color }}>
          {assessment.label}
        </div>
      </div>
      <div className="relative h-2 rounded-full bg-white/10 overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, background: assessment.color }}
        />
      </div>
      <div className="flex justify-between text-xs text-white/40">
        <span>34°C</span>
        <span>37.5°C</span>
        <span>41°C</span>
      </div>
    </div>
  );
}
```

---

## 🧱 Layout Components

### `src/components/layout/Navbar.tsx`

```tsx
import { Link, NavLink } from 'react-router-dom';
import { Activity, LayoutDashboard, Users } from 'lucide-react';
import { cn } from '../../lib/utils';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-40 px-4 py-3">
      <div className="glass flex items-center justify-between px-5 py-3 max-w-6xl mx-auto">
        <Link to="/" className="flex items-center gap-2 font-semibold text-lg">
          <Activity size={22} className="text-[color:var(--accent-blue)]" />
          <span>Smart Thermo</span>
        </Link>
        <div className="flex items-center gap-1">
          {[
            { to: '/', label: 'ผู้ป่วย', icon: Users },
            { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
          ].map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition',
                  isActive ? 'bg-white/15 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
                )
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
```

### `src/components/layout/AppLayout.tsx`

```tsx
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';

export function AppLayout() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 pb-12">
        <Outlet />
      </main>
    </div>
  );
}
```

---

## ✨ Feature Components

### `src/components/features/StatCard.tsx`

```tsx
import type { LucideIcon } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';

interface Props {
  label: string;
  value: string | number;
  icon: LucideIcon;
  accent?: string;
}

export function StatCard({ label, value, icon: Icon, accent = 'var(--accent-blue)' }: Props) {
  return (
    <GlassCard className="flex items-center gap-4">
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: `${accent}22`, color: accent }}
      >
        <Icon size={24} />
      </div>
      <div className="min-w-0">
        <div className="text-sm text-white/60">{label}</div>
        <div className="text-2xl font-bold tabular-nums">{value}</div>
      </div>
    </GlassCard>
  );
}
```

### `src/components/features/PatientForm.tsx`

```tsx
import { useState, type FormEvent } from 'react';
import { GlassInput } from '../ui/GlassInput';
import { GlassButton } from '../ui/GlassButton';
import { useCreatePatient } from '../../hooks/usePatients';

interface Props {
  onCreated?: () => void;
}

export function PatientForm({ onCreated }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [note, setNote] = useState('');
  const create = useCreatePatient();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    await create.mutateAsync({
      name: name.trim(),
      phone: phone.trim(),
      age: age ? Number(age) : undefined,
      note: note.trim() || undefined,
    });
    setName(''); setPhone(''); setAge(''); setNote('');
    onCreated?.();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <GlassInput label="ชื่อ-นามสกุล" value={name} onChange={e => setName(e.target.value)} required />
      <GlassInput label="เบอร์โทร" value={phone} onChange={e => setPhone(e.target.value)} required />
      <GlassInput label="อายุ (ปี)" type="number" value={age} onChange={e => setAge(e.target.value)} />
      <GlassInput label="หมายเหตุ" value={note} onChange={e => setNote(e.target.value)} />
      <GlassButton type="submit" disabled={create.isPending} className="w-full">
        {create.isPending ? 'กำลังบันทึก...' : 'บันทึกข้อมูลผู้ป่วย'}
      </GlassButton>
    </form>
  );
}
```

### `src/components/features/TemperatureChart.tsx`

```tsx
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine, CartesianGrid } from 'recharts';
import type { TemperatureRecord } from '../../types';

export function TemperatureChart({ records }: { records: TemperatureRecord[] }) {
  const data = records.map(r => ({
    time: new Date(r.measuredAt).toLocaleString('th-TH', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
    temp: r.value,
  }));

  if (data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-white/40 text-sm">
        ยังไม่มีข้อมูลอุณหภูมิ
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
        <XAxis dataKey="time" stroke="rgba(255,255,255,0.5)" fontSize={11} tickLine={false} axisLine={false} />
        <YAxis domain={[35, 41]} stroke="rgba(255,255,255,0.5)" fontSize={11} tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{
            background: 'rgba(20,25,45,0.9)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 12,
            backdropFilter: 'blur(10px)',
          }}
          labelStyle={{ color: '#fff' }}
          formatter={(v: number) => [`${v.toFixed(1)} °C`, 'อุณหภูมิ']}
        />
        <ReferenceLine y={37.5} stroke="rgba(48,209,88,0.5)" strokeDasharray="4 4" label={{ value: '37.5°C', fill: 'rgba(48,209,88,0.8)', fontSize: 10, position: 'right' }} />
        <ReferenceLine y={38.5} stroke="rgba(255,214,10,0.5)" strokeDasharray="4 4" label={{ value: '38.5°C', fill: 'rgba(255,214,10,0.8)', fontSize: 10, position: 'right' }} />
        <Line
          type="monotone"
          dataKey="temp"
          stroke="var(--accent-blue)"
          strokeWidth={2.5}
          dot={{ r: 4, fill: 'var(--accent-blue)', strokeWidth: 0 }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
```

### `src/components/features/AdvicePanel.tsx`

```tsx
import { Phone, AlertTriangle } from 'lucide-react';
import { assessTemperature } from '../../lib/temperature';

export function AdvicePanel({ temp }: { temp?: number }) {
  if (temp == null) {
    return <p className="text-white/50 text-sm">ยังไม่มีข้อมูลอุณหภูมิสำหรับประเมิน</p>;
  }
  const a = assessTemperature(temp);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        {a.emergency && <AlertTriangle size={22} style={{ color: a.color }} />}
        <div>
          <div className="text-sm text-white/60">การประเมิน</div>
          <div className="text-lg font-semibold" style={{ color: a.color }}>{a.label}</div>
        </div>
      </div>

      <ul className="space-y-2">
        {a.advice.map((item, i) => (
          <li key={i} className="flex gap-2 text-sm text-white/80">
            <span className="text-white/40">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {a.emergency && (
        <a
          href="tel:1669"
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-red-500/90 hover:bg-red-500 text-white font-medium transition"
        >
          <Phone size={18} />
          โทรสายด่วนแพทย์ 1669
        </a>
      )}
    </div>
  );
}
```

### `src/components/features/SimulateReadingButton.tsx`

```tsx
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
      {measure.isPending ? 'กำลังวัดอุณหภูมิ...' : 'ยิงเครื่องวัด'}
    </GlassButton>
  );
}
```

### `src/components/features/PatientTable.tsx`

```tsx
import { Link } from 'react-router-dom';
import { Trash2, ChevronRight } from 'lucide-react';
import { GlassBadge } from '../ui/GlassBadge';
import { useDeletePatient } from '../../hooks/usePatients';
import { timeAgo, formatThaiDate } from '../../lib/utils';
import type { PatientWithLatest } from '../../types';

export function PatientTable({ patients }: { patients: PatientWithLatest[] }) {
  const del = useDeletePatient();

  if (patients.length === 0) {
    return <p className="text-center text-white/50 py-8">ไม่พบข้อมูลผู้ป่วย</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-white/50 border-b border-white/10">
            <th className="text-left py-3 px-2 font-medium">ชื่อ</th>
            <th className="text-left py-3 px-2 font-medium">เบอร์โทร</th>
            <th className="text-right py-3 px-2 font-medium">อุณหภูมิล่าสุด</th>
            <th className="text-center py-3 px-2 font-medium">สถานะ</th>
            <th className="text-left py-3 px-2 font-medium">วัดเมื่อ</th>
            <th className="text-right py-3 px-2 font-medium">การกระทำ</th>
          </tr>
        </thead>
        <tbody>
          {patients.map(p => (
            <tr key={p.id} className="border-b border-white/5 hover:bg-white/5 transition">
              <td className="py-3 px-2 font-medium">{p.name}</td>
              <td className="py-3 px-2 text-white/70">{p.phone}</td>
              <td className="py-3 px-2 text-right tabular-nums">
                {p.latestTemp != null ? `${p.latestTemp.toFixed(1)} °C` : '—'}
              </td>
              <td className="py-3 px-2 text-center"><GlassBadge level={p.risk} /></td>
              <td className="py-3 px-2 text-white/60 text-xs">
                {p.latestMeasuredAt ? timeAgo(p.latestMeasuredAt) : '—'}
              </td>
              <td className="py-3 px-2 text-right">
                <div className="flex items-center justify-end gap-1">
                  <Link to={`/patient/${p.id}`} className="p-2 rounded-lg hover:bg-white/10 transition" title="ดูรายละเอียด">
                    <ChevronRight size={16} />
                  </Link>
                  <button
                    onClick={() => { if (confirm(`ลบข้อมูล ${p.name}?`)) del.mutate(p.id); }}
                    className="p-2 rounded-lg hover:bg-red-500/20 text-red-400 transition"
                    title="ลบ"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

---

## 📄 Pages

### `src/pages/HomePage.tsx`

```tsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, LayoutDashboard, ChevronRight } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { GlassButton } from '../components/ui/GlassButton';
import { GlassModal } from '../components/ui/GlassModal';
import { GlassBadge } from '../components/ui/GlassBadge';
import { PatientForm } from '../components/features/PatientForm';
import { usePatients } from '../hooks/usePatients';
import { timeAgo } from '../lib/utils';

const riskOrder = { 'high-fever': 0, fever: 1, elevated: 2, normal: 3 } as const;

export function HomePage() {
  const [openModal, setOpenModal] = useState(false);
  const { data = [], isLoading } = usePatients();

  const sorted = [...data].sort((a, b) => riskOrder[a.risk] - riskOrder[b.risk]);

  return (
    <div className="py-6 space-y-8">
      {/* Hero */}
      <div className="text-center space-y-3 py-6">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          เครื่องวัดอุณหภูมิ<span className="text-[color:var(--accent-blue)]">อัจฉริยะ</span>
        </h1>
        <p className="text-white/60 max-w-xl mx-auto">
          ติดตามอุณหภูมิร่างกาย พร้อมคำแนะนำการดูแลตัวเองเบื้องต้น
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <GlassButton onClick={() => setOpenModal(true)} size="lg">
            <Plus size={20} /> สร้างโปรไฟล์ผู้ป่วยใหม่
          </GlassButton>
          <Link to="/dashboard">
            <GlassButton variant="secondary" size="lg">
              <LayoutDashboard size={20} /> ดู Dashboard
            </GlassButton>
          </Link>
        </div>
      </div>

      {/* Patient list */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">ผู้ป่วยทั้งหมด</h2>
        {isLoading ? (
          <div className="grid gap-4 md:grid-cols-2">
            {[1, 2].map(i => <GlassCard key={i} className="h-28 animate-pulse" />)}
          </div>
        ) : sorted.length === 0 ? (
          <GlassCard className="text-center py-12">
            <p className="text-white/60">ยังไม่มีผู้ป่วย</p>
            <GlassButton onClick={() => setOpenModal(true)} className="mt-4">
              <Plus size={18} /> เพิ่มผู้ป่วยรายแรก
            </GlassButton>
          </GlassCard>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {sorted.map(p => (
              <Link key={p.id} to={`/patient/${p.id}`}>
                <GlassCard className="hover:bg-white/[0.08] transition cursor-pointer h-full">
                  <div className="flex items-start justify-between">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold truncate">{p.name}</h3>
                        <GlassBadge level={p.risk} />
                      </div>
                      <p className="text-sm text-white/60">{p.phone}</p>
                      <p className="text-xs text-white/40 mt-2">
                        {p.latestMeasuredAt ? `วัดล่าสุด ${timeAgo(p.latestMeasuredAt)}` : 'ยังไม่มีข้อมูล'}
                      </p>
                    </div>
                    <div className="text-right shrink-0 ml-4">
                      <div className="text-3xl font-bold tabular-nums">
                        {p.latestTemp != null ? p.latestTemp.toFixed(1) : '—'}
                      </div>
                      <div className="text-xs text-white/40">°C</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-end mt-3 text-sm text-white/50">
                    <span>ดูรายละเอียด</span>
                    <ChevronRight size={16} />
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
        )}
      </div>

      <GlassModal open={openModal} onClose={() => setOpenModal(false)} title="สร้างโปรไฟล์ผู้ป่วย">
        <PatientForm onCreated={() => setOpenModal(false)} />
      </GlassModal>
    </div>
  );
}
```

### `src/pages/PatientPage.tsx`

```tsx
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Phone } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { GlassButton } from '../components/ui/GlassButton';
import { GlassBadge } from '../components/ui/GlassBadge';
import { TemperatureGauge } from '../components/ui/TemperatureGauge';
import { TemperatureChart } from '../components/features/TemperatureChart';
import { AdvicePanel } from '../components/features/AdvicePanel';
import { SimulateReadingButton } from '../components/features/SimulateReadingButton';
import { usePatient, useRecords } from '../hooks/usePatients';
import { assessTemperature } from '../lib/temperature';
import { formatThaiDate } from '../lib/utils';

export function PatientPage() {
  const { id = '' } = useParams();
  const { data: patient, isLoading: pLoading } = usePatient(id);
  const { data: records = [], isLoading: rLoading } = useRecords(id);

  if (pLoading) return <div className="py-12 text-center text-white/60">กำลังโหลด...</div>;
  if (!patient) return <div className="py-12 text-center">ไม่พบผู้ป่วย</div>;

  const sorted = [...records].sort((a, b) => b.measuredAt.localeCompare(a.measuredAt));
  const latest = sorted[0];

  return (
    <div className="py-6 space-y-6">
      <Link to="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition">
        <ArrowLeft size={18} /> กลับ
      </Link>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-6 lg:col-span-1">
          <GlassCard>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-semibold">{patient.name}</h2>
              {latest && <GlassBadge level={assessTemperature(latest.value).level} />}
            </div>
            {patient.age && <p className="text-sm text-white/60">อายุ {patient.age} ปี</p>}
            <p className="text-sm text-white/60 mt-1">โทร {patient.phone}</p>
            {patient.note && <p className="text-sm text-white/50 mt-2 italic">"{patient.note}"</p>}
            <a href={`tel:${patient.phone}`} className="block mt-4">
              <GlassButton variant="secondary" className="w-full">
                <Phone size={18} /> โทรหาผู้ป่วย
              </GlassButton>
            </a>
          </GlassCard>

          <GlassCard>
            <TemperatureGauge value={latest?.value} />
            <div className="mt-6">
              <SimulateReadingButton patientId={patient.id} />
            </div>
          </GlassCard>
        </div>

        {/* Right column */}
        <div className="space-y-6 lg:col-span-2">
          <GlassCard>
            <h3 className="text-lg font-semibold mb-4">กราฟอุณหภูมิ</h3>
            {rLoading ? (
              <div className="h-64 animate-pulse bg-white/5 rounded-xl" />
            ) : (
              <TemperatureChart records={records} />
            )}
          </GlassCard>

          <GlassCard>
            <h3 className="text-lg font-semibold mb-4">คำแนะนำการดูแล</h3>
            <AdvicePanel temp={latest?.value} />
          </GlassCard>

          <GlassCard>
            <h3 className="text-lg font-semibold mb-4">ประวัติการวัด</h3>
            {sorted.length === 0 ? (
              <p className="text-white/50 text-sm">ยังไม่มีประวัติ</p>
            ) : (
              <div className="space-y-2">
                {sorted.map(r => {
                  const a = assessTemperature(r.value);
                  return (
                    <div key={r.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                      <div>
                        <div className="font-medium tabular-nums" style={{ color: a.color }}>
                          {r.value.toFixed(1)} °C
                        </div>
                        <div className="text-xs text-white/50">{formatThaiDate(r.measuredAt)}</div>
                      </div>
                      <GlassBadge level={a.level} />
                    </div>
                  );
                })}
              </div>
            )}
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
```

### `src/pages/DashboardPage.tsx`

```tsx
import { Users, Activity, AlertTriangle, Thermometer } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { StatCard } from '../components/features/StatCard';
import { PatientTable } from '../components/features/PatientTable';
import { usePatients } from '../hooks/usePatients';

export function DashboardPage() {
  const { data = [], isLoading } = usePatients();

  const total = data.length;
  const feverCount = data.filter(p => p.risk === 'fever' || p.risk === 'high-fever').length;
  const today = new Date().toDateString();
  const measuredToday = data.filter(p => p.latestMeasuredAt && new Date(p.latestMeasuredAt).toDateString() === today).length;
  const avg = data.filter(p => p.latestTemp != null);
  const avgTemp = avg.length ? (avg.reduce((s, p) => s + (p.latestTemp ?? 0), 0) / avg.length).toFixed(1) : '—';

  return (
    <div className="py-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-white/60 text-sm mt-1">ภาพรวมผู้ป่วยและการติดตามอาการ</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="ผู้ป่วยทั้งหมด" value={total} icon={Users} />
        <StatCard label="วัดวันนี้" value={measuredToday} icon={Activity} accent="var(--accent-green)" />
        <StatCard label="มีไข้" value={feverCount} icon={AlertTriangle} accent="var(--accent-red)" />
        <StatCard label="อุณหภูมิเฉลี่ย" value={`${avgTemp}°C`} icon={Thermometer} accent="var(--accent-yellow)" />
      </div>

      <GlassCard>
        <h2 className="text-lg font-semibold mb-4">รายชื่อผู้ป่วย</h2>
        {isLoading ? (
          <div className="h-32 animate-pulse bg-white/5 rounded-xl" />
        ) : (
          <PatientTable patients={data} />
        )}
      </GlassCard>
    </div>
  );
}
```

---

## 🚀 App Root

### `src/App.tsx`

```tsx
import { Routes, Route } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { HomePage } from './pages/HomePage';
import { PatientPage } from './pages/PatientPage';
import { DashboardPage } from './pages/DashboardPage';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/patient/:id" element={<PatientPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Route>
    </Routes>
  );
}
```

### `src/main.tsx`

```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import App from './App';
import { queryClient } from './lib/queryClient';
import './index.css';

async function bootstrap() {
  const { worker } = await import('./mocks/browser');
  await worker.start({ onUnhandledRequest: 'bypass' });

  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <BrowserRouter>
        <QueryClientProvider client={queryClient}>
          <App />
        </QueryClientProvider>
      </BrowserRouter>
    </React.StrictMode>
  );
}

bootstrap();
```

---

## ⚙️ Config Files

### `vite.config.ts`

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
});
```

### `tailwind.config.js`

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: {} },
  plugins: [],
};
```

### `postcss.config.js`

```js
export default {
  plugins: { tailwindcss: {}, autoprefixer: {} },
};
```

### `index.html`

```html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#0B1020" />
    <title>Smart Thermometer</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@400;500;600;700&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### `wrangler.toml`

```toml
name = "smart-thermometer"
compatibility_date = "2026-12-01"
pages_build_output_dir = "dist"
```

---

## 🎯 ลำดับการสร้าง (สำหรับ ClaudeCode)

**ทำตามลำดับนี้เท่านั้น:**

1. **Init project**: `npm create vite@latest . -- --template react-ts`
2. **Install deps**: รัน `npm install` ตามรายการใน `package.json` ด้านบน
3. **Setup config**: `vite.config.ts`, `tailwind.config.js`, `postcss.config.js`, `index.html`
4. **index.css**: ใส่ Tailwind directives + CSS variables + `.glass` class
5. **Types**: `src/types/index.ts`
6. **Lib**: `utils.ts`, `temperature.ts`, `api.ts`, `queryClient.ts`
7. **MSW**:
   - สร้าง `seed.ts`, `handlers.ts`, `browser.ts`
   - **รัน `npx msw init public/ --save`** (สำคัญมาก!)
8. **UI Components** (ตามลำดับ): GlassCard → GlassButton → GlassInput → GlassBadge → GlassModal → TemperatureGauge
9. **Layout**: Navbar → AppLayout
10. **Hooks**: `usePatients.ts`
11. **Feature Components**: StatCard → PatientForm → TemperatureChart → AdvicePanel → SimulateReadingButton → PatientTable
12. **Pages**: HomePage → PatientPage → DashboardPage
13. **App.tsx** + **main.tsx**
14. **wrangler.toml** + **README.md**
15. **ทดสอบ**: `npm run dev` → ทดสอบ flow ทั้งหมดตาม Acceptance Criteria

---

## ✅ Acceptance Criteria

หลังสร้างเสร็จ ต้องทดสอบได้ว่า:

- [ ] `npm run dev` เปิดได้ ไม่มี error ใน console
- [ ] หน้า `/` แสดงรายชื่อผู้ป่วย 3 คนจาก seed (สมชาย / สมหญิง / อาทิตย์)
- [ ] สร้างผู้ป่วยใหม่ได้ → ปรากฏในรายการทันที (persist หลัง reload)
- [ ] คลิกเข้าหน้าผู้ป่วย → เห็นกราฟประวัติ + ค่าล่าสุด + คำแนะนำ
- [ ] กด "ยิงเครื่องวัด" → loading ~800ms → ค่าใหม่ปรากฏในกราฟและตาราง (สุ่ม 36.2–39.4)
- [ ] คำแนะนำเปลี่ยนตามระดับอุณหภูมิ (ทดสอบด้วย 37.0 / 38.0 / 39.0 / 39.8)
- [ ] ถ้าอุณหภูมิ ≥ 39.5 → แสดงปุ่มโทร 1669 สีแดง
- [ ] หน้า `/dashboard` แสดงสถิติถูกต้องตามข้อมูลจริง
- [ ] reload แล้วข้อมูลยังอยู่ (localStorage persistence)
- [ ] ธีม Liquid Glass: มี backdrop blur, gradient bg, spotlight on hover
- [ ] responsive: mobile → 1 คอลัมน์, desktop → 2 คอลัมน์
- [ ] `npm run build` ผ่าน และ `npm run preview` ทำงานได้

---

## 🚀 Deployment (Cloudflare Pages)

**ขั้นตอน (เขียนใน README.md):**
1. Push โปรเจกต์ขึ้น GitHub
2. เข้า Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git
3. ตั้งค่า:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version: **20** (ตั้งใน environment variables: `NODE_VERSION=20`)
4. Deploy 🎉
5. **สำคัญ**: ต้อง commit `public/mockServiceWorker.js` ขึ้น git ด้วย ไม่งั้น MSW จะไม่ทำงานบน production

---

## 🎨 UI Polish Checklist

- ใช้ **font weight 500-600** กับหัวข้อ, 400 กับ content
- **Spacing**: `gap-4`, `gap-6` ให้โปร่งเหมือน macOS
- **Transition**: `transition-all duration-200` กับ interactive elements
- **Icon**: `lucide-react` ขนาด 18-20px ในปุ่ม, 24px ใน header
- **Empty state**: แสดง GlassCard กลางจอพร้อมปุ่มสร้าง
- **Loading**: ใช้ `animate-pulse` กับ glass card เปล่า
- **Error**: แสดง banner สีแดงด้านบนถ้า fetch fail
- **ภาษาไทย**: ใช้ฟอนต์ Sarabun (โหลดจาก Google Fonts ใน `index.html`)

---

**จบ spec** — เริ่มสร้างได้ทันทีตามลำดับในหัวข้อ "ลำดับการสร้าง"