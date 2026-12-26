import type { BuybackModel, FaqItem, InspectionGroup, TestimonialItem } from '../types/store';

export const BRAND_PARTNERS = [
  { name: 'Apple', note: 'iOS & Mac' },
  { name: 'Samsung', note: 'Galaxy Flagships' },
  { name: 'Google', note: 'Pixel Series' },
  { name: 'Dell', note: 'XPS & Precision' },
  { name: 'Sony', note: 'Alpha & Audio' },
  { name: 'Lenovo', note: 'ThinkPad Pro' },
];

export const INSPECTION_GROUPS: InspectionGroup[] = [
  {
    id: 'display',
    label: 'Display & Touch (01–08)',
    subtitle: 'Optical colorimetry, dead-pixel mapping, and multi-touch latency verification.',
    points: [
      { code: '01', name: 'OLED / LCD Luminance', detail: 'Peak nits & white-point uniformity tested' },
      { code: '02', name: 'Dead & Stuck Pixels', detail: 'RGB sub-pixel macro inspection grid' },
      { code: '03', name: 'Multi-Touch Matrix', detail: '10-point edge-to-edge digitizer sweep' },
      { code: '04', name: 'True Tone & Ambient', detail: 'Color-temperature sensor response check' },
      { code: '05', name: 'Oleophobic & Glass', detail: 'Micro-abrasion & delamination check' },
      { code: '06', name: 'Refresh Rate Lock', detail: '60Hz / 120Hz ProMotion frame pacing' },
      { code: '07', name: 'Haptic Feedback', detail: 'Taptic / linear actuator resonance test' },
      { code: '08', name: 'Frame Flush Seal', detail: 'Chassis-to-glass tolerance measurement' },
    ],
  },
  {
    id: 'battery',
    label: 'Battery & Power (09–16)',
    subtitle: 'Direct controller telemetry for cell health, thermal load, and fast-charge safety.',
    points: [
      { code: '09', name: 'Capacity Floor ≥85%', detail: 'Verified against factory design mAh' },
      { code: '10', name: 'Cycle Count Audit', detail: 'Battery management IC readout logged' },
      { code: '11', name: 'USB-PD Fast Charge', detail: 'Wattage negotiation & voltage stability' },
      { code: '12', name: 'MagSafe / Qi Coil', detail: 'Wireless induction alignment & heat check' },
      { code: '13', name: 'Idle Drain Test', detail: '4-hour standby parasitic draw check' },
      { code: '14', name: 'Peak Load Throttle', detail: 'Sustained CPU/GPU voltage sag test' },
      { code: '15', name: 'Port Pin Integrity', detail: 'USB-C / Lightning pin resistance check' },
      { code: '16', name: 'Thermal Imaging', detail: 'IR scan under 20-minute stress load' },
    ],
  },
  {
    id: 'cameras',
    label: 'Cameras & Audio (17–24)',
    subtitle: 'Optical stabilization, focus accuracy, and multi-mic acoustic clarity.',
    points: [
      { code: '17', name: 'Main Sensor Focus', detail: 'Macro & infinity autofocus lock speed' },
      { code: '18', name: 'Ultrawide & Telephoto', detail: 'Lens-switch color & distortion check' },
      { code: '19', name: 'OIS / Sensor Shift', detail: 'Stabilizer gimbal sweep test' },
      { code: '20', name: 'Front & Face ID / IR', detail: 'Depth dot-projector & biometric unlock' },
      { code: '21', name: 'Sapphire Lens Dust', detail: 'Internal optical element inspection' },
      { code: '22', name: 'Stereo Earpiece', detail: 'Frequency sweep & grille cleaning' },
      { code: '23', name: 'Bottom Speaker', detail: 'Peak dB distortion & bass clarity' },
      { code: '24', name: 'Mic Array & ANC', detail: 'Voice isolation & noise-floor check' },
    ],
  },
  {
    id: 'board',
    label: 'Sensors & Identity (25–32)',
    subtitle: 'Radio bands, clean ownership clearance, and secure data erasure.',
    points: [
      { code: '25', name: 'IMEI & Blacklist Clear', detail: 'Global carrier & activation lock check' },
      { code: '26', name: '5G / LTE Signal Gain', detail: 'RF antenna attenuation benchmark' },
      { code: '27', name: 'Wi-Fi 6E & Bluetooth', detail: 'Throughput & dual-band stability' },
      { code: '28', name: 'NFC & Tap-to-Pay', detail: 'Reader/writer coil range verification' },
      { code: '29', name: 'GPS & Magnetometer', detail: 'Satellite lock & compass calibration' },
      { code: '30', name: 'Gyro & Accelerometer', detail: '3-axis orientation drift test' },
      { code: '31', name: 'Liquid Indicators', detail: 'Internal LCI strips verified dry' },
      { code: '32', name: 'NIST Data Wipe', detail: 'Cryptographic multi-pass erasure' },
    ],
  },
];

export const REFURBISHMENT_STEPS = [
  {
    step: '01',
    title: 'Verified Sourcing & Wipe',
    detail: 'Units undergo immediate IMEI clearance and cryptographic data erasure before entering the lab.',
  },
  {
    step: '02',
    title: '32-Point Lab Diagnostics',
    detail: 'Automated and technician-led hardware sweeps test display uniformity, OIS, RF bands, and battery cells.',
  },
  {
    step: '03',
    title: 'Ultrasonic Sanitization',
    detail: 'Speaker meshes, ports, and chassis undergo medical-grade cleaning and standardized cosmetic grading.',
  },
  {
    step: '04',
    title: 'Unit-Logged Dispatch',
    detail: 'Each device ships sealed with its measured battery health, grade report, and printed warranty.',
  },
];

export const CERTIFIED_BENEFITS = [
  {
    title: 'Unit-Level Telemetry',
    detail: 'We publish the measured battery health percentage and exact cosmetic grade of the specific unit—never vague ranges.',
  },
  {
    title: '≥85% Battery Floor',
    detail: 'Every smartphone and laptop ships with at least 85% verified battery capacity, with flagship units averaging 93–97%.',
  },
  {
    title: 'Zero-Clause Warranty',
    detail: 'Hardware, display, and battery defects are covered for up to 12 months with streamlined pickup and replacement.',
  },
  {
    title: '7-Day Inspection Window',
    detail: 'Test your device in real daily workflows. Return it within 7 days in delivered condition for a full refund.',
  },
];

export const SUSTAINABILITY_STATS = [
  {
    value: '78%',
    label: 'Lower Embodied Carbon',
    detail: 'Illustrative lifecycle estimate vs. manufacturing a brand-new flagship smartphone.',
  },
  {
    value: '185 g',
    label: 'E-Waste Diverted per Phone',
    detail: 'Keeps rare-earth metals, cobalt, and refined aluminum in active circulation.',
  },
  {
    value: '100%',
    label: 'Plastic-Free Sealed Mailers',
    detail: 'Recyclable kraft structural inserts engineered for zero-transit-damage delivery.',
  },
];

export const BUYBACK_MODELS: BuybackModel[] = [
  {
    id: 'ip15pm',
    name: 'iPhone 15 Pro Max',
    brand: 'Apple',
    baseValueInr: 68500,
    storages: [
      { label: '256 GB', multiplier: 1 },
      { label: '512 GB', multiplier: 1.12 },
      { label: '1 TB', multiplier: 1.22 },
    ],
  },
  {
    id: 'ip14p',
    name: 'iPhone 14 Pro',
    brand: 'Apple',
    baseValueInr: 44000,
    storages: [
      { label: '128 GB', multiplier: 1 },
      { label: '256 GB', multiplier: 1.1 },
      { label: '512 GB', multiplier: 1.18 },
    ],
  },
  {
    id: 's24u',
    name: 'Galaxy S24 Ultra',
    brand: 'Samsung',
    baseValueInr: 58000,
    storages: [
      { label: '256 GB', multiplier: 1 },
      { label: '512 GB', multiplier: 1.1 },
    ],
  },
  {
    id: 'mbam2',
    name: 'MacBook Air M2',
    brand: 'Apple',
    baseValueInr: 52000,
    storages: [
      { label: '256 GB', multiplier: 1 },
      { label: '512 GB', multiplier: 1.14 },
    ],
  },
];

export const EDITORIAL_MEDIA = {
  labBanner: {
    url: 'https://images.unsplash.com/photo-1652084824351-28f85a2f680d?auto=format&fit=crop&w=1400&q=80',
    alt: 'Precision electronic circuit board and hardware diagnostics bench',
  },
  labDetail: {
    url: 'https://images.unsplash.com/photo-1751887687766-c18728bc238a?auto=format&fit=crop&w=1200&q=80',
    alt: 'Micro-component circuit board inspection',
  },
  sustainability: {
    url: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=80',
    alt: 'Clean renewable solar energy array representing circular sustainability',
  },
};

export const ILLUSTRATIVE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Aarav Mehta',
    role: 'Product Photographer',
    city: 'Bengaluru',
    deviceBought: 'iPhone 15 Pro · Pristine',
    quote: 'Knowing the exact 96% battery health before ordering removed every hesitation. The titanium frame arrived spotless.',
    duration: '0:48',
    batteryReported: '96% Measured',
    accentColor: '#0F766E',
    imageUrl: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Creative studio desk setup (illustrative demo photography)',
  },
  {
    id: 't2',
    name: 'Neha Krishnan',
    role: 'Staff Software Engineer',
    city: 'Chennai',
    deviceBought: 'MacBook Pro 14" M3 Pro',
    quote: 'Saved over ₹60,000 compared to retail. Cycle count matched the listing, and the MDM-free report was right in the box.',
    duration: '1:12',
    batteryReported: '94% · 42 Cycles',
    accentColor: '#1E293B',
    imageUrl: 'https://images.unsplash.com/photo-1531935015902-64b87c1f4da5?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Minimalist MacBook workspace (illustrative demo photography)',
  },
  {
    id: 't3',
    name: 'Rohan Deshmukh',
    role: 'Industrial Designer',
    city: 'Mumbai',
    deviceBought: 'Trade-In + Galaxy S24 Ultra',
    quote: 'Sold my old Pixel during pickup and upgraded to the S24 Ultra. Payout cleared within 24 hours of facility check.',
    duration: '0:55',
    batteryReported: '93% Measured',
    accentColor: '#334155',
    imageUrl: 'https://images.unsplash.com/photo-1648737966636-2fc3a5fffc8a?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Modern tablet and mobile workflow (illustrative demo photography)',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Quality & Grading',
    question: 'What is the difference between Pristine, Excellent, and Good grades?',
    answer:
      'All grades pass the exact same 32-point hardware and functional inspection. Pristine units show zero visible wear at arm’s length; Excellent units may have 1–2 faint micro-marks on the frame; Good units have light cosmetic signs of prior use that do not affect screen clarity or performance.',
  },
  {
    id: 'faq-2',
    category: 'Battery Health',
    question: 'How do you verify battery health before shipping?',
    answer:
      'Every unit is connected to our diagnostic rig to read actual battery management IC capacity and cycle count, followed by a 20-minute thermal load test. We guarantee at least 85% original capacity and publish the measured figure on each listing.',
  },
  {
    id: 'faq-3',
    category: 'Warranty & Returns',
    question: 'What does the Buyback Device warranty cover?',
    answer:
      'Refurbished smartphones, tablets, and laptops carry up to 12 months of warranty covering hardware malfunctions, display defects, charging ICs, and abnormal battery degradation. Accidental physical or liquid damage is excluded.',
  },
  {
    id: 'faq-4',
    category: 'Sell Your Device',
    question: 'How quickly do I get paid when selling a device, and what if the quote changes?',
    answer:
      'Once your device arrives at our facility and passes physical inspection matching your answers, payouts are released within 1 working day. If our technicians find a discrepancy, we send a revised offer with photos—you can accept it or request a free return.',
  },
  {
    id: 'faq-5',
    category: 'Demo Notice',
    question: 'Are the inventory listings and estimator values on this preview live?',
    answer:
      'This redesign showcase uses clearly labeled illustrative demo inventory, sample customer stories, and simulated quote/PIN interactions to demonstrate the full Buyback Device experience.',
  },
];
