import type { RiskLevel } from '../types';

export interface TempAssessment {
  level: RiskLevel;
  label: string;
  color: string;
  advice: string[];
  emergency: boolean;
}

/**
 * แปลงอุณหภูมิเป็นระดับความเสี่ยง + คำแนะนำ
 * เกณฑ์: <35 ต่ำกว่าปกติ / 35–37.4 ปกติ / 37.5–38.4 ไข้ต่ำ / 38.5–39.4 ไข้สูง / >=39.5 ไข้สูงมาก
 */
export function assessTemperature(temp: number): TempAssessment {
  if (temp < 35.0)
    return {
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
  if (temp < 37.5)
    return {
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
  if (temp < 38.5)
    return {
      level: 'fever',
      label: 'มีไข้ต่ำ',
      color: 'var(--accent-yellow)',
      advice: [
        'ดื่มน้ำมาก ๆ และพักผ่อนให้เพียงพอ',
        'เช็ดตัวด้วยน้ำอุณหภูมิปกติ (ไม่ใช้น้ำเย็นจัด)',
        'รับประทานยาลดไข้ตามคำแนะนำ',
        'วัดอุณหภูมิซ้ำทุก 4 ชั่วโมง',
      ],
      emergency: false,
    };
  if (temp < 39.5)
    return {
      level: 'fever',
      label: 'มีไข้สูง',
      color: 'var(--accent-orange)',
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
