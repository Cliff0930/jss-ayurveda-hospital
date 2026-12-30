/**
 * Named references to real images already in the WordPress media library.
 *
 * Images are served straight from the WordPress uploads folder and optimised by
 * next/image, so replacing a photo in WordPress replaces it on the site — no
 * redeploy. Only the *mapping* of image → slot lives here.
 */

import { WP_URL } from './wp/client';

const upload = (path: string) => `${WP_URL}/wp-content/uploads/${path}`;

export const media = {
  // Identity
  logo: '/photos/jss-ayurveda-hospital-logo-dec26.png',
  logoWhite: '/photos/jss-ayurveda-hospital-logo-white-dec26.png',
  nabh: upload('2026/07/nabh-accredited-logo.webp'),
  hospitalMark: upload('2026/07/jssah-logo.webp'),
  favicon: upload('2026/03/cropped-site-icon.webp'),

  // Campus
  campusFront: upload('2026/07/jssamch-front-view.webp'),
  campusGarden: upload('2026/07/jss-campus-garden.webp'),
  campusWide: upload('2026/07/JSSAMCH_Infrastrure_1.webp'),
  campusBuilding: upload('2026/07/JSSAMCH_Infrastrure_2.webp'),
  campusInterior: upload('2026/07/JSSAMCH_Infrastrure_3.webp'),
  campusReception: upload('2026/07/JSSAMCH_Infrastrure_4.webp'),
  campusWard: upload('2026/07/JSSAMCH_Infrastrure_5.webp'),
  campusTherapy: upload('2026/07/JSSAMCH_Infrastrure_6.webp'),
  environment1: upload('2026/07/JSSAMCH-Enchanting-Environment-img1.webp'),
  environment2: upload('2026/07/JSSAMCH-Enchanting-Environment-img2.webp'),
  environment3: upload('2026/07/JSSAMCH-Enchanting-Environment-img3.webp'),
  environment6: upload('2026/07/JSSAMCH-Enchanting-Environment-img6.webp'),
  garden1: upload('2026/07/Garden-image1.webp'),
  garden2: upload('2026/07/Garden-image2.webp'),
  garden4: upload('2026/07/Garden-image4.webp'),
  garden8: upload('2026/07/Garden-image8.webp'),

  // Therapy & treatment
  panchakarma: upload('2026/07/JSS-Ayurveda.panchakarma.webp'),
  faceMassage: upload('2026/03/ayurveda-face-massage.webp'),
  backMassage: upload('2026/03/woman-having-a-back-oil-massage.webp'),
  shirodhara: upload('2026/03/caucasian-woman-having-ayurveda-shirodhara-treatment-in-india.webp'),
  shirodharaVessel: upload('2026/03/relaxed-young-woman-lying-under-shirodhara-vessel-during-ayurvedic-procedure.webp'),
  neckTreatment: upload('2026/03/ayurvedic-neck-treatment.webp'),
  stomachMassage: upload('2026/03/ayurveda-stomach-massage.webp'),
  herbalCompress: upload('2026/03/close-up-of-woman-receiving-thai-herbal-compress-massage-at-the-spa-.webp'),
  spaRelax: upload('2026/03/serene-bearded-man-relaxing-in-thai-spa.webp'),
  yoga: upload('2026/03/yoga-position.webp'),

  // Herbs & medicine
  chyawanprash: upload('2026/03/ayurvedic-chyawanprash-or-chyavanprash-1.webp'),
  turmericRoot: upload('2026/03/turmeric-powder-and-curcuma-root-2.webp'),
  turmericWide: upload('2026/03/turmeric-powder-and-curcuma-root-e1682947169292.webp'),
  fenugreek: upload('2026/03/kasoori-methi-or-dried-fenugreek-leaves.webp'),
  goldenMilk: upload('2026/03/healthy-vegan-turmeric-latte-or-golden-milk-turmeric-root-ginger-powder-black-pepper-over-grey.webp'),
  herbs: upload('2026/03/nasturtium-in-herbal-medicine-homeopathic-herbs.webp'),
  oils: upload('2026/03/concept-of-natural-essential-organic-oils-bali-spa-beauty-treatment-relax-time-atmosphere-of.webp'),
  oilsAlt: upload('2026/03/concept-of-natural-essential-organic-oils-bali-spa-beauty-treatment-relax-time-atmosphere-of-1.webp'),
  spices: upload('2026/03/fresh-ginger-garlic-onion-and-tomato-puree.webp'),
  spaAccessories: upload('2026/03/spa-accessories-grey-background-1.webp'),
  greenery: upload('2026/03/galium-aparine-cleavers-clivers-goosegrass-catchweed-stickyweed-robin-run-the-hedge-sticky.webp'),
  palms: upload('2026/03/beautiful-palms-black-with-copyspace.webp'),

  // Institution
  founders: upload('2026/07/jss-mahavidyapeetha-founders.webp'),
  visionMission: upload('2026/07/vission-mission-new-banner.webp'),
  nabhBanner: upload('2026/07/JSS_NAHB.webp'),
} as const;

export type MediaKey = keyof typeof media;

/* -------------------------------------------------------------------------- */
/* Client-supplied photography (August 2026)                                  */
/* -------------------------------------------------------------------------- */

/**
 * Photographs delivered by the client's designer against the reference numbers
 * in JSS-Website-Image-Specification.pdf, shot or sourced at the exact size the
 * brief asked for.
 *
 * These are served from `public/photos/` rather than WordPress: they arrived as
 * files, not as media-library uploads, and shipping them with the build keeps
 * the size guarantee intact. If they are later uploaded to WordPress, move the
 * entries into `media` above and delete the files — nothing else changes.
 *
 * The key is the placement; the comment is the spec reference.
 */
const photoFile = (name: string) => `/photos/${name}`;

export const photo = {
  /** H-01 — homepage hero slider, seven slides in order. */
  heroHospitalFront: photoFile('h-01-1-hospital-front.webp'),
  heroCampus: photoFile('h-01-2-campus.webp'),
  heroCollegeBlock: photoFile('h-01-3-college-block.webp'),
  heroWardRound: photoFile('h-01-4-ward-round.webp'),
  // Mirrored (Nov 2026) so the therapist and patient sit on the right, clear of banner text.
  heroAbhyanga: photoFile('h-01-5-abhyanga-clean.webp'),
  heroAbhyangaDroni: photoFile('h-01-8-abhyanga-droni-hd.webp'),
  heroEyeClinic: photoFile('h-01-6-eye-clinic.webp'),
  heroShirodhara: photoFile('h-01-7-shirodhara.webp'),
  /** Slides 3 and 4 of the home hero, supplied Dec 2026. */
  heroAbhyangaTherapists: photoFile('h-01-9-abhyanga-therapists.webp'),
  heroShirodharaPouring: photoFile('h-01-11-shirodhara-raised.webp'),

  /** Face massage — the WordPress photo with the therapist's necklaces and shirt buttons removed (Nov 2026). */
  faceMassage: photoFile('h-02-face-massage.webp'),

  /** H-08 — "Why Choose Us" panel, right column. */
  whyChooseUs: photoFile('h-08-why-choose-us.webp'),
  /** H-11 — consultation, used by the FAQs banner. */
  consultation: photoFile('h-11-consultation.webp'),
  onlineConsultationBanner: photoFile('o-03-online-consultation-banner.webp'),

  /** A-01 / A-02 / A-03 — About Us. */
  aboutBanner: photoFile('a-01-about-banner.webp'),
  campusPortrait: photoFile('a-02-campus-portrait.webp'),
  hospitalEntrance: photoFile('a-02-hospital-entrance-graded.webp'),
  campusAerial: photoFile('a-03-campus-aerial.webp'),
  /** Yoga & Naturopathy hero — AI-generated. */
  meditationHero: photoFile('y-03-meditation-hero.webp'),
  /** Yoga & Naturopathy hero: real stock photo from Unsplash, free for commercial use. */
  yogaSunriseHero: photoFile('y-04-yoga-sunrise-hero.webp'),

  /** A-06 / A-07 — JSS Mahavidyapeetha. */
  legacyBanner: photoFile('a-06-legacy-banner.webp'),
  founderPortrait: photoFile('a-07-founder-portrait-hd.webp'),
  mahavidyapeethaBuilding: photoFile('a-08-mahavidyapeetha-building.webp'),
  /** AI-generated; the doctor is turned away so nobody passes for a real consultant. */
  kayachikitsaConsultation: photoFile('d-09-kayachikitsa-consultation.webp'),
  prasootiConsultation: photoFile('d-12-prasooti-consultation.webp'),
  shalyaConsultation: photoFile('d-10-shalya-consultation.webp'),
  kaumarabhrityaConsultation: photoFile('d-11-kaumarabhritya-consultation.webp'),
  /** Swasthavritta hero — AI-generated. */
  swasthavrittaConsultation: photoFile('d-13-swasthavritta-consultation.webp'),
  /** Shalakyatantra hero — AI-generated. */
  shalakyaEyeExamination: photoFile('d-14-shalakya-eye-examination.webp'),
  /** D-17 to D-24 — department page heroes, supplied Dec 2026; each photo sits on the right of a dark canvas. */
  kayachikitsaHero: photoFile('d-17-kayachikitsa-hero.webp'),
  panchakarmaHero: photoFile('d-18-panchakarma-hero.webp'),
  shalakyatantraHero: photoFile('d-19-shalakyatantra-hero.webp'),
  prasootiHero: photoFile('d-20-prasooti-hero.webp'),
  shalyatantraHero: photoFile('d-21-shalyatantra-hero.webp'),
  kaumarabhrityaHero: photoFile('d-22-kaumarabhritya-hero.webp'),
  swasthavrittaHero: photoFile('d-24-swasthavritta-hero.webp'),
  /** Facilities hero — AI-generated; not one of the hospital's actual rooms. */
  facilitiesRoomHero: photoFile('f-13-private-room-hero.webp'),
  /** Visha Chikitsa hero — AI-generated. */
  vishaChikitsaConsultation: photoFile('d-15-visha-chikitsa-examination.webp'),

  /** A-10 / A-11 / A-12 — JSS Ayur Pharma. */
  ayurPharmaBanner: photoFile('a-10-ayur-pharma-herbs.webp'),
  pharmacyUnit: photoFile('a-11-pharmacy-counter-cropped.webp'),
  ingredients1: photoFile('a-12-ingredients-1.webp'),
  ingredients2: photoFile('a-12-ingredients-2.webp'),
  ingredients3: photoFile('a-12-ingredients-3.webp'),

  /** A-14 / A-15 — Physiotherapy. */
  physiotherapyBanner: photoFile('a-16-physiotherapy-treadmill.webp'),
  physiotherapyBand: photoFile('a-15-physiotherapy-band.webp'),

  /** Facilities — clinical care units, supplied by the hospital Nov 2026 (WhatsApp, 1280×960). */
  unitEcg: photoFile('f-10-ecg.webp'),
  unitCasualty: photoFile('f-11-casualty.webp'),
  unitNewbornCare: photoFile('f-12-newborn-care.webp'),
  /** O-01 / O-02 — OPD & Departments. */
  opdBanner: photoFile('o-01-opd-banner.webp'),
  /** AI-generated heroes, wall extended on the left for the copy. opdBanner and heroHospitalFront are the real photos they replaced. */
  opdWelcome: photoFile('o-04-opd-welcome.webp'),
  contactReception: photoFile('c-02-contact-reception-counter.webp'),
  opdPortrait: photoFile('o-02-consultation-portrait.webp'),

  /** D-01 — Shalyatantra operation theatre, from the hospital's About document (Nov 2026, 940×627). */
  shalyaTheatre: photoFile('d-01-shalya-theatre.webp'),

  /** S-01 — Speciality Clinics (also the Our Doctors banner). */
  specialitiesBanner: photoFile('s-01-specialities-banner.webp'),

  /** One per speciality clinic, from the hospital's own photos. Piles and Neuro repeat the Shalyatantra and Panchakarma OPD photos; Maggot Debridement uses unitCasualty until a wound-care photo is supplied. */
  clinicParkinsons: photoFile('s-15-parkinsons-clinic.webp'),
  clinicCancerSupportive: photoFile('s-16-cancer-supportive-clinic.webp'),
  clinicHeadacheMigraine: photoFile('s-17-headache-migraine-clinic.webp'),
  clinicLiver: photoFile('s-18-liver-clinic.webp'),
  clinicFemaleInfertility: photoFile('s-19-female-infertility-clinic.webp'),
  clinicPrakruthiWellness: photoFile('s-20-prakruthi-wellness-clinic.webp'),
  clinicPilesFistula: photoFile('s-24-piles-fistula-clinic.webp'),
  clinicArthritis: photoFile('s-21-arthritis-clinic.webp'),
  clinicManasaRoga: photoFile('s-22-manasa-roga-clinic.webp'),
  clinicNeuro: photoFile('s-25-neuro-clinic.webp'),
  /** The Prakruthi for Wellness photo on a dark canvas, like the department heroes. */
  specialitiesHero: photoFile('s-29-specialities-hero.webp'),

  /** W-01 to W-07 — wellness programs, AI-generated (Dec 2026). */
  programPanchakarma: photoFile('w-01-panchakarma.webp'),
  /** Enlarged crop of w-01 for the tall card on /wellness-packages. */
  programPanchakarmaPortrait: photoFile('w-01-panchakarma-portrait.webp'),
  programDetoxification: photoFile('w-02-detoxification.webp'),
  programWeightLoss: photoFile('w-03-weight-loss.webp'),
  programRasayana: photoFile('w-04-rasayana.webp'),
  programStressManagement: photoFile('w-05-stress-management.webp'),
  programVasanthaVamana: photoFile('w-06-vasantha-vamana.webp'),
  programMigraineRelief: photoFile('w-07-migraine-relief.webp'),
  /** W-09 to W-14 — /wellness-packages program cards and medicines section, supplied Dec 2026. */
  cardPanchakarma: photoFile('w-09-panchakarma-card.webp'),
  cardRasayana: photoFile('w-10-rasayana-card.webp'),
  cardStressManagement: photoFile('w-11-stress-management-card.webp'),
  cardVasanthaVamana: photoFile('w-12-vasantha-vamana-card.webp'),
  cardMigraineRelief: photoFile('w-13-migraine-relief-card.webp'),
  medicineHerbs: photoFile('w-14-medicine-herbs.webp'),
  /** Herbal powder massage — the home page Weight Loss card. */
  weightLossUdwarthana: photoFile('w-15-udwarthana.webp'),
  /** Packages & Treatments hero — three-photo collage on cream, supplied Dec 2026. */
  wellnessHero: photoFile('w-08-wellness-hero.webp'),

  /** Staff page hero — the hospital team at the entrance, supplied Dec 2026. */
  staffGroup: photoFile('d-16-staff-group.webp'),

  /** T-01 / T-04 — Treatments. */
  treatmentsBanner: photoFile('t-01-treatments-banner.webp'),
  panchakarmaBand: photoFile('t-04-panchakarma-band.webp'),

  /** Y-01 — Gallery banner. */
  galleryBanner: photoFile('y-01-gallery-banner.jpg'),
  galleryWard: photoFile('g-01-general-ward.webp'),
  galleryHerbalGarden: photoFile('g-02-herbal-garden-entrance.webp'),
  galleryPrivateRoom: photoFile('g-03-private-room.webp'),
  galleryTwinRoom: photoFile('g-04-twin-room.webp'),
  gallerySpaciousRoom: photoFile('g-06-spacious-room.webp'),
  galleryOperationTheatre: photoFile('g-05-operation-theatre.webp'),
  /** jssamch.org's Ultra Deluxe photo, upscaled ×4 with Real-ESRGAN. */
  roomUltraDeluxe: photoFile('f-01-ultra-deluxe-hd.webp'),

  /** X-01 — Transparency banner, shared by Staff, Attendance and Waste data. */
  transparencyBanner: photoFile('x-01-transparency-banner.webp'),

  /**
   * Poster frames for the video testimonials, pulled from the clips themselves
   * so the card matches the first thing the viewer sees on play. Vertical 9:16
   * to match the footage. Re-grab these if a clip is re-edited.
   */
  storyAbhishek: photoFile('story-abhishek-jain.webp'),
  storyBaby: photoFile('story-baby.webp'),
  storySrinivas: photoFile('story-srinivas.webp'),
  storyTpSingh: photoFile('story-tp-singh.webp'),
} as const;

/* -------------------------------------------------------------------------- */
/* Archive photography from jssamch.org                                       */
/* -------------------------------------------------------------------------- */

const jssamch = (path: string) => `https://jssamch.org/wp-content/uploads/${path}`;

/**
 * Genuine photographs of the hospital, sourced from the institution's
 * long-running site jssamch.org (same organisation, same campus).
 *
 * These are real rooms, real therapies and real staff — they replace AI
 * placeholders in the slots where the subject matches exactly. Each entry was
 * opened and checked before being mapped, and every URL was verified to return
 * 200. jssamch.org is allowlisted for next/image in next.config.ts.
 *
 * If these ever need to live on the primary CMS, re-upload them to the
 * Cloudways WordPress media library and move the entries into `media` above.
 */
export const archive = {
  /** Abhyanga — therapist performing a full-body oil massage on a Droni. */
  therapyAbhyanga: jssamch('2016/08/jssamch_g7-22.jpg'),
  /** Patra Pinda Sweda (Kizhi) — warm herbal bolus massage. */
  therapyKizhi: jssamch('2016/08/jssamch_g7-89.jpg'),
  /** Udwarthana — herbal powder therapy. */
  therapyUdwarthana: jssamch('2016/08/jssamch_g7-90-1.jpg'),
  /** Nasya — medicated nasal administration. */
  therapyNasya: jssamch('2016/08/jssamch_g7-81.jpg'),

  /** Consultant and nurse reviewing an in-patient on the ward. */
  wardRound: jssamch('2016/08/jssamch_g7-5.jpg'),
  /** Nursing station with staff on duty. */
  nursingStation: jssamch('2016/08/jssamch_g7-71.jpg'),

  /** Deluxe room — air conditioning, television, wardrobe. */
  roomDeluxe: jssamch('2016/08/jssamch_g7-3.jpg'),
  /** Ultra deluxe suite — bedroom plus a seating area. */
  roomUltraDeluxe: jssamch('2016/08/jssamch_g7-2.jpg'),

  /** The in-house pharmacy counter. */
  pharmacyCounter: jssamch('2016/08/jssamch_g7-9.jpg'),
  /** Main lobby atrium with the ceremonial lamp. */
  lobby: jssamch('2016/08/jssamch_g7-11.jpg'),
  /** Reception desk, carved in wood with the hospital name in Kannada. */
  reception: jssamch('2016/08/jssamch_g7-29.jpg'),
  /** Front-office reception hall. */
  receptionHall: jssamch('2016/08/jssamch_g7-14.jpg'),

  /** Doctors and students studying plants in the campus herbal garden. */
  herbalGarden: jssamch('2018/02/JSS-Ayurveda.garden.jpg'),
  /** International Day of Yoga 2025 — mass yoga session on campus. */
  yogaDay: jssamch(
    '2025/06/International-Day-of-Yoga-IDY-2025-YOGA-SANGAM-%E2%80%93-a-special-yoga-program-was-successfully-conducted-by-JSS-Ayurveda-Medical-College-Hospital-9.jpg',
  ),
} as const;
