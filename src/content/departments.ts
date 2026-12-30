import type { SignatureProcedureSlug } from '@/components/shared/SignatureProcedures';
import { consultantOpdDays } from '@/content/clinical';
import { photo } from '@/lib/media';

/**
 * Long-form department pages (/opd/[slug]), written from the department
 * write-ups the hospital sent in November 2026. Keyed by the slug used in
 * `departments` (src/content/clinical.ts), which keeps the short OPD card copy.
 *
 * Swasthavritta comes from the hospital's "Swasthavritta and Yoga" document
 * (December 2026), with its medical claims softened.
 */

export type DepartmentGroup = {
  title: string;
  /** The classical (Sanskrit) name, shown beside the English title. */
  classical?: string;
  intro?: string;
  items: string[];
  note?: string;
};

export type DepartmentClinic = {
  name: string;
  body?: string;
  /** Consultant, day, time, venue — shown as a small definition list. */
  facts?: { label: string; value: string }[];
  items?: string[];
};

export type DepartmentDetail = {
  formalName: string;
  headline: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  intro: string[];
  related?: { label: string; href: string };
  groupsEyebrow: string;
  groupsTitle: string;
  groupsIntro?: string;
  groups: DepartmentGroup[];
  procedures?: {
    eyebrow?: string;
    title: string;
    intro?: string;
    image?: { src: string; alt: string };
    items: { name: string; body?: string; points?: string[] }[];
  };
  signatureProcedure?: { slug: SignatureProcedureSlug; eyebrow: string; title: string; intro: string };
  clinics?: { eyebrow?: string; title: string; intro?: string; items: DepartmentClinic[] };
  closing?: { quote: string; translation?: string; body?: string };
};

export const departmentDetails: Record<string, DepartmentDetail> = {
  kayachikitsa: {
    formalName: 'Department of Kayachikitsa',
    headline: 'Internal medicine for body and mind',
    image: photo.kayachikitsaHero,
    imageAlt: 'A Kayachikitsa doctor talking with an elderly patient',
    imagePosition: '90% center',
    intro: [
      'Kayachikitsa, the foremost branch of Ashtanga Ayurveda, is the Ayurvedic counterpart of General and Internal Medicine. It covers the complete management of disorders affecting the body and mind through a holistic, individualised approach.',
      'Kaya refers to the body and its metabolic functions, particularly Agni (the digestive fire); Chikitsa means treatment. Ayurveda holds the balance of Vata, Pitta and Kapha, and the proper functioning of Agni, to be fundamental to health. Disturbances in these are important contributors to how disease appears and progresses.',
      'The department follows a patient-centred approach that brings classical Ayurvedic principles together with contemporary clinical understanding, caring for both acute and chronic illness with an emphasis on management, prevention, rehabilitation, lifestyle change and overall well-being.',
    ],
    groupsEyebrow: 'Conditions treated',
    groupsTitle: 'A broad spectrum of systemic and lifestyle disorders',
    groups: [
      { title: 'Arthritic & musculoskeletal', items: ['Osteoarthritis', 'Rheumatoid arthritis', 'Gouty arthritis', 'Other spondyloarthropathies'] },
      { title: 'Spine & joints', items: ['Lumbar and cervical spondylosis', 'Disc prolapse', 'Ankylosing spondylitis'] },
      { title: 'Gastrointestinal', items: ['Gastritis', 'Acid-peptic disorders', 'Irritable bowel syndrome', 'Other digestive complaints'] },
      { title: 'Skin & hair', items: ['Psoriasis', 'Atopic dermatitis', 'Eczema', 'Urticaria', 'Acne and pimples', 'Other skin and hair disorders'] },
      { title: 'Neurological & neurodegenerative', items: ['Stroke', "Parkinson's and Parkinson-plus syndromes", 'Other related disorders'] },
      { title: 'Liver & biliary', classical: 'Kamala', items: ['Jaundice', 'Hepatitis', 'Fatty liver', 'Other liver disorders'] },
      { title: 'Metabolic & lifestyle', items: ['Diabetes mellitus', 'Hypertension', 'Hypothyroidism', 'Dyslipidaemia'] },
      { title: 'Autoimmune', items: ['Rheumatoid arthritis', 'Multiple sclerosis', 'SLE', 'Other autoimmune conditions'] },
      { title: 'Respiratory', items: ['Asthma', 'Cough and cold', 'Other related conditions'] },
      { title: 'Renal & urinary', items: ['Kidney stones', 'Urinary infections', 'Chronic kidney disease', 'BPH'] },
      { title: 'Mental health & psychosomatic', items: ['Stress and anxiety disorders', 'Depression', 'Sleep disturbances', 'Other psychological conditions'] },
      { title: 'Geriatric health', items: ["Alzheimer's disease", 'Senile dementia'] },
      { title: 'Blood disorders', items: ['Anaemia', 'Immune disorders'] },
      { title: 'Other acute & chronic', items: ['Fever', 'Allergies'] },
    ],
    procedures: {
      title: 'Treatment offered',
      intro: "Chosen for each patient's condition, constitution and clinical needs.",
      items: [
        { name: 'Panchakarma therapies' },
        { name: 'Detoxification and bio-purification' },
        { name: 'Rejuvenation (Rasayana) therapies' },
        { name: 'Internal and external Ayurvedic medicines' },
        { name: 'Lifestyle management and dietary counselling' },
        { name: 'Preventive healthcare and immunity programmes' },
        { name: 'Mental health counselling and supportive therapies' },
        { name: 'Rehabilitation and supportive care' },
        { name: 'Personalised health promotion and wellness' },
      ],
    },
    clinics: {
      title: 'Speciality clinics & services',
      intro:
        'Dedicated clinics give comprehensive supportive care through condition-specific Ayurvedic treatment, personalised planning, diet and lifestyle guidance, rehabilitation and long-term follow-up.',
      items: [
        { name: 'Cancer Care Clinic', body: 'Supportive Ayurvedic care alongside conventional cancer treatment.' },
        { name: "Parkinson's Disease Clinic", body: "Long-term, individualised management of Parkinson's disease." },
        { name: 'Casualty OPD', body: 'Prompt assessment, emergency management and supportive care for acute medical presentations.' },
        {
          name: 'Out-patient & in-patient care',
          body: 'Individualised clinical assessment and treatment planning, with long-term follow-up and disease management.',
        },
      ],
    },
    closing: {
      quote:
        'Preserving the authenticity of Ayurvedic principles while applying them through clinical practice, education, research and evidence-based care — for better health, longevity and quality of life.',
    },
  },

  panchakarma: {
    formalName: 'Department of Panchakarma',
    headline: 'Detoxification and restorative therapies, prescribed for you',
    image: photo.panchakarmaHero,
    imageAlt: 'A Panchakarma consultant examining a patient’s arm while junior doctors look on',
    imagePosition: '80% center',
    intro: [
      'Panchakarma is a specialised branch of Ayurveda dealing with detoxification and restorative therapies, with an emphasis on maintaining health and treating illness.',
      "The five principal procedures, together with a wide range of supporting therapies (Upakarma), are selected and given according to each person's Prakriti (body constitution), strength, age, digestive capacity and clinical condition.",
      'At JSS Ayurveda Hospital, the department provides comprehensive, individualised care under the supervision of qualified physicians, following classical Ayurvedic principles and patient-safety protocols.',
    ],
    groupsEyebrow: 'The five principal procedures',
    groupsTitle: 'Pancha karma — five ways the body is cleansed',
    groups: [
      { title: 'Vamana', classical: 'Therapeutic emesis', items: [] },
      { title: 'Virechana', classical: 'Therapeutic purgation', items: [] },
      { title: 'Basti', classical: 'Medicated enema', items: [] },
      { title: 'Nasya', classical: 'Nasal administration', items: [] },
      { title: 'Raktamokshana', classical: 'Therapeutic bloodletting', items: [] },
    ],
    clinics: {
      title: 'Neuro Speciality Clinic',
      intro:
        'Integrated rehabilitation through coordinated Ayurvedic therapies, physiotherapy, and speech and hearing services — aimed at improving functional recovery, mobility, communication and quality of life.',
      items: [
        {
          name: 'Neuro Speciality Clinic',
          body: 'Comprehensive, integrated Ayurvedic management for a wide range of neurological conditions.',
          items: [
            'Stroke',
            'Quadriparesis and paraparesis',
            'Post-laminectomy cases with neurological deficits',
            'Cervical and lumbar IVDP with radiculopathy',
            'Sensory neuropathy',
            'Motor neuron disease (MND)',
            "Parkinson's disease",
            'Hypoxic encephalopathy',
            'Multiple sclerosis',
            'Guillain–Barré syndrome (GBS)',
          ],
        },
      ],
    },
  },

  shalakyatantra: {
    formalName: 'Department of PG Studies in Shalakya Tantra',
    headline: 'Ayurvedic care for the eye, ear, nose, throat and mouth',
    image: photo.shalakyatantraHero,
    imageAlt: 'A doctor examining a patient’s eyes with a slit lamp',
    imagePosition: '87% center',
    intro: [
      'Shalakya Tantra provides preventive, promotive and curative care for diseases of the eyes, ears, nose, throat, oral cavity and related structures of the head and neck.',
      'The department combines classical Ayurvedic principles with appropriate modern clinical examination and diagnostics, for accurate assessment and individualised care — with particular emphasis on eye disorders and visual health, ear and hearing problems, nasal and sinus disorders, throat diseases and oral healthcare.',
    ],
    groupsEyebrow: 'Specialised clinical services',
    groupsTitle: 'From vision to voice',
    groups: [
      {
        title: 'Eye disorders',
        classical: 'Netra Roga',
        items: [
          'Refractive errors and visual complaints',
          'Computer vision syndrome and digital eye strain',
          'Dry eye and ocular surface disorders',
          'Allergic eye conditions',
          'Conjunctival disorders',
          'Blepharitis and eyelid disorders',
          'Corneal disorders, including selected corneal opacity and degenerative conditions',
          'Cataract assessment and referral for surgery',
          'Glaucoma screening and referral',
          'Retinal disorders needing evaluation and follow-up',
          'Age-related visual complaints',
          'Headache and eye strain with visual disturbance',
        ],
        note: 'Netra Kriyakalpas such as Netra Tarpana, Seka, Pindi and Bidalaka may be undertaken after clinical assessment, according to established indications and safety protocols.',
      },
      {
        title: 'Ear disorders',
        classical: 'Karna Roga',
        items: [
          'Earache and ear discomfort',
          'Earwax accumulation',
          'Tinnitus (ringing in the ears)',
          'Hearing difficulties needing evaluation',
          'Recurrent ear complaints',
          'Selected external ear disorders',
          'Ear symptoms with upper respiratory conditions',
          'Referral for audiological evaluation or specialised ENT care',
        ],
      },
      {
        title: 'Nasal & sinus disorders',
        classical: 'Nasa Roga',
        items: [
          'Allergic rhinitis (Pratishyaya)',
          'Chronic nasal congestion',
          'Recurrent rhinitis',
          'Sinusitis and sinus complaints',
          'Sneezing and nasal irritation',
          'Nasal dryness and discomfort',
          'Nasal symptoms from environmental allergies',
        ],
        note: 'Nasya Karma may be considered when clinically indicated.',
      },
      {
        title: 'Throat & larynx',
        classical: 'Mukha–Kantha Roga',
        items: [
          'Recurrent sore throat',
          'Pharyngitis and throat irritation',
          'Hoarseness of voice',
          'Tonsillar disorders',
          'Swallowing discomfort needing evaluation',
          'Recurrent upper respiratory complaints',
          'Selected oral and throat mucosal disorders',
        ],
        note: 'Patients who need advanced diagnostics or surgery are referred to the appropriate speciality.',
      },
      {
        title: 'Oral & dental',
        classical: 'Mukha & Danta Roga',
        items: [
          'Mouth ulcers and recurrent aphthous ulcers',
          'Gum (gingival) disorders',
          'Halitosis (bad breath)',
          'Oral mucosal disorders',
          'Burning sensation in the mouth',
          'Selected tongue disorders',
          'Dental and periodontal complaints needing evaluation',
        ],
      },
      {
        title: 'Preventive & promotive care',
        items: [
          'Eye health assessment and visual hygiene counselling',
          'Preventing digital eye strain',
          'Advice on lighting, reading habits and screen use',
          'Ear hygiene and hearing health awareness',
          'Nasal hygiene and allergy prevention',
          'Oral hygiene education',
          'Lifestyle and dietary guidance',
          'Recognising warning signs that need a specialist',
        ],
      },
    ],
    procedures: {
      title: 'Specialised Shalakya procedures',
      intro:
        'Based on classical Shalakya Tantra principles. Every procedure follows clinical assessment, a check for contraindications and the necessary safety precautions.',
      items: [
        { name: 'Netra Kriyakalpa', body: 'Tarpana, Putapaka, Aschyotana and Seka for the eyes, where indicated.' },
        { name: 'Nasya Karma', body: 'Medicated nasal administration for selected conditions.' },
        { name: 'Karna Purana', body: 'Medicated oil retained in the ear, for appropriate indications.' },
        { name: 'Gandusha & Kavala', body: 'Medicated mouth-holding and gargling for oral health.' },
      ],
    },
    clinics: {
      title: 'Academic & clinical training',
      intro:
        'The department trains postgraduate scholars in Ayurvedic ophthalmology, otorhinolaryngology and oral healthcare — so patients are seen in a teaching environment that keeps practice current.',
      items: [
        {
          name: 'Postgraduate programme',
          body: 'Classical texts studied alongside contemporary clinical knowledge.',
          items: [
            'Classical Shalakya Tantra texts',
            'Clinical examination and differential diagnosis',
            'Correlating Ayurvedic and contemporary concepts',
            'Training in Ayurvedic therapeutic procedures',
            'Case discussions, seminars and journal presentations',
            'Clinical research and evidence-based practice',
          ],
        },
      ],
    },
    closing: {
      quote:
        'Promoting sensory health and quality of life through classical knowledge, modern clinical assessment, individualised care, preventive education and postgraduate training.',
    },
  },

  'prasooti-streeroga': {
    formalName: 'Department of PG Studies in Prasuti Tantra & Stree Roga',
    headline: "Women's health at every stage of life",
    image: photo.prasootiHero,
    imageAlt: 'A doctor reading a report with a patient in the OPD',
    imagePosition: '93% center',
    intro: [
      'Prasuti Tantra is the Ayurvedic science of pregnancy, childbirth and maternal care; Stree Roga covers diseases of the female reproductive system.',
      "The department offers comprehensive Ayurvedic and evidence-based care for women from adolescence through the reproductive years, pregnancy, childbirth and menopause — integrating classical principles with modern diagnostics and treatment to support reproductive health, well-being and quality of life.",
    ],
    groupsEyebrow: 'Facilities & services',
    groupsTitle: 'Care from first period to menopause',
    groups: [
      { title: 'Preconception care', classical: 'Garbhadharana', items: ['Counselling and preparation for a healthy conception'] },
      {
        title: 'Antenatal care',
        classical: 'Garbhini Paricharya',
        items: [
          'Comprehensive care for mother and baby',
          'Standardised month-wise pregnancy diet',
          'Planned yoga teaching',
          'Specific Panchakarma therapy as required',
          'Birth management',
        ],
      },
      {
        title: 'Postnatal care',
        classical: 'Sutika Paricharya',
        items: ['Ayurvedic postpartum recovery', 'Specific diet, Panchakarma and yoga protocol'],
      },
      {
        title: 'Menstrual health clinic',
        items: ['Irregular menstruation', 'Dysmenorrhoea (painful periods)', 'Heavy menstrual bleeding', 'Scanty menstruation'],
      },
      { title: 'PCOS / PCOD', items: ['Individualised care for hormonal and menstrual disturbances'] },
      { title: 'Infertility', items: ['Evaluation and Ayurvedic management of female infertility'] },
      { title: 'Uterine fibroids', items: ['Consultation and individualised treatment'] },
      { title: 'Leucorrhoea', items: ['Evaluation and treatment of abnormal vaginal discharge with Ayurvedic local therapies'] },
      { title: 'Adolescent gynaecology', items: ['Counselling and care for menstrual and puberty-related concerns'] },
      { title: 'Menopausal care', items: ['Holistic management of menopausal symptoms'] },
      { title: 'Recurrent pregnancy loss', items: ['Evaluation and counselling'] },
      { title: 'Urinary tract infections', items: ['Comprehensive care for UTI'] },
    ],
    procedures: {
      title: 'Specialised Ayurvedic procedures',
      intro:
        'Panchakarma and specialised local procedures are provided wherever indicated, based on individual assessment — alongside preventive gynaecology, lifestyle and dietary counselling, yoga and health education.',
      items: [
        { name: 'Yoni Prakshalana', body: 'Vaginal cleansing procedures.' },
        { name: 'Yoni Pichu', body: 'Local therapeutic application.' },
        { name: 'Uttara Basti', body: 'A specialised procedure, when indicated.' },
        { name: 'Matra Basti', body: 'And other indicated Basti therapies.' },
        { name: 'Yoni Purana' },
        { name: 'Yoni Varti' },
        { name: 'Yoni Dhupana' },
        { name: 'Kshara Karma' },
        { name: 'Agni Karma' },
      ],
    },
    clinics: {
      title: 'Special OPDs',
      items: [
        {
          name: 'Infertility OPD',
          body: 'A specialised clinic for comprehensive Ayurvedic evaluation and individualised management of infertility of diverse causes — including women with previous unsuccessful IVF attempts — with the aim of improving reproductive health and conception outcomes.',
          facts: [{ label: 'Consultant', value: 'Dr. Usha D T' }],
        },
        {
          name: 'Peripheral OPD — JSS Women’s College',
          body: 'Consultation for students and staff at the Saraswathipuram campus.',
          facts: [
            { label: 'Consultant', value: 'Dr. Nanda K O' },
            { label: 'Day', value: 'Every Thursday' },
            { label: 'Time', value: '10:00 AM – 1:00 PM' },
          ],
        },
        {
          name: 'Peripheral OPD — JSS Women’s Polytechnic',
          body: 'Consultation at the SJCE campus.',
          facts: [
            { label: 'Consultant', value: 'Dr. Jyothika Hublikar' },
            { label: 'Day', value: 'Every Friday' },
            { label: 'Time', value: '10:00 AM – 1:00 PM' },
          ],
        },
      ],
    },
    closing: {
      quote: 'Matritva Samvardhanam, Stree Swasthya Rakshanam',
      translation: "Nurturing motherhood, protecting women's health.",
    },
  },

  shalyatantra: {
    formalName: 'Department of Shalyatantra',
    headline: 'Ayurvedic surgery and para-surgery, with a modern OT',
    image: photo.shalyatantraHero,
    imageAlt: 'A Shalyatantra consultant writing a prescription for an elderly patient',
    imagePosition: 'right center',
    intro: [
      'Shalyatantra is a well-established surgical department offering comprehensive Ayurvedic surgical care integrated with contemporary surgical principles. It runs dedicated in-patient and out-patient units, supported by a fully equipped Major Operation Theatre where a wide range of major and minor procedures are performed routinely.',
      'The department has extensive expertise in anorectal disorders through Ksharasutra therapy and other classical para-surgical procedures. Major surgery — haemorrhoidectomy, hernia repair, amputations, disarticulations, excisions, fasciotomies and wound debridement — is regularly undertaken, and chronic and complex wounds are managed with Maggot Debridement Therapy as part of routine practice.',
      'With its infrastructure, experienced faculty and specialised clinics, the department serves as a referral centre for advanced Ayurvedic surgical and para-surgical care, as well as for teaching and research.',
    ],
    groupsEyebrow: 'Surgical services',
    groupsTitle: 'What the department treats',
    groups: [
      {
        title: 'Anorectal disorders',
        items: ['Piles (haemorrhoids)', 'Anal fistula', 'Anal fissure', 'Fistulous tracts and sinuses'],
      },
      {
        title: 'Major surgery',
        items: ['Haemorrhoidectomy', 'Hernia repair', 'Amputations and disarticulations', 'Excision procedures', 'Fasciotomies', 'Wound debridement'],
      },
      {
        title: 'Wounds',
        items: ['Diabetic foot ulcers', 'Pressure sores', 'Chronic and non-healing wounds'],
      },
      {
        title: 'Swellings & growths',
        items: ['Sebaceous cysts', 'Lipomas', 'Warts and corns', 'Other localised growths'],
      },
      {
        title: 'Pain & musculoskeletal',
        items: ['Joint pain', 'Muscle pain', 'Other localised painful conditions'],
      },
    ],
    procedures: {
      title: 'Para-surgical procedures',
      intro: 'Each procedure is chosen for the patient’s specific condition and carried out under qualified medical supervision.',
      image: {
        src: photo.shalyaTheatre,
        alt: 'Surgeons operating in the Shalyatantra operation theatre',
      },
      items: [
        {
          name: 'Agnikarma',
          body: 'Controlled heat applied briefly to selected points with a specially heated instrument. Commonly used for joint pain, muscle pain and other localised pain, and may relieve pain and stiffness.',
        },
        {
          name: 'Ksharakarma',
          body: 'A specially prepared herbal alkaline medicine (Kshara) applied to remove unhealthy tissue — used for piles, anal fistula, fissure, warts, corns and certain localised growths.',
        },
        {
          name: 'Ksharasutra',
          body: 'A medicated thread coated with herbal and alkaline substances that gradually treats unhealthy tissue while supporting natural healing — for fistulous tracts, certain cysts and sinuses. Done in stages with regular review.',
        },
        {
          name: 'Jalaukavacharana',
          body: 'Leech therapy: selected medicinal leeches draw a small amount of blood to ease pain, swelling and local inflammation — used for some skin disorders, swellings and inflammatory conditions.',
        },
        {
          name: 'Siravyadha',
          body: 'Therapeutic venesection: a small amount of blood is removed from a selected vein with sterile technique, after assessing suitability. Performed only by a qualified Ayurvedic physician.',
        },
        {
          name: 'Chedana Karma',
          body: 'Surgical excision of abnormal tissue such as sebaceous cysts, lipomas and other localised growths, aiming to prevent recurrence and promote healing.',
        },
        {
          name: 'Maggot Debridement Therapy',
          body: 'Medically sterilised maggots remove dead or infected tissue while leaving healthy tissue largely untouched — for diabetic foot ulcers, pressure sores and chronic wounds where routine care is not enough.',
        },
      ],
    },
    clinics: {
      title: 'Dedicated clinics',
      items: [
        {
          name: 'Maggot Debridement Therapy Clinic',
          body: 'For chronic and non-healing wounds — diabetic foot ulcers, pressure sores and other wounds that have not responded to routine care.',
        },
        {
          name: 'Anushastra OPD',
          body: 'An exclusive OPD for Ayurvedic para-surgical procedures — Ksharakarma, Agnikarma, Jalaukavacharana and Siravyadha — for a wide range of surgical and musculoskeletal disorders.',
        },
      ],
    },
  },

  kaumarabhritya: {
    formalName: 'Department of PG Studies in Kaumarabhritya (Bala Roga)',
    headline: 'Comprehensive Ayurvedic healthcare for children',
    image: photo.kaumarabhrityaHero,
    imageAlt: 'A Kaumarabhritya consultant speaking with a family in the OPD',
    imagePosition: '92% center',
    intro: [
      'Kaumarabhritya is the Ayurvedic speciality dedicated to child health, providing preventive, promotive and curative care for infants, children and adolescents.',
      'The department combines classical Ayurvedic principles with evidence-based paediatric assessment and diagnostics, with particular emphasis on nutrition, immunity, growth and development, neurodevelopmental disorders and childhood illness.',
    ],
    groupsEyebrow: 'Specialised clinical services',
    groupsTitle: 'Care for every stage of growing up',
    groups: [
      {
        title: 'Neurodevelopmental & neurological',
        items: [
          'Autism Spectrum Disorder (ASD)',
          'ADHD',
          'Cerebral palsy',
          'Developmental and global developmental delay',
          'Speech and language delay',
          'Intellectual disability',
          'Learning and behavioural difficulties',
          'Epilepsy and seizure disorders',
          'Neuromuscular disorders, including DMD',
        ],
      },
      {
        title: 'General paediatric care',
        items: [
          'Recurrent respiratory infections',
          'Bronchial asthma (Tamaka Shwasa)',
          'Allergic disorders',
          'Recurrent cough and cold',
          'Constipation, indigestion and abdominal complaints',
          'Nutritional deficiencies and anaemia',
          'Poor appetite and failure to thrive',
          'Childhood obesity and undernutrition',
          'Skin disorders',
          'Worm infestations',
          'Recurrent infections and low immunity',
          'Sleep and behavioural concerns',
        ],
      },
      {
        title: 'Growth, development & nutrition',
        items: [
          'Monitoring physical growth and milestones',
          'Nutritional status and dietary needs',
          'Infant and young child feeding guidance',
          'Breastfeeding and complementary feeding counselling',
          'Personalised diet advice',
          'Early identification of developmental delay',
        ],
      },
      {
        title: 'Swarnaprashana',
        classical: 'Every month',
        items: [
          'Monthly Swarnaprashana administration',
          'Paediatric health check and parental counselling',
          'Guidance on nutrition, hygiene and healthy habits',
        ],
      },
      {
        title: 'Neonatal care',
        items: ['Assessment, monitoring and supportive care for babies born at the hospital'],
      },
    ],
    procedures: {
      title: 'How we treat',
      items: [
        {
          name: 'Specialised physicians',
          body: 'Experienced Ayurvedic paediatricians providing expert consultation, assessment and individualised treatment.',
        },
        {
          name: 'Panchakarma for children',
          body: "Disease-specific procedures tailored to each child's age, health and clinical needs, after medical assessment.",
        },
      ],
    },
    signatureProcedure: {
      slug: 'swarnaprashana',
      eyebrow: 'Swarnaprashana',
      title: 'Monthly Swarnaprashana for children',
      intro: 'Given at the hospital every month on Pushya Nakshatra day, with a paediatric health check and guidance for parents.',
    },
    clinics: {
      title: 'AYURVANI — satellite OPD',
      intro:
        'A specialised out-patient service at the JSS Institute of Speech and Hearing, Mysuru, for children with speech, communication and neurodevelopmental difficulties — bringing Ayurveda and speech-and-hearing rehabilitation together.',
      items: [
        {
          name: 'AYURVANI',
          body: 'Early identification, individualised care, functional improvement and family-centred support.',
          facts: [{ label: 'Venue', value: 'JSS Institute of Speech and Hearing, Mysuru' }],
          items: [
            'Speech and language delay',
            'Autism Spectrum Disorder',
            'Developmental and global developmental delay',
            'Cerebral palsy',
            'ADHD and other neurodevelopmental conditions',
            'Parental counselling and guidance',
            'Coordination with speech and language therapy',
          ],
        },
      ],
    },
    closing: {
      quote:
        "Supporting every child's journey towards better health, optimal growth and development, and a better quality of life.",
    },
  },
  swasthavritta: {
    formalName: 'Department of Swasthavritta & Yoga',
    headline: 'Staying well, the Ayurvedic way',
    image: photo.swasthavrittaHero,
    imageAlt: 'A Swasthavritta consultant talking with two patients across a desk',
    imagePosition: '90% center',
    intro: [
      'The first aim of Ayurveda is to protect the health of healthy people and to prevent disease. Swasthavritta is the branch devoted to it.',
      'Ayurveda regards health as the foundation for the four goals of life: right conduct (Dharma), prosperity (Artha), fulfilment (Kama) and liberation (Moksha). Swasthavritta sets out the rules and routines that maintain that health. Modern medicine knows the same field as preventive and social medicine, or community medicine.',
      'The department puts these principles into practice through naturopathy, yoga, diet and acupuncture. Care begins with a consultation covering your lifestyle, medical history and emotional state, along with a physical examination. If you already take medicines, tell the doctor, so that your care is planned around them.',
    ],
    related: { label: 'Yoga timings and sessions', href: '/yoga-naturopathy' },
    groupsEyebrow: 'Naturopathy & diet',
    groupsTitle: 'Natural therapies and food that support healing',
    groupsIntro:
      'Naturopathy works with nature, and with the body’s own ability to heal. It looks at the person as a whole and aims to address the root cause of an illness, not only its symptoms.',
    groups: [
      { title: 'Hydrotherapy', items: ['Immersion bath', 'Spinal bath', 'Hip bath', 'Arm and foot bath', 'Steam bath'], note: 'The healing potential of water, used in different forms.' },
      { title: 'Mud therapy', items: ['Full-body mud bath', 'Mud packs', 'Fomentations'], note: 'Mud, one of the five elements of nature, applied to the body.' },
      { title: 'Manual therapy', items: ['Oil massage', 'Salt glow massage'], note: 'Hands-on therapies that support better blood circulation.' },
      { title: 'Fasting therapy', items: ['Specific juices', 'Vegetable soups'], note: 'Therapeutic fasting that rests the digestive system, planned to suit your condition.' },
      {
        title: 'Naturopathic diet',
        items: [
          'Fresh raw vegetables and seasonal fruits',
          'Steamed and cooked vegetables',
          'Fresh herbs and spices',
          'Whole grains',
          'Legumes and pulses',
          'Milk, curd and buttermilk',
          'Water, herbal teas and fresh juices',
        ],
        note: 'Food as close to its natural state as possible, free of chemical additives and preservatives, and cooked in ways that keep its nutrients.',
      },
    ],
    procedures: {
      eyebrow: 'Yoga therapy',
      title: 'Yoga practices',
      intro: 'Yoga used as a therapeutic tool within your treatment, taught so that you can continue the practice at home.',
      items: [
        {
          name: 'Yogic Kriya',
          body: 'Cleansing practices that act mainly on the respiratory and digestive systems.',
          points: [
            'Neti (Jala Neti and rubber Neti) clears mucus from the nasal passage so that air flows freely',
            'Vaman Dhauti cleanses the upper digestive tract',
            'Laghu Shankha Prakshalana cleanses the digestive tract and colon',
          ],
        },
        {
          name: 'Yogasana',
          body: 'Postures that build strength, awareness and stability in body and mind, including asanas chosen for specific conditions.',
          points: [
            'Stretches and strengthens the major muscle groups and improves flexibility',
            'Supports blood circulation, metabolism and the working of the internal organs',
            'Encourages good posture and spinal alignment',
            'Relaxes the nervous system and brings calm',
          ],
        },
        {
          name: 'Pranayama',
          body: 'Conscious control of the breath, taught correctly so that it becomes a lasting habit.',
          points: [
            'Helps shift the nervous system from fight-or-flight to a calmer state',
            'Supports the breathing capacity of the lungs',
            'Supports heart health and healthy blood pressure',
            'Brings mental clarity, inner peace and balance',
          ],
        },
        {
          name: 'Relaxation',
          body: 'Yoga Nidra, a guided deep relaxation technique.',
          points: ['A helpful tool for coping with day-to-day stress', 'Learn it here and continue the practice at home'],
        },
      ],
    },
    clinics: {
      eyebrow: 'Acupuncture',
      title: 'Where acupuncture may help',
      intro:
        'Acupuncture, a key component of Traditional Chinese Medicine, uses very fine needles inserted through the skin at specific points on the body. In the traditional view it restores the flow of energy, known as Qi (Chi). In modern terms, the needles are thought to stimulate sensory nerves and prompt the release of endorphins, the body’s natural pain-relieving hormones. Our doctors will advise whether it suits you, alongside your regular treatment.',
      items: [
        { name: 'Pain, joints & muscles', items: ['Arthritis', 'Back pain', 'Neck pain', 'Muscle sprain', 'Fibromyalgia', 'Sciatica', 'Headaches', 'Migraine'] },
        { name: 'Respiratory & ENT', items: ['Asthma', 'Bronchitis', 'Common cold', 'Sinusitis', 'Tonsillitis', 'Allergies', 'Tinnitus', 'Vertigo', 'Throat congestion'] },
        { name: 'Digestive', items: ['Abdominal pain', 'Constipation', 'Indigestion', 'Irritable bowel syndrome', 'Acidity', 'Gastritis'] },
        { name: 'Women’s health', items: ['PCOS / PCOD', 'Dysmenorrhoea', 'Irregular periods', 'Premenstrual symptoms', 'Menopausal symptoms'] },
        { name: 'Mind & sleep', items: ['Stress', 'Anxiety', 'Depression', 'Nervousness', 'Insomnia'] },
        { name: 'General', items: ['Hypertension', 'Hypothyroidism', 'Chronic fatigue', 'Urinary incontinence'] },
      ],
    },
    closing: {
      quote: 'Protect the health of the healthy, and prevent disease.',
      translation: 'The first aim of Ayurveda',
    },
  },
  // From the department's scope of service and its OPD notice (December 2026).
  // The notice's "treated successfully" claim, its mention of cancer (not in the
  // scope of service) and the doctors' personal numbers are left out.
  'visha-chikitsa': {
    formalName: 'Department of Agadatantra evum Vidhi Vaidyaka',
    headline: 'Ayurvedic care for the effects of everyday toxins',
    image: photo.vishaChikitsaConsultation,
    imageAlt: 'A doctor examining the skin on a patient’s forearm',
    imagePosition: '62% 15%',
    intro: [
      'Visha Chikitsa, also known as Agadatantra, is one of the eight branches of Ayurveda. It focuses on diseases caused by poisons and toxins of every kind.',
      'These may come from an unhealthy environment, adulterated food, or the bites and stings of creatures, and may be linked to hormonal imbalance. Household chemicals, pesticides, processed food and polluted air and water are everyday examples.',
      'In this newly opened OPD, qualified and experienced physicians assess how these exposures may be contributing to your condition and plan Ayurvedic care to suit you. If you already take medicines or are under another doctor’s care, tell the physician and carry on with that treatment.',
    ],
    groupsEyebrow: 'Scope of service',
    groupsTitle: 'Health problems that may be linked to toxins',
    groups: [
      {
        title: 'Bites & stings',
        items: ['Insect bites and stings', 'Complications after bites and stings', 'Complications after snake bite'],
        note: 'A fresh snake bite or suspected poisoning is an emergency. Go to the nearest emergency hospital at once; do not wait for an OPD visit.',
      },
      { title: 'Skin', items: ['Skin diseases', 'Contact dermatitis'] },
      { title: 'Allergies', items: ['Skin allergies', 'Respiratory allergies'] },
      {
        title: 'Drug-induced toxicity',
        items: ['Unwanted effects of medicines'],
        note: 'Do not stop a prescribed medicine on your own. Bring your prescriptions to the consultation.',
      },
      {
        title: 'Cumulative & combined toxins',
        classical: 'Dushi Visha, Gara Visha',
        items: ['Disorders from toxins that build up over time', 'Disorders from harmful combinations'],
      },
      { title: 'Work-related', items: ['Occupational health problems'] },
      { title: 'Autoimmune', items: ['Autoimmune diseases'] },
      { title: 'Hormonal', items: ['Thyroid disorders', 'PCOD', 'Other endocrine disorders'] },
    ],
    procedures: {
      eyebrow: 'Everyday exposure',
      title: 'Where toxins come from',
      intro: 'Tell the doctor about any of these that are part of your daily life or work.',
      items: [
        { name: 'Household products', body: 'Cosmetics, detergents and bathroom cleaners.' },
        { name: 'Pesticides', body: 'Contact at home, on the farm or through food.' },
        { name: 'Food', body: 'Adulterated food, and too much junk or processed food.' },
        { name: 'Air and water', body: 'Polluted air and polluted water.' },
      ],
    },
    clinics: {
      eyebrow: 'Consultants',
      title: 'Who to see, and when',
      items: [
        {
          name: 'Visha Chikitsa OPD, Room 8',
          body: 'Call the hospital to confirm your consultant’s day before you visit.',
          facts: [
            { label: 'Dr. Pallavi Y.C.', value: consultantOpdDays['dr-pallavi-y-c'] },
            { label: 'Dr. Shashi Bindu', value: consultantOpdDays['dr-shashi-bindu'] },
            { label: 'Dr. Rinchu R.S.', value: consultantOpdDays['dr-rinchu-r-s'] },
          ],
        },
      ],
    },
  },
};

/** WordPress doctor-department slugs that differ from the OPD department slugs. */
const doctorDepartmentAliases: Record<string, string> = {
  'shalakya-tantra': 'shalakyatantra',
  'shalya-tantra': 'shalyatantra',
  swasthavritha: 'swasthavritta',
  'agada-tantra': 'visha-chikitsa',
};

/**
 * Where a doctor's "View department" link goes: the department page, the
 * Yoga & Naturopathy page, or nowhere for non-OPD departments
 * (Dravyaguna, Roganidana, Hospital Administration).
 */
export function departmentHref(doctorDepartmentSlug: string): string | null {
  const slug = doctorDepartmentAliases[doctorDepartmentSlug] ?? doctorDepartmentSlug;
  if (slug in departmentDetails) return `/opd/${slug}`;
  if (slug === 'yoga') return '/yoga-naturopathy';
  return null;
}
