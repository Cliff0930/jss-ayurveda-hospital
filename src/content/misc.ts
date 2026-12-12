import type { AccordionItem } from '@/components/ui/Accordion';
import type { IconName } from '@/components/ui/Icons';

/** Products, from the WordPress "Our Products" page. */
export const products = [
  {
    name: 'Immune Booster Kit',
    body: 'A physician-formulated Ayurvedic kit combining classical herbs and preparations that strengthen your natural immune response, improve digestive function and build lasting vitality. Ideal for daily immune support and seasonal protection.',
    icon: 'shield' as IconName,
  },
  {
    name: 'Hitayu Kit (Post-Covid Recovery)',
    body: 'Specifically designed for those recovering from Covid-19. The Hitayu Kit addresses post-Covid symptoms — persistent fatigue, breathlessness, digestive weakness, joint pain and brain fog — through targeted Ayurvedic formulations that support the body’s natural healing and rebuilding process.',
    icon: 'lungs' as IconName,
  },
  {
    name: 'Immuno Kidz',
    body: 'Safe, gentle and effective immunity support formulated specifically for children. Made with child-friendly Ayurvedic ingredients — free from synthetic chemicals, preservatives and artificial flavours. Supports healthy growth, improves digestion and builds strong natural immunity from early childhood.',
    icon: 'child' as IconName,
  },
  {
    name: 'JSS Ayur-Drug Manufacturing Unit',
    body: 'Our medicines are prepared in the hospital’s own GMP-certified Ayurvedic Medicine Manufacturing Unit, from hand-picked, high-quality herbs. The unit follows established Ayurvedic pharmaceutical principles and Good Manufacturing Practices, and makes more than 53 classical preparations.',
    icon: 'mortar' as IconName,
  },
] as const;

export const productsPurity = {
  eyebrow: 'In-House Preparation',
  title: 'Purity You Can Trust — Prepared the Way Nature Intended',
  body: [
    'At JSS Ayurveda Hospital, our medicines are prepared in our own GMP-certified Ayurvedic Medicine Manufacturing Unit. It follows established Ayurvedic pharmaceutical principles and Good Manufacturing Practices to ensure quality, safety and consistency, while preserving the authenticity of classical formulations.',
    'This is why the medicines at JSS Ayurveda Hospital are genuinely effective — because they are authentic. When you take a JSS product, you can be certain of what it contains, where it comes from and why your doctor has prescribed it.',
  ],
} as const;

/** FAQs, from the WordPress FAQ page. */
export const faqs: AccordionItem[] = [
  {
    question: 'What is Ayurveda?',
    answer:
      "Ayurveda is India's 5,000-year-old science of life — a complete system of natural medicine that addresses the body, mind and spirit as one. The word comes from two Sanskrit roots: 'Ayu' (life) and 'Veda' (knowledge). Unlike modern medicine, which focuses on managing disease, Ayurveda focuses on understanding each person's unique constitution (Prakruti) and restoring their body's natural balance through diet, lifestyle, herbal medicines and therapeutic treatments.",
  },
  {
    question: 'How is Ayurveda different from modern medicine?',
    answer:
      'Modern medicine typically targets the symptom — suppressing it with drugs or surgery. Ayurveda targets the cause — the underlying imbalance that produced the symptom in the first place. Ayurveda is a wellness-first system: it works to prevent disease before it starts, treat the root cause when disease does occur, and restore the body to a state of natural health and resilience. It is also deeply personalised — no two treatment plans at JSS Ayurveda Hospital are the same.',
  },
  {
    question: 'Can I take Ayurvedic medicines along with my current allopathic medications?',
    answer:
      'In most cases, yes. Simple herbal Ayurvedic formulations are generally safe to take alongside modern medications. However, we always ask our patients to inform our doctors about all medicines they are currently taking — including supplements and homeopathic preparations. Our doctors will advise on timing and any considerations specific to your case.',
  },
  {
    question: 'Do Ayurvedic treatments have side effects?',
    answer:
      "Authentic Ayurvedic treatments use natural, bio-compatible substances that the human body recognises and accepts. When prescribed by qualified doctors and performed by trained therapists — as at JSS Ayurveda Hospital — they do not cause harmful side effects. Patients also do not develop dependency on Ayurvedic medicines, unlike many modern pharmaceutical drugs. This is one of Ayurveda's most important advantages for long-term health management.",
  },
  {
    question: 'When is Panchakarma recommended?',
    answer:
      "Panchakarma is recommended in two situations: (1) When accumulated toxins in the body have led to chronic conditions — skin diseases, arthritis, digestive disorders, neurological conditions, hormonal imbalances — that are not responding adequately to oral medication alone. (2) As a preventive measure every few years, even for healthy individuals, to cleanse and rejuvenate the body's tissues and organ systems.",
  },
  {
    question: 'How long is a typical treatment stay?',
    answer:
      "It depends entirely on your condition and treatment goals. Our Rejuvenate programs start from just 1 day. Panchakarma and therapeutic programs run for 5, 7 or 14 days. Speciality programs — for conditions like Parkinson's, infertility or cancer support — may be longer. Our doctors will recommend the ideal duration after your initial consultation.",
  },
  {
    question: 'Do you accept health insurance?',
    answer:
      'Yes. Cashless admission is available with ICICI Lombard. With over 20 other insurers — including Star Health, HDFC ERGO, Niva Bupa, Care Health and the public-sector insurers — and 16 TPAs such as Medi Assist, MDIndia and Vidal Health, treatment is covered by reimbursement. The hospital is also approved by CGHS. Our team will provide all necessary documentation — discharge summary, treatment records, billing — for your claim. We recommend checking with your insurer in advance about cover for Ayurvedic in-patient treatment.',
  },
  {
    question: 'Is the food at the hospital vegetarian?',
    answer:
      'Yes. All meals served at JSS Ayurveda Hospital are pure vegetarian and prepared according to Ayurvedic dietary principles. Your meals are specifically designed by our in-house dietitian based on your treatment stage and your doctor’s instructions — and are served in your room. Attendants and family members can dine in our hospital canteen.',
  },
  {
    question: 'Can I visit for a consultation without staying as an in-patient?',
    answer:
      'Absolutely. Our OPD consultation is available Monday to Saturday from 8:00 AM to 4:30 PM, and on Sundays and Government holidays from 9:00 AM to 1:00 PM. No appointment is needed for general OPD visits. For specialist consultations, we recommend calling ahead to confirm the consultant’s availability on that day.',
  },
  {
    question: 'Do you treat patients from other countries?',
    answer:
      'Yes. JSS Ayurveda Hospital regularly welcomes patients from the USA, Germany, Romania, France, the UAE, and many other countries. We have experience in supporting international patients with treatment planning, accommodation arrangements and all necessary documentation for travel or insurance. Please contact us well in advance — ideally 2–4 weeks before your intended arrival date — so we can prepare your complete program.',
  },
];

/** About page long-form copy. */
export const aboutStory = {
  eyebrow: 'Who We Are',
  title: 'The Natural Way to Achieving Balance and Optimal Health',
  paragraphs: [
    'JSS Ayurveda Hospital started in August 1992 on MG Road, Mysuru, with all speciality treatments and one aim — quality Ayurvedic care for the public, especially the rural population. In its early years it served the poor and rural families of Mysuru, Chamarajanagara, Kodagu (Coorg) and Mandya districts. Today patients come from across India and the world, and more than 25 lakh have been treated here.',
    'Today we stand on a peaceful 15-acre campus at the foothills of the Chamundi Hills — home to over 300 species of medicinal herbs, 26 specialised therapy rooms, a NABH-accredited hospital and a team of doctors dedicated to authentic Ayurvedic healing and medicines.',
    'We are also a teaching hospital: our vaidyas are both teachers and practising doctors, which keeps them rooted in classical Ayurvedic principles while bringing a modern outlook to every patient they treat.',
    'We are proudly part of the JSS Mahavidyapeetha — a century-old institution started by Jagadguru Sri Shivarathreeshwara Mahaswamiji, built on the principle of selfless service to all.',
  ],
  milestones: [
    { year: '1992', title: 'Started on MG Road', body: 'JSS Ayurveda Hospital opens in the heart of Mysuru in August 1992, serving rural families across Mysuru, Chamarajanagara, Kodagu and Mandya.' },
    // Year left blank until the hospital confirms when it moved to Alanahalli.
    { year: '', title: 'A campus of our own', body: 'The hospital moves to its own 15-acre campus at Alanahalli, at the foothills of the Chamundi Hills.' },
    { year: 'Today', title: 'NABH accredited', body: '25 lakh+ patients treated, 26 therapy rooms, 300+ herb species and consultants across every department.' },
  ],
} as const;

/** JSS Mahavidyapeetha page copy. */
export const mahavidyapeetha = {
  intro:
    'JSS Mahavidyapeetha traces its roots to 1928, when a modest hostel was set up in Mysuru to support students pursuing higher education. In 1954, His Holiness Jagadguru Dr. Sri Shivarathri Rajendra Mahaswamiji formally established the Mahavidyapeetha — today one of India’s largest educational and humanitarian movements, and the parent organisation of JSS Ayurveda Hospital.',
  points: [
    '300+ institutions — from kindergartens to postdoctoral research',
    'Over one lakh students across India and abroad',
    'Four universities, including JSS AHER and JSS Science & Technology University',
    'International presence in the USA, Mauritius and Dubai',
  ],
  stats: [
    { value: 300, suffix: '+', label: 'Institutions' },
    { value: 1, suffix: ' Lakh+', label: 'Students' },
    { value: 70, suffix: '+', label: 'Years of Service' },
  ],
  reach:
    'From its home in Mysuru, the Mahavidyapeetha’s institutions reach Bengaluru, Noida, New Delhi, Ooty and Coimbatore — and beyond India to the United States, Mauritius and Dubai. Its universities include the JSS Academy of Higher Education & Research, JSS Science and Technology University, JSS University Noida and the JSS Academy in Mauritius.',
  divisions: [
    {
      title: 'General & Technical Education',
      body: 'Schools, arts, commerce and science colleges, polytechnics and engineering institutions across India.',
      icon: 'graduation' as IconName,
    },
    {
      title: 'Medical Education & Healthcare',
      body: 'Ayurveda, nursing, pharmacy, physiotherapy and allied health sciences — with hospitals in Mysuru and Chamarajanagar.',
      icon: 'stethoscope' as IconName,
    },
    {
      title: 'Community, Culture & Rural Development',
      body: 'Vocational training, old-age homes, cultural preservation, promotion of the arts and temple restoration.',
      icon: 'users' as IconName,
    },
  ],
} as const;

/** Physiotherapy — the source page is a stub, so this expands it responsibly. */
export const physiotherapy = {
  intro:
    'Modern rehabilitation care working alongside classical Ayurvedic treatment. Our physiotherapy team supports patients recovering from neurological, orthopaedic and post-surgical conditions — complementing Panchakarma and Rasayana therapies with structured, measurable rehabilitation.',
  services: [
    {
      title: 'Neuro-rehabilitation',
      body: 'Post-stroke, Parkinson’s and cerebral palsy rehabilitation coordinated with the Kayachikitsa and Kaumarabhritya departments.',
      icon: 'brain' as IconName,
    },
    {
      title: 'Orthopaedic rehabilitation',
      body: 'Structured mobility and strengthening programs for arthritis, spondylosis, disc conditions and sports injuries.',
      icon: 'bone' as IconName,
    },
    {
      title: 'Post-operative recovery',
      body: 'Guided recovery following Shalyatantra procedures, restoring movement safely and steadily.',
      icon: 'scalpel' as IconName,
    },
    {
      title: 'Geriatric mobility care',
      body: 'Balance, gait and fall-prevention programs designed for older patients during their stay.',
      icon: 'walk' as IconName,
    },
  ],
  note: 'Physiotherapy is available to in-patients as part of their treatment plan and to out-patients on referral from our consultants. Please contact the hospital for current session timings.',
} as const;

/** JSS Ayur Pharma: the hospital's own text for its manufacturing unit (Nov 2026). */
export const ayurPharma = {
  title: 'Ayurvedic Medicine Manufacturing Unit',
  intro:
    'The Ayurvedic Medicine Manufacturing Unit of JSS Ayurveda Hospital, Mysuru, is a GMP-certified facility committed to the preparation and supply of authentic classical Ayurvedic medicines.',
  about: [
    'The unit follows established Ayurvedic pharmaceutical principles and Good Manufacturing Practices (GMP) to ensure quality, safety and consistency in its formulations.',
    'With a focus on making traditional Ayurvedic healthcare accessible and affordable, the unit manufactures more than 53 classical Ayurvedic preparations to meet the medicinal requirements of the hospital and its patients.',
  ],
  stats: [
    { value: '53+', label: 'Classical Ayurvedic preparations' },
    { value: 'GMP', label: 'Certified manufacturing facility' },
  ],
  formulations: [
    { name: 'Guggulus', body: 'Triphala Guggulu, Yogaraja Guggulu and other classical formulations.', icon: 'mortar' as IconName },
    { name: 'Tailas', body: 'Mahanarayana Taila, Ksheerabala Taila and other medicated oils.', icon: 'drop' as IconName },
    { name: 'Churnas', body: 'Single-herb powders such as Ashwagandha, Guduchi and Triphala.', icon: 'leaf' as IconName },
    { name: 'Ghritas', body: 'Traditional medicated ghee preparations.', icon: 'flame' as IconName },
    { name: 'Lehyas', body: 'Classical Ayurvedic semisolid formulations.', icon: 'lotus' as IconName },
  ],
  commitment:
    "The manufacturing unit strives to preserve the authenticity of classical Ayurvedic formulations while maintaining quality standards throughout the manufacturing process. By providing affordable and quality-assured Ayurvedic medicines, it supports the hospital's commitment to delivering accessible, reliable and patient-centric Ayurvedic healthcare.",
} as const;

/**
 * Yoga & Naturopathy — added to the main menu in the September 2026 review.
 *
 * Built only from what the hospital already publishes: the daily group
 * sessions, the yoga hall and garden, and the therapies in the treatment
 * catalogue. Add further naturopathy therapies here once the hospital lists them.
 */
export const yogaNaturopathy = {
  intro:
    'Yoga and naturopathy are part of every healing program at JSS — daily guided practice, breathwork and natural therapies that work alongside your Ayurvedic treatment and continue to help long after you return home.',
  schedule: [
    { time: '6:30 AM', label: 'Every Day Yoga for Body and Mind', note: 'Open to the general public · 6:30 AM to 7:30 AM' },
    { time: '11:30 AM', label: 'Group yoga session', note: 'Yoga hall & yoga garden' },
    { time: '3:30 PM', label: 'Group yoga session', note: 'Yoga hall & yoga garden' },
    { time: 'On request', label: 'Individual yoga sessions', note: 'Planned around your therapies' },
  ],
  offerings: [
    {
      title: 'Daily guided yoga',
      body: 'Group sessions twice a day for every in-patient, plus a 6:30 AM session open to the general public, all led by trained yoga teachers.',
      icon: 'sun' as IconName,
    },
    {
      title: 'Pranayama & meditation',
      body: 'Breathing practices and meditation that calm the nervous system and support stress, sleep and lifestyle conditions.',
      icon: 'lotus' as IconName,
    },
    {
      title: 'Individual yoga therapy',
      body: 'One-to-one sessions tailored to your condition, mobility and treatment plan — available on request.',
      icon: 'walk' as IconName,
    },
    {
      title: 'Yoga in pregnancy',
      body: 'Gentle, month-wise practice guided with our Prasooti & Streeroga department as part of pregnancy care.',
      icon: 'baby' as IconName,
    },
    {
      title: 'Mud therapy',
      body: 'Natural therapeutic mud applied to the body or eyes — used for skin conditions, inflammation and eye care.',
      icon: 'leaf' as IconName,
    },
    {
      title: 'Acupuncture & acupressure',
      body: 'Complementary therapies offered alongside Ayurvedic treatment for pain, stress and nervous conditions.',
      icon: 'pulse' as IconName,
    },
  ],
  about: {
    title: 'Swasthavritta and Yoga',
    paragraphs: [
      'The first aim of Ayurveda is to protect the health of the healthy and to prevent disease.',
      'Ayurveda sees good health as the foundation for the four goals of life: right conduct (Dharma), prosperity (Artha), fulfilment (Kama) and liberation (Moksha). Swasthavritta sets out the daily rules and routines that maintain it, and corresponds to preventive and community medicine today.',
      'Yoga, naturopathy, diet and acupuncture put those principles into practice, as care in their own right and alongside your Ayurvedic treatment.',
    ],
  },
  naturopathy: {
    intro: [
      'Naturopathy works with nature, and with the body’s own ability to heal. It looks at the person as a whole and aims to address the root cause of an illness, not only its symptoms.',
      'Your first consultation covers your lifestyle, medical history and emotional state, along with a physical examination. If you already take medicines, tell the doctor, so that your care is planned around them. Counselling on diet, lifestyle and stress helps you understand what lies behind the illness.',
    ],
    therapies: [
      { title: 'Hydrotherapy', body: 'The healing potential of water, used in different forms.', items: ['Immersion bath', 'Spinal bath', 'Hip bath', 'Arm and foot bath', 'Steam bath'], icon: 'drop' as IconName },
      { title: 'Mud therapy', body: 'Mud, one of the five elements of nature, applied to the body.', items: ['Full-body mud bath', 'Mud packs', 'Fomentations'], icon: 'leaf' as IconName },
      { title: 'Manual therapy', body: 'Hands-on therapies that support better blood circulation.', items: ['Oil massage', 'Salt glow massage'], icon: 'heart' as IconName },
      { title: 'Fasting therapy', body: 'Therapeutic fasting that rests the digestive system, planned to suit your condition.', items: ['Specific juices', 'Vegetable soups'], icon: 'clock' as IconName },
    ],
  },
  practices: [
    {
      title: 'Yogic Kriya',
      body: 'Cleansing practices that act mainly on the respiratory and digestive systems.',
      points: [
        'Neti (Jala Neti and rubber Neti) clears mucus from the nasal passage so that air flows freely',
        'Vaman Dhauti cleanses the upper digestive tract',
        'Laghu Shankha Prakshalana cleanses the digestive tract and colon',
      ],
    },
    {
      title: 'Yogasana',
      body: 'Postures that build strength, awareness and stability in body and mind, including asanas chosen for specific conditions.',
      points: [
        'Stretches and strengthens the major muscle groups and improves flexibility',
        'Supports blood circulation, metabolism and the working of the internal organs',
        'Encourages good posture and spinal alignment',
        'Relaxes the nervous system and brings calm',
      ],
    },
    {
      title: 'Pranayama',
      body: 'Conscious control of the breath, taught correctly so that it becomes a lasting habit.',
      points: [
        'Helps shift the nervous system from fight-or-flight to a calmer state',
        'Supports the breathing capacity of the lungs',
        'Supports heart health and healthy blood pressure',
        'Brings mental clarity, inner peace and balance',
      ],
    },
    {
      title: 'Relaxation',
      body: 'Yoga Nidra, a guided deep relaxation technique.',
      points: ['A helpful tool for coping with day-to-day stress', 'Learn it here and continue the practice at home'],
    },
  ],
  diet: {
    intro:
      'Our kitchen is geared for nutritional therapy in keeping with naturopathy. The right food, prepared the right way, helps the body in its natural ability to heal.',
    principles: [
      'Food as close to its natural state as possible',
      'Food free of chemical additives and preservatives',
      'Fresh, whole and organic where possible',
      'Cooking methods that keep nutrients at their highest',
    ],
    foods: [
      'Fresh raw vegetables and seasonal fruits',
      'Steamed and cooked vegetables',
      'Fresh herbs and spices',
      'Whole grains',
      'Legumes and pulses',
      'Milk, curd and buttermilk',
      'Water, herbal teas and fresh juices',
    ],
    quote: 'When diet is wrong, medicine is of no use. When diet is correct, medicine is of no need.',
  },
  acupuncture: {
    intro: [
      'Acupuncture is a key component of Traditional Chinese Medicine. Very fine needles are inserted through the skin at specific points on the body.',
      'In the traditional view, illness arises when the flow of energy, known as Qi (Chi), is blocked or out of balance along channels called meridians. Acupuncture aims to clear the blockage and restore the flow.',
      'In modern terms, the needles are thought to stimulate sensory nerves and prompt the release of endorphins, the body’s natural pain-relieving hormones.',
    ],
    conditions: [
      { title: 'Pain, joints & muscles', items: ['Arthritis', 'Back pain', 'Neck pain', 'Muscle sprain', 'Fibromyalgia', 'Sciatica', 'Headaches', 'Migraine'] },
      { title: 'Respiratory & ENT', items: ['Asthma', 'Bronchitis', 'Common cold', 'Sinusitis', 'Tonsillitis', 'Allergies', 'Tinnitus', 'Vertigo', 'Throat congestion'] },
      { title: 'Digestive', items: ['Abdominal pain', 'Constipation', 'Indigestion', 'Irritable bowel syndrome', 'Acidity', 'Gastritis'] },
      { title: 'Women’s health', items: ['PCOS / PCOD', 'Dysmenorrhoea', 'Irregular periods', 'Premenstrual symptoms', 'Menopausal symptoms'] },
      { title: 'Mind & sleep', items: ['Stress', 'Anxiety', 'Depression', 'Nervousness', 'Insomnia'] },
      { title: 'General', items: ['Hypertension', 'Hypothyroidism', 'Chronic fatigue', 'Urinary incontinence'] },
    ],
  },
} as const;

/** Online consultation booking process and fee, as supplied by the hospital. */
export const onlineConsultation = {
  fee: 550,
  includes: ['OPD card generation', 'Doctor allotment', 'Your doctor’s contact details'],
  mode: 'Audio call',
  steps: [
    {
      title: 'Call to book',
      body: 'Call the hospital to book your online consultation.',
      icon: 'phone' as IconName,
    },
    {
      title: 'Initial enquiry',
      body: 'Our office staff will ask about your health condition and take your basic details.',
      icon: 'users' as IconName,
    },
    {
      title: 'Payment',
      body: 'Our staff will share a payment number or link on your WhatsApp. Pay ₹550 to confirm your booking.',
      icon: 'whatsapp' as IconName,
    },
    {
      title: 'Doctor allotment & time slot',
      body: 'Based on your condition and the doctor’s availability, we allot a suitable doctor and fix a convenient time slot for you.',
      icon: 'calendar' as IconName,
    },
    {
      title: 'Consultation',
      body: 'At the allotted time, call the doctor directly. The consultation is by audio call, and you can share your previous reports during it.',
      icon: 'stethoscope' as IconName,
    },
    {
      title: 'Prescription & treatment plan',
      body: 'After the consultation, the doctor sends you the prescription and treatment schedule.',
      icon: 'leaf' as IconName,
    },
    {
      title: 'In-patient admission, if advised',
      body: 'If in-patient treatment or Panchakarma is advised, you can plan your visit to the hospital. We give you an approximate estimate for treatment and stay in advance.',
      icon: 'bed' as IconName,
    },
  ],
} as const;

/**
 * Gallery photos kept off the /gallery page at the hospital's request (anything
 * showing people, plus a few the client picked), matched by WordPress file name.
 * The files stay in WordPress.
 */
export const hiddenGalleryImages = [
  'JSSAMCH_Infrastrure_2.webp',
  'JSSAMCH_Infrastrure_3.webp',
  'JSSAMCH-Enchanting-Environment-img5.webp',
  'JSSAMCH-Enchanting-Environment-img6.webp',
  'Garden-image1.webp',
  'Garden-image8.webp',
  'JSS_NAHB.webp',
  'jss-hospital-NABH-5.webp',
  'jss-hospital-NABH-6.webp',
  'jss-hospital-NABH-7.webp',
  'jss-hospital-NABH-8.webp',
  'jss-hospital-NABH-9.webp',
  'Free-Medical-Camp-at-JSS-public-school-2018-img1.webp',
  'Free-Medical-Camp-at-JSS-public-school-2018-img2.webp',
  'Free-Medical-Camp-at-JSS-public-school-2018-img3.webp',
  'Free-Medical-Camp-at-JSS-public-school-2018-img4.webp',
  'Free-Medical-Camp-at-JSS-public-school-2018-img5.webp',
  'Free-Medical-Camp-at-JSS-public-school-2018-img6.webp',
  '103-Jayanthi-Celebration-10.webp',
  '103-Jayanthi-Celebration-11.webp',
  '103-Jayanthi-Celebration-12.webp',
  '103-Jayanthi-Celebration-13.webp',
  '103-Jayanthi-Celebration-14.webp',
  '103-Jayanthi-Celebration-15.webp',
];

/**
 * Names and designations from the hospital's NCISM staff list (Nov 2026), applied
 * over the WordPress staff table on /staff. Keyed by the name as it appears in
 * WordPress; people not in the NCISM list are left unchanged.
 */
export const staffUpdates: Record<string, { name?: string; designation: string }> = {
  'Dr. Anukrishna': { name: 'Dr. Anukrishna P', designation: 'Consultants' },
  'Dr. Shivananda Gavimath': { name: 'Dr. Shivanand Gavimath', designation: 'Consultants' },
  'Dr. Sowmya M N': { designation: 'Pathya Incharge' },
  'Dr. Vaisakh': { name: 'Dr. Vaisakh K', designation: 'Consultants' },
  'Dr. Shashibindu': { name: 'Dr. Shashi Bindu', designation: 'Consultants' },
  'Dr. Netra Hubballi': { name: 'Dr. Netra B Hubballi', designation: 'Consultants' },
  'Dr. Siddaya Aradhyamath': { name: 'Dr. Siddayya Aradhyamath', designation: 'Consultants' },
  'Dr. Aiyanna P P': { designation: 'Consultants' },
  'Dr.Usha D T': { name: 'Dr. Usha D T', designation: 'Consultants' },
  'Dr.Tejaswini K R': { name: 'Dr. Tejaswini K R', designation: 'Consultants' },
  'Dr.Seetha Devi P': { name: 'Dr. Seetha Devi P', designation: 'Consultants' },
  'Dr.Manasa S D': { name: 'Dr. Manasa S D', designation: 'Consultants' },
  'Dr. Chandana S': { designation: 'Resident Surgical Officer' },
  'Dr. Yashaswini K': { designation: 'Resident Medical Officer' },
  'Dr. Sahana P': { designation: 'Resident Medical Officer' },
  'Dr. Anusha Shetty': { designation: 'Resident Medical Officer' },
  'Dr. Prerana Purushotham': { designation: 'Resident Medical Officer' },
  'Dr. Athira P N': { designation: 'Resident Medical Officer' },
  'Chikkanna Nayaka': { designation: 'Medical Record Technician' },
  'Triveni M': { designation: 'Lab Technician' },
  'Shivaleela B': { designation: 'Lab Technician' },
  'Jyothi M S': { designation: 'Matron or Nursing Superintendent' },
  'Shilpa J S': { designation: 'Nursing Staff' },
  'Nagamani K': { designation: 'Assistant Matron' },
  'Chaithra K': { designation: 'Assistant Matron' },
  'Chiathra A R': { name: 'Chaithra A R', designation: 'Assistant Matron' },
  'Vanajakshi P': { designation: 'Assistant Matron' },
  'Vasantha R': { designation: 'Nursing Staff' },
  'Pavina H C': { designation: 'Nursing Staff' },
  Mahadevi: { designation: 'Nursing Staff' },
  'Chennanjappa S': { designation: 'Nursing Staff' },
  'Dhakshayini T P': { designation: 'Nursing Staff' },
  'Vimala S': { designation: 'Nursing Staff' },
  'Preethi N S': { designation: 'Nursing Staff' },
  'Anusha S': { designation: 'Nursing Staff' },
  'Sowndarya N': { designation: 'Nursing Staff' },
  'Kavya K S': { designation: 'Nursing Staff' },
  'Malathi S': { designation: 'Nursing Staff' },
  Sushmitha: { designation: 'Nursing Staff' },
  'Sujatha B': { designation: 'Nursing Staff' },
  'Sowmya A': { designation: 'Nursing Staff' },
  'Siddaraju B': { designation: 'Nursing Staff' },
  'Thejaswini M': { designation: 'Nursing Staff' },
  'Nayana G': { designation: 'Nursing Staff' },
  'Meenakshi R': { designation: 'Nursing Staff (PK)' },
  'Sneha C': { designation: 'Nursing Staff' },
  'Manjula D': { designation: 'Nursing Staff' },
  'Rakshitha B': { designation: 'Nursing Staff' },
  'Shilpa B P': { designation: 'Nursing Staff' },
  'Anitha N': { designation: 'Nursing Staff' },
  'Anjida Kowsar': { name: 'Anjida Koushar', designation: 'Nursing Staff' },
  'Shanthi N R': { designation: 'Nursing Staff' },
  'Bhagya M': { designation: 'Nursing Staff' },
  'Sareena K S': { designation: 'Nursing Staff' },
  'Veena Kumari S S': { name: 'Veenakumari S S', designation: 'Office Superintendent' },
  'Rani N': { designation: 'Clerks and Accountants' },
  'Sunil Kumar P S': { name: 'Sunilkumar P S', designation: 'Clerks and Accountants' },
  'Santhosh Kumar B M': { name: 'Santhoshkumar B M', designation: 'Receptionist cum Telephone Operator' },
  'Siddalingesha Y C': { designation: 'Registration and Billing Clerks' },
  'Vasantha Kumara': { designation: 'Registration and Billing Clerks' },
  Mallikarjunaswamy: { designation: 'Registration and Billing Clerks' },
  'Sushma G': { designation: 'Registration and Billing Clerks' },
  'Nagendra P': { designation: 'Store Keeper' },
  'Shivashankar S R': { designation: 'Lab Attendant' },
  'Ravi G S': { designation: 'Panchakarma Therapists' },
  'Manjula N': { designation: 'Panchakarma Therapists' },
  Veerabhadraswamy: { designation: 'Yoga Demonstrator' },
  'Guru Prasad': { name: 'Guruprasad', designation: 'Operation Theatre Attendants' },
  'Mahesha B N': { designation: 'Panchakarma Therapists' },
  Manjula: { designation: 'Pathya Cooks' },
  'Madhu Kumar H M': { name: 'Madhukumar H M', designation: 'Operation Theatre Attendants' },
  'Shruthi S': { designation: 'Panchakarma Therapists' },
  'Prashanth Babu S': { designation: 'Panchakarma Therapists' },
  'Lokesh M': { designation: 'Panchakarma Therapists' },
  'Harisha V D': { designation: 'Operation Theatre Attendants' },
  'Sowjanya P': { designation: 'Panchakarma Therapists' },
  'Savitha B': { designation: 'Anushastra Karma Technician' },
  'Mamatha S': { designation: 'Panchakarma Therapists' },
  'Roopa S V': { designation: 'Operation Theatre Attendants' },
  'Asha S': { designation: 'Panchakarma Therapists' },
  'Harshitha M S': { name: 'Harshita M S', designation: 'Panchakarma Therapists' },
  'Rajendra Prasad S': { designation: 'Panchakarma Therapists' },
  'Pradeepa C': { name: 'Pradeep C', designation: 'Panchakarma Therapists' },
  'Chandan M': { designation: 'Panchakarma Therapists' },
  'Jyothi M B': { designation: 'Panchakarma Therapists' },
  'Manoj G': { designation: 'Anushastra Karma Technician' },
  'Manu S K': { designation: 'Panchakarma Therapists' },
  'Basavanna S M': { designation: 'Panchakarma Therapists' },
  'Jeevan H S': { designation: 'Lab Attendant' },
  'Mahadevaswamy C S': { designation: 'Clerks and Accountants' },
};

/**
 * WordPress staff rows not on the NCISM staff list, hidden from /staff until the
 * hospital confirms whether they have left. Rows stay in WordPress.
 */
export const hiddenStaffNames = [
  'Dr. Greeshma Menon',
  'Dr. Vidya Narayan',
  'Dr. Shreeshananda Sharma V',
  'Dr. Nirmala A R',
  'Dr. Bhoomika K S',
  'Dr. Harshitha J C',
  'Dr. Sanjana D M',
  'Dr. Hamsa Prabha',
  'Dr. G P Yashaswini',
  'Dr. Bharath G R',
  'Dr. Lavanya N M',
  'Dr. Preethi V',
  'Dr. Vyshnavi V Bhaskar',
  'Dr. Aditya Kashyap H S',
  'Dr. Sai Sudha C S',
  'Dr. Rajashekhar Bajantri',
  'Sagar H G',
  'Farzana Banu',
  'Kirthi Kumar N',
  'Siddarajappa S N',
  'Renuka Prasad K B',
  'Sumangala',
  'Yashodhara S M',
  'Prasad K M',
  'Nagamani M',
  'Nuthana B H',
  'Sowmya N N',
  'Ashok P',
  'Suma T S',
  'Anusha',
  'Latha N',
  'Poornima R',
  'Mahadevaswamy',
  'Mahadevaswamy M',
  'Huchappa A P',
  'Sujatha M',
  'Arathi S',
];

/** People on the NCISM staff list but not yet in the WordPress table, placed after `after`. */
export const addedStaff = [
  {
    after: 'Dr. Veera Vandana',
    name: 'Dr. Lydia R. Victor',
    qualification: 'BAMS, EMS, M.Sc., Ph.D. Scholar',
    designation: 'Deputy Medical Superintendent',
  },
];
