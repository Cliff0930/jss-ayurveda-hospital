import type { IconName } from '@/components/ui/Icons';
import { photo } from '@/lib/media';

/** Accommodation options, as described by the hospital. */
export const rooms = [
  {
    slug: 'general-ward',
    name: 'General Ward',
    body: 'Fifteen beds in one spacious, naturally lit ward. Comfortable and affordable.',
    features: ['15 beds', 'Natural light', 'Bedside locker', 'Suction connection', 'Shared washroom'],
    imageSlot: 'room-general',
  },
  {
    slug: 'standard-ward',
    name: 'Standard Ward',
    body: 'Single-occupancy accommodation with a common washroom shared between seven beds.',
    features: ['Single occupancy', 'Common washroom'],
    imageSlot: 'room-standard',
  },
  {
    slug: 'semi-special-ward',
    name: 'Semi Special Ward',
    body: 'Twin-sharing room with attached washroom, natural light, bedside locker and space for one attendant.',
    features: ['Twin sharing', 'Attached washroom', 'Natural light', 'Bedside locker', 'Space for one attendant'],
    imageSlot: 'room-semi-special',
  },
  {
    slug: 'special-room',
    name: 'Special Room',
    body: 'Single-occupancy room with TV and AC, adjacent to the therapy section.',
    features: ['Single occupancy', 'TV', 'AC', 'Private washroom', 'Next to the therapy section'],
    imageSlot: 'room-special',
  },
  {
    slug: 'ultra-deluxe',
    name: 'Deluxe / Ultra Deluxe Room',
    body: 'Spacious single-occupancy room with good interiors, TV, AC and a view of the Chamundi Hills. Adjacent to the therapy section.',
    features: ['Chamundi Hills view', 'Spacious interiors', 'TV', 'AC', 'Next to the therapy section'],
    imageSlot: 'room-ultra-deluxe',
  },
] as const;

export const campusFacilities = [
  {
    title: '26 Dedicated Therapy Rooms',
    body: 'Separate wings for male and female patients. Each room is hygienically maintained and fitted with specially designed massage tables and steam chambers. Therapies are performed only by trained therapists under medical supervision.',
    icon: 'drop' as IconName,
    stat: '26',
    statLabel: 'therapy rooms',
  },
  {
    title: 'Daily Yoga Hall and Yoga Garden',
    body: 'Every Day Yoga for Body and Mind is open to the general public from 6:30 AM to 7:30 AM. Group yoga sessions are also held at 11:30 AM and 3:30 PM, conducted by trained yoga gurus. Individual yoga sessions are available on request. Yoga is an integral part of every healing program at JSS.',
    icon: 'sun' as IconName,
    stat: '2×',
    statLabel: 'sessions daily',
  },
  {
    title: '15-Acre Herbal Garden — 300+ Species',
    body: 'Our herbal garden is one of the most extensive medicinal plant collections in Karnataka. Over 300 species of Ayurvedic herbs are grown, maintained and irrigated with treated water. Most herbs used in your treatments and medicines come directly from this garden.',
    icon: 'leaf' as IconName,
    stat: '300+',
    statLabel: 'herb species',
  },
] as const;

export const additionalFacilities: { title: string; detail?: string; icon: IconName }[] = [
  { title: 'In-House Pharmacy', icon: 'mortar' },
  { title: 'Clinical Laboratory', detail: 'Haematology & biochemistry', icon: 'drop' },
  { title: 'ECG', icon: 'pulse' },
  { title: 'X-Ray and Radiology', icon: 'bone' },
  { title: 'Two Operation Theatres', icon: 'scalpel' },
  { title: 'Sathwa', detail: 'Ayurvedic satvik kitchen', icon: 'flame' },
  { title: 'Wi-Fi', detail: 'Across the campus', icon: 'building' },
  { title: 'Health insurance', detail: 'Cashless with ICICI Lombard, reimbursement with others', icon: 'shield' },
];

/**
 * Clinical care units, shown as photographs with a caption. The hospital asked
 * for photos only; add a `body` here if they later send details (services,
 * hours, beds).
 */
export const careUnits = [
  { title: 'ECG', image: photo.unitEcg, alt: 'The ECG machine and electrode leads on its trolley' },
  { title: 'Casualty', image: photo.unitCasualty, alt: 'The casualty ward with electric beds and an emergency trolley' },
  { title: 'Newborn care', image: photo.unitNewbornCare, alt: 'An infant warmer, newborn cot and baby weighing scale in the newborn care area' },
] as const;

export const campusIntro = {
  eyebrow: 'The Campus',
  title: 'A sanctuary, not just a hospital',
  body: 'Our 15-acre campus at the foothills of the Chamundi Hills is more than just a hospital — it is a sanctuary. Lush greenery, a thriving herbal garden, clean fresh air, the sound of nature and the quiet of the foothills all become part of your healing process. Patients frequently tell us that the environment itself begins to heal them before the therapies even start.',
} as const;

/**
 * In-house laboratory tests, as listed in the hospital's published scope of
 * services. Update the lists here when the laboratory adds or drops a test.
 */
export const laboratory = {
  intro:
    'Our in-house clinical laboratory runs routine blood investigations on campus, so your doctor has results quickly and you do not need to travel for tests during your treatment.',
  groups: [
    {
      title: 'Haematology',
      tests: [
        'HB%', 'TC', 'DC', 'ESR', 'PCV', 'MCV', 'MCH', 'MCHC', 'RBC count', 'Platelets',
        'Bleeding time (BT)', 'Clotting time (CT)', 'Blood grouping', 'Rh typing',
      ],
    },
    {
      title: 'Biochemistry',
      tests: [
        'Blood glucose', 'HbA1c', 'OGCT', 'GTT', 'Urea', 'Creatinine', 'Uric acid',
        'Total & direct bilirubin', 'Total protein', 'Albumin', 'Globulin', 'A/G ratio',
        'ALT', 'AST', 'ALP', 'GGT', 'Total cholesterol', 'HDL', 'LDL', 'VLDL', 'Triglycerides',
      ],
    },
    {
      title: 'Clinical Pathology',
      tests: [
        'Urine routine', 'Bile salt', 'Bile pigment', 'Urobilinogen', 'Albumin', 'Sugar', 'Microscopy',
      ],
    },
    {
      title: 'Serology',
      tests: ['HIV (card)', 'HBsAg (card)', 'RA', 'CRP'],
    },
    {
      title: 'Packages',
      tests: ['LFT', 'Lipid profile', 'CBC'],
    },
  ],
} as const;
