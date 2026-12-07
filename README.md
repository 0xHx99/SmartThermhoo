<div align="center">

# Smart Thermo — เครื่องวัดอุณหภูมิอัจฉริยะ

เว็บแอปติดตามอุณหภูมิผู้ป่วย สำหรับโครงงานเครื่องวัดอุณหภูมิอัจฉริยะ
บันทึกค่า ติดตามแนวโน้มอาการ และให้คำแนะนำการดูแลเบื้องต้นพร้อมเบอร์ฉุกเฉิน

</div>

> ⚠️ **สถานะโปรเจกต์:** ยังไม่มีฮาร์ดแวร์จริง — การ "ยิงเครื่องวัด" จึงเป็นการจำลอง (Mock)
> แต่ข้อมูลทั้งหมดถูกบันทึกและคงอยู่หลังรีเฟรชผ่าน `localStorage`

## คุณสมบัติ

| ฟีเจอร์ | รายละเอียด |
|---|---|
| **ทะเบียนผู้ป่วย** | เพิ่ม / แก้ไข / ลบข้อมูลคนไข้ (ชื่อ, เบอร์โทร, อายุ, หมายเหตุ) |
| **รับค่าอุณหภูมิ** | ปุ่ม "ยิงเครื่องวัด (จำลอง)" ได้ค่าแบบสุ่ม หรือกรอกค่าเองทีละ 0.1 °C |
| **ประเมินอัตโนมัติ** | แปลงค่าเป็น 5 ระดับความเสี่ยง พร้อมคำแนะนำการดูแลเฉพาะระดับ |
| **แจ้งเตือนฉุกเฉิน** | ไข้สูง (≥ 38.5 °C) แสดงปุ่มโทรสายด่วนแพทย์ 1669 |
| **กราฟแนวโน้ม** | ประวัติอุณหภูมิรายคนตามเวลาจริง พร้อมเส้นอ้างอิง 37.5 / 38.5 °C |
| **Dashboard** | จำนวนผู้ป่วย, วัดวันนี้, จำนวนมีไข้, ค่าเฉลี่ย และตารางเรียงตามความเสี่ยง |
| **เช็กอุณหภูมิด่วน** | หน้าพิเศษ `/check` ใช้ได้โดยไม่ต้องสร้างโปรไฟล์ผู้ป่วย |
| **Responsive** | มือถือมี bottom tab bar, ตารางกลายเป็นการ์ด, modal เป็น bottom sheet |
| **ธีม** | Minimal โทนขาว-ฟ้า แบบ Cloudflare / Supabase Dashboard |

## หน้าจอในแอป

| เส้นทาง | หน้า | ใช้ทำอะไร |
|---|---|---|
| `/` | ผู้ป่วย | ดูรายชื่อทั้งหมด (เรียงตามความเสี่ยง) และเพิ่มผู้ป่วยใหม่ |
| `/patient/:id` | รายละเอียดผู้ป่วย | ค่าล่าสุด, กราฟ, คำแนะนำ, ประวัติ, วัด/กรอกค่าใหม่, แก้ไขข้อมูล |
| `/dashboard` | Dashboard | สถิติภาพรวมและตารางผู้ป่วยสำหรับติดตามอาการ |
| `/check` | เช็กด่วน | กรอกอุณหภูมิแล้วดูผลประเมินทันที |

## เทคโนโลยีที่ใช้

| ส่วน | เทคโนโลยี |
|---|---|
| Framework | Vite 5 + React 18 + TypeScript 5 |
| Styling | TailwindCSS 3 + CSS variables |
| Routing | React Router v6 |
| Data / State | TanStack Query v5 |
| Mock Backend | MSW v2 (Mock Service Worker) + localStorage |
| Charts | Recharts 2 |
| Icons | Lucide React |
| วันที่ | date-fns (locale ไทย) |

## สิ่งที่ต้องมีก่อนติดตั้ง

- **Node.js 18 ขึ้นไป** (แนะนำ 20 LTS) — ตรวจด้วย `node -v`
- **npm 9 ขึ้นไป** (มาพร้อม Node) — ตรวจด้วย `npm -v`
- **Git** — สำหรับ clone โปรเจกต์
- เบราว์เซอร์รุ่นใหม่ (Chrome, Edge, Firefox, Safari) ที่รองรับ Service Worker

## วิธีติดตั้งโปรเจกต์

### 1. Clone โปรเจกต์

```bash
git clone https://github.com/0xHx99/SmartThermhoo.git
cd SmartThermhoo
```

ถ้าดาวน์โหลดเป็น ZIP ให้แตกไฟล์แล้ว `cd` เข้าโฟลเดอร์ที่มี `package.json`

### 2. ติดตั้ง dependencies

```bash
npm install
```

### 3. รันโหมดพัฒนา

```bash
npm run dev
```

เปิดเบราว์เซอร์ที่ **http://localhost:5173**

ครั้งแรกจะเห็นข้อมูลตัวอย่าง 3 คน: สมชาย ใจดี, สมหญิง รักสุขภาพ, อาทิตย์ พากเพียร

### 4. ทางเลือก — ทดสอบเวอร์ชัน production

```bash
npm run build
npm run preview
```

`npm run build` จะรัน TypeScript ตรวจชนิดข้อมูลก่อน แล้วสร้างไฟล์ใน `dist/`

## คำสั่งที่ใช้บ่อย

| คำสั่ง | ทำอะไร |
|---|---|
| `npm run dev` | เปิด dev server ที่ port 5173 (hot reload) |
| `npm run build` | ตรวจ TypeScript (`tsc`) แล้ว build ไปที่ `dist/` |
| `npm run preview` | เสิร์ฟผล build จาก `dist/` เพื่อทดสอบ |
| `npx msw init public/ --save` | สร้าง/อัปเดต `public/mockServiceWorker.js` |

## เกณฑ์การประเมินอุณหภูมิ

| ช่วง (°C) | ระดับ | คำแนะนำหลัก | ปุ่มฉุกเฉิน |
|---|---|---|---|
| ต่ำกว่า 35.0 | ต่ำกว่าปกติ | วัดซ้ำใน 10 นาที, ให้ความอบอุ่น, พบแพทย์หากยังต่ำ | — |
| 35.0 – 37.4 | ปกติ | ดื่มน้ำ, พักผ่อน, ติดตามอาการ | — |
| 37.5 – 38.4 | มีไข้ต่ำ | ดื่มน้ำ, เช็ดตัว, ลดไข้, วัดซ้ำทุก 4 ชั่วโมง | — |
| 38.5 – 39.4 | มีไข้สูง | ลดไข้ทันที, เช็ดตัวทุก 30 นาที, พบแพทย์หากไม่ลดใน 24 ชั่วโมง | โทร 1669 |
| 39.5 ขึ้นไป | ไข้สูงมาก | พบแพทย์ทันที, โทร 1669, เช็ดตัวระหว่างรอ | โทร 1669 |

อุณหภูมิที่รับได้ในระบบคือ **33.0 – 42.0 °C** (ค่านอกช่วงจะถูกปฏิเสธ)

## โครงสร้างโปรเจกต์

```
SmartThermhoo/
├── public/
│   ├── _redirects               # SPA fallback สำหรับ Cloudflare Pages
│   └── mockServiceWorker.js     # worker ของ MSW (ต้อง commit ขึ้น git)
├── src/
│   ├── components/
│   │   ├── ui/                  # GlassCard, GlassButton, GlassInput, GlassBadge,
│   │   │                        # GlassModal, TemperatureGauge
│   │   ├── layout/              # Navbar, MobileTabBar, AppLayout
│   │   └── features/            # PatientForm, PatientTable, TemperatureChart,
│   │                            # AdvicePanel, ManualTempForm, StatCard,
│   │                            # SimulateReadingButton
│   ├── pages/                   # HomePage, PatientPage, DashboardPage, CheckPage
│   ├── hooks/usePatients.ts     # React Query hooks (query + mutation)
│   ├── lib/
│   │   ├── api.ts               # ตัวเรียก API ฝั่ง client
│   │   ├── temperature.ts       # ตรรกะประเมินอุณหภูมิ — แก้เกณฑ์ที่นี่
│   │   ├── utils.ts             # cn(), formatThaiDate(), timeAgo(), isValidTemp()
│   │   └── queryClient.ts       # ค่าตั้งต้นของ React Query
│   ├── mocks/
│   │   ├── seed.ts              # ข้อมูลตัวอย่างเริ่มต้น
│   │   ├── handlers.ts          # MSW handlers + localStorage backend
│   │   └── browser.ts           # setupWorker
│   ├── types/index.ts           # TypeScript types
│   ├── App.tsx                  # Route definitions
│   ├── main.tsx                 # bootstrap: start MSW แล้ว mount React
│   └── index.css                # Tailwind + design tokens
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── vite.config.ts
├── wrangler.toml
└── package.json
```

## API ที่ใช้ (Mock)

ทั้งหมดถูก intercept ด้วย MSW — เรียกผ่าน `fetch('/api/...')` ได้เหมือน API จริง

| Method | Endpoint | คำอธิบาย |
|---|---|---|
| `GET` | `/api/patients` | รายชื่อผู้ป่วยพร้อมค่าล่าสุด, ระดับความเสี่ยง, จำนวนครั้งที่วัด |
| `GET` | `/api/patients/:id` | ข้อมูลผู้ป่วยรายคน (404 ถ้าไม่พบ) |
| `POST` | `/api/patients` | สร้างผู้ป่วยใหม่ (ต้องมี `name`, `phone`) |
| `PATCH` | `/api/patients/:id` | แก้ไขข้อมูลผู้ป่วย |
| `DELETE` | `/api/patients/:id` | ลบผู้ป่วยและประวัติทั้งหมดของคนนั้น |
| `GET` | `/api/patients/:id/records` | ประวัติอุณหภูมิ เรียงจากเก่าไปใหม่ |
| `POST` | `/api/records` | บันทึกอุณหภูมิ (33–42 °C, `source: 'manual'`) |
| `POST` | `/api/devices/measure` | จำลองการยิงเครื่องวัด หน่วง 800ms สุ่ม 36.2–39.4 °C |

ตัวอย่างข้อมูลที่เก็บใน localStorage:

```json
{ "id": "R015", "patientId": "P001", "value": 38.2, "measuredAt": "2026-12-08T09:15:00.000Z", "source": "manual" }
```

## การทำงานของระบบ

```
เบราว์เซอร์
   │
   ├─ main.tsx ──► worker.start()  (MSW ลงทะเบียน Service Worker)
   │                         │
   │                         ▼
   │            handlers.ts (intercept /api/*)
   │                         │
   │                         ▼
   │              localStorage ── mock_patients
   │                           └─ mock_records
   │
   └─ React ──► React Query ──► lib/api.ts ──► fetch('/api/...') ──► MSW
```

- ถ้า MSW เริ่มไม่สำเร็จภายใน 4 วินาที แอปจะยัง mount ขึ้นจอ (กันหน้าจอดำ)
- แก้ไข/ลบข้อมูลที่มีผลกับรายการผู้ป่วยจะ `invalidateQueries` ให้ UI อัปเดตทันที

## การนำขึ้น Cloudflare Pages

1. Push โปรเจกต์ขึ้น GitHub (ต้องมี `public/mockServiceWorker.js` และ `public/_redirects` ด้วย)
2. เข้า **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**
3. เลือก repository แล้วตั้งค่า:

   | ค่า | ใส่ |
   |---|---|
   | Framework preset | `Vite` |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Environment variable | `NODE_VERSION=20` |

4. กด **Save and Deploy**

> `public/_redirects` มีเนื้อหา `/* /index.html 200` ทำให้เปิด URL ตรง เช่น `/dashboard`
> หรือกด refresh แล้วไม่เจอ 404 (จำเป็นเพราะใช้ BrowserRouter)

## แก้ปัญหาที่พบบ่อย

| อาการ | สาเหตุ / วิธีแก้ |
|---|---|
| หน้าเว็บขาวว่าง | เปิด DevTools → Console ดู error, ลอง hard refresh (Ctrl+Shift+R) |
| ข้อมูลไม่ขึ้น / API 404 | ยังไม่ได้สร้าง `public/mockServiceWorker.js` → รัน `npx msw init public/ --save` |
| Service worker ค้างหลังอัปเดต | DevTools → Application → Service Workers → Unregister แล้ว refresh |
| อยากล้างข้อมูลกลับเป็นค่าเริ่มต้น | DevTools → Application → Local Storage → ลบ `mock_patients` และ `mock_records` |
| Port 5173 ถูกใช้อยู่ | `npm run dev -- --port 5174` |
| ฟอนต์ไทยไม่สวย | ต้องต่ออินเทอร์เน็ตเพื่อโหลด Sarabun จาก Google Fonts |
| `npm install` ช้า/ค้าง | ลอง `npm install --no-audit --no-fund` หรือเปลี่ยน network |

## ต่อกับฮาร์ดแวร์จริงในอนาคต

เมื่อชิ้นงานพร้อม ให้แทนที่ handler `POST /api/devices/measure` ใน `src/mocks/handlers.ts`
ด้วยการเรียก endpoint ของอุปกรณ์ (หรือ proxy ผ่าน backend) โดยให้ตอบกลับรูปแบบเดิม:

```ts
{ id: string, patientId: string, value: number, measuredAt: string, source: 'device' }
```

ฝั่ง UI ไม่ต้องแก้ไข เพราะเรียกผ่าน `src/lib/api.ts` เดิม

## หมายเหตุทางการแพทย์

คำแนะนำในแอปเป็น **ข้อมูลเบื้องต้นเพื่อการดูแลตัวเอง** ไม่ใช่การวินิจฉัยหรือการรักษา
หากมีอาการรุนแรง ควรพบแพทย์หรือโทร **1669** ทันที
