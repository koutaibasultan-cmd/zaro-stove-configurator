export interface StoveModel {
  id: string;
  name: string;
  maxArea: number;
  weightKg: number;
  specLabel: string;
  hasOven: boolean;
  price: number;
  image: string;
  description: string;
}

export type InstallationType = 'vertical' | 'side';

export interface InstallationOption {
  id: InstallationType;
  label: string;
  price: number;
  note: string;
}

export interface AddonOption {
  id: 'floorTile' | 'cleaningTool';
  label: string;
  price: number;
  description: string;
}

export interface DeliveryRegion {
  id: string;
  label: string;
  price: number;
}

export interface FeatureItem {
  number: string;
  title: string;
  detail: string;
}

export interface BranchItem {
  id: string;
  city: string;
  area: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_zaro_stove_1796218976511.jpg';
export const WORKSHOP_IMAGE = '/src/assets/images/workshop_steel_craft_1796218978515.jpg';

export const STOVE_MODELS: StoveModel[] = [
  {
    id: 'z4',
    name: 'Z4',
    maxArea: 40,
    weightKg: 65,
    specLabel: 'بدون فرن',
    hasOven: false,
    price: 1100,
    image: '/src/assets/images/stove_compact_classic_1796218975640.jpg',
    description: 'حجم مدمج عملي يلائم الغرف الصغيرة والمكاتب بكفاءة تدفئة سريعة.',
  },
  {
    id: 'z6',
    name: 'Z6',
    maxArea: 50,
    weightKg: 75,
    specLabel: 'بدون فرن',
    hasOven: false,
    price: 1350,
    image: '/src/assets/images/stove_compact_classic_1796218975640.jpg',
    description: 'هيكل فولاذي متين وتوزيع حراري متوازن للمساحات المتوسطة.',
  },
  {
    id: 'z14-mini',
    name: 'Z14 Mini',
    maxArea: 50,
    weightKg: 85,
    specLabel: 'مع فرن طبخ',
    hasOven: true,
    price: 1700,
    image: '/src/assets/images/stove_baking_oven_1796218976496.jpg',
    description: 'تجمع بين التدفئة المتوازنة وفرن علوي عملي للطهي والخبز.',
  },
  {
    id: 'z20',
    name: 'Z20',
    maxArea: 80,
    weightKg: 110,
    specLabel: 'مع فرن طبخ',
    hasOven: true,
    price: 2400,
    image: '/src/assets/images/stove_baking_oven_1796218976496.jpg',
    description: 'قدرة حرارية عالية للمعيشة الواسعة مع فرن طبخ متكامل.',
  },
  {
    id: 'z21',
    name: 'Z21',
    maxArea: 90,
    weightKg: 120,
    specLabel: 'زجاج عريض',
    hasOven: false,
    price: 2700,
    image: '/src/assets/images/stove_panoramic_glass_1796218976793.jpg',
    description: 'واجهة زجاجية عريضة تمنح رؤية واضحة وإشعاعاً حرارياً أوسع.',
  },
  {
    id: 'z23-3d',
    name: 'Z23 3D',
    maxArea: 120,
    weightKg: 150,
    specLabel: 'مع فرن طبخ',
    hasOven: true,
    price: 3600,
    image: '/src/assets/images/stove_baking_oven_1796218976496.jpg',
    description: 'أقوى موديلاتنا للمساحات المفتوحة والصالات الكبيرة مع فرن علوي.',
  },
];

export const INSTALLATION_OPTIONS: InstallationOption[] = [
  {
    id: 'vertical',
    label: 'عمودي عبر السقف',
    price: 250,
    note: 'مسار مباشر للأعلى يمنح سحباً طبيعياً ممتازاً وتقليلاً للأكواع.',
  },
  {
    id: 'side',
    label: 'جانبي عبر الحائط',
    price: 200,
    note: 'تمديد مرن عبر الجدار الخارجي مناسب للشقق والطوابق المتعددة.',
  },
];

export const PARTS_PRICING = {
  pipePerMeter: 60,
  elbowUnit: 45,
  chimneyCap: 70,
} as const;

export const ADDON_OPTIONS: AddonOption[] = [
  {
    id: 'floorTile',
    label: 'بلاطة أرضية تحت الصوبة',
    price: 120,
    description: 'قاعدة حماية وعزل للأرضيات والباركيه أسفل الصوبة.',
  },
  {
    id: 'cleaningTool',
    label: 'أداة تنظيف',
    price: 40,
    description: 'أداة عملية لإزالة الرماد وصيانة حجرة الاحتراق.',
  },
];

export const DELIVERY_REGIONS: DeliveryRegion[] = [
  { id: 'hebron-halhul', label: 'الخليل وحلحول', price: 50 },
  { id: 'bethlehem', label: 'بيت لحم', price: 80 },
  { id: 'ramallah', label: 'رام الله', price: 100 },
  { id: 'nablus', label: 'نابلس', price: 120 },
  { id: 'inside', label: 'الداخل الفلسطيني', price: 150 },
];

export const FEATURES_LIST: FeatureItem[] = [
  {
    number: '01',
    title: 'دهان مقاوم للحرارة',
    detail: 'طلاء حراري مخصص يتحمل درجات التشغيل العالية دون تقشّر أو تغيّر في اللون.',
  },
  {
    number: '02',
    title: 'زجاج مقاوم للحرارة والماء',
    detail: 'زجاج حراري مُعالج يتحمل الفوارق الحرارية العالية ورذاذ الماء المفاجئ.',
  },
  {
    number: '03',
    title: 'كفالة ضد الدخان والريحة',
    detail: 'إحكام هندسي في اللحام والأبواب ومجاري الهواء يمنع تسرّب الدخان والروائح إلى داخل الغرفة.',
  },
  {
    number: '04',
    title: 'صناعة محلية منذ 1980',
    detail: 'أكثر من أربعة عقود من التصنيع الفلسطيني المتقن في مصانع شركة الزرو الصناعية التجارية.',
  },
  {
    number: '05',
    title: 'توصيل لكل فلسطين',
    detail: 'شبكة توصيل وتركيب منظمة تصل إلى الخليل وبيت لحم ورام الله ونابلس والداخل الفلسطيني.',
  },
];

export const BRANCHES_LIST: BranchItem[] = [
  { id: 'nablus', city: 'نابلس', area: 'بيت إيبا' },
  { id: 'bethlehem', city: 'بيت لحم', area: 'بيت جالا' },
  { id: 'halhul', city: 'حلحول', area: 'الفرع والمعرض' },
  { id: 'hebron', city: 'الخليل', area: 'ضاحية البلدية' },
];

export function getRecommendedModelId(areaSqm: number): string {
  if (areaSqm <= 40) return 'z4';
  if (areaSqm <= 50) return 'z6';
  if (areaSqm <= 80) return 'z20';
  if (areaSqm <= 90) return 'z21';
  return 'z23-3d';
}

export function formatShekel(amount: number): string {
  return `${amount.toLocaleString('en-US')} ₪`;
}
