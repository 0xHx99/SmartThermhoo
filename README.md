# 🩺 Smart Thermometer — เครื่องวัดอุณหภูมิอัจฉริยะ

เว็บแอปสำหรับโครงงานเครื่องวัดอุณหภูมิอัจฉริยะ ใช้บันทึกอุณหภูมิคนไข้ ติดตามแนวโน้มอาการ
และแสดงคำแนะนำการดูแลเบื้องต้นพร้อมเบอร์ติดต่อแพทย์ฉุกเฉิน (1669)

> ⚠️ ตอนนี้ยังไม่มีฮาร์ดแวร์ — ค่า "ยิงเครื่องวัด" เป็นการจำลอง (Mock) แต่ทุกข้อมูลถูกบันทึกและคงอยู่หลังรีเฟรชผ่าน localStorage

## คุณสมบัติ

- **ทะเบียนผู้ป่วย** — เพิ่ม / แก้ไข / ลบข้อมูลคนไข้ (ชื่อ, เบอร์โทร, อายุ, หมายเหตุ)
- **กรอก/รับค่าอุณหภูมิ** — ปุ่ม "ยิงเครื่องวัด (จำลอง)" หรือพิมพ์ค่าเอง (0.1 °C)
- **ประเมินตามเกณฑ์** — <35 / 35–37.4 / 37.5–38.4 / 38.5–39.4 / ≥39.5 °C พร้อมคำแนะนำเฉพาะระดับ
- **แจ้งเตือนฉุกเฉิน** — อุณหภูมิ ≥ 38.5 °C แสดงปุ่มโทร 1669
- **กราฟแนวโน้ม** — ประวัติอุณหภูมิรายคน ตามเวลาจริง
- **Dashboard** — จำนวนผู้ป่วย, วัดวันนี้, จำนวนมีไข้, ค่าเฉลี่ย, ตารางเรียงตามความเสี่ยง
- **เช็กด่วน** (`/check`) — กรอกอุณหภูมิแล้วดูคำแนะนำทันทีโดยไม่ต้องมีโปรไฟล์
- **ธีม Minimal (Cloudflare / Supabase style)** — พื้นขาว-ฟ้า การ์ดขอบบาง เงาเบา ตัวอักษรเข้ม อ่านง่าย, responsive

## เทคโนโลยี

Vite + React 18 + TypeScript · TailwindCSS 3 · React Router v6 · TanStack Query v5
· MSW v2 (Mock API + localStorage) · Recharts · Lucide React · date-fns (th locale)

## เริ่มใช้งาน

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + build ไปที่ dist/
npm run preview  # ดูผล build
```

เข้าใช้งานครั้งแรกจะเห็นข้อมูลตัวอย่าง 3 คน (สมชาย / สมหญิง / อาทิตย์)
หากต้องการรีเซ็ตข้อมูล ให้ลบ `mock_patients` และ `mock_records` ใน localStorage (DevTools → Application)

## เกณฑ์การประเมินอุณหภูมิ

| ช่วง (°C) | ระดับ | การแจ้งเตือน |
|---|---|---|
| < 35.0 | ต่ำกว่าปกติ | แนะนำวัดซ้ำ / พบแพทย์หากยังต่ำ |
| 35.0 – 37.4 | ปกติ | คำแนะนำทั่วไป |
| 37.5 – 38.4 | มีไข้ต่ำ | ลดไข้ / วัดซ้ำ |
| 38.5 – 39.4 | มีไข้สูง | แสดงปุ่มโทร 1669 |
| ≥ 39.5 | ไข้สูงมาก | แสดงปุ่มโทร 1669 |

คำแนะนำเป็นข้อมูลเบื้องต้น ไม่ใช่การวินิจฉัยทางการแพทย์

## Deploy ขึ้น Cloudflare Pages

1. Push โปรเจกต์ขึ้น GitHub
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
3. ตั้งค่า:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable: `NODE_VERSION=20`
4. Deploy

**สำคัญ:** ต้อง commit `public/mockServiceWorker.js` ขึ้น git ด้วย ไม่งั้น MSW จะไม่ทำงานบน production

## โครงสร้าง

```
src/
├── components/{ui,layout,features}/
├── pages/        HomePage · PatientPage · DashboardPage · CheckPage
├── hooks/        usePatients.ts (React Query)
├── lib/          api · temperature · utils · queryClient
├── mocks/        seed · handlers (MSW) · browser
└── types/
```

## การต่อฮาร์ดแวร์จริงในอนาคต

แทนที่ `POST /api/devices/measure` ใน `src/mocks/handlers.ts` ด้วย endpoint จริงของอุปกรณ์
รูปแบบข้อมูลตอบกลับเหมือนกัน (`{ id, patientId, value, measuredAt, source }`) ส่วน UI ไม่ต้องแก้
