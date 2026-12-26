export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP';

export type CosmeticGrade = 'Pristine' | 'Excellent' | 'Good';

export type DeviceType = 'smartphone' | 'laptop' | 'tablet' | 'watch' | 'audio' | 'camera' | 'gaming' | 'accessory';

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  deviceType: DeviceType;
  storage: string;
  colorName: string;
  finishHex: string;
  screenHex: string;
  grade: CosmeticGrade;
  batteryHealth: number;
  warrantyMonths: number;
  priceInr: number;
  msrpInr: number;
  isFeatured?: boolean;
  isLatest?: boolean;
  isDeal?: boolean;
  dealTag?: string;
  unlockStatus: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
  gallery?: { url: string; alt: string; label: string }[];
  specs?: { label: string; value: string }[];
  boxContents?: string[];
  cycleCount?: number;
}

export interface CategoryItem {
  id: string;
  name: string;
  subtitle: string;
  deviceType: DeviceType;
  startingInr: number;
  sampleCount: number;
  featured?: boolean;
  imageUrl: string;
  imageAlt: string;
}

export interface InspectionGroup {
  id: string;
  label: string;
  subtitle: string;
  points: {
    code: string;
    name: string;
    detail: string;
  }[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  city: string;
  deviceBought: string;
  quote: string;
  duration: string;
  batteryReported: string;
  accentColor: string;
  imageUrl: string;
  imageAlt: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface BuybackModel {
  id: string;
  name: string;
  brand: string;
  storages: { label: string; multiplier: number }[];
  baseValueInr: number;
}
