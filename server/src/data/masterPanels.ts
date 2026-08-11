import { TestPanel } from '../../../shared/types';

export const MASTER_PANELS: TestPanel[] = [
  {
    id: 'cmp-panel',
    name: 'Comprehensive Metabolic Panel (CMP)',
    slug: 'comprehensive-metabolic-panel',
    category: 'Clinical Chemistry & Biochemistry',
    description: '14 essential biochemical markers evaluating liver function, kidney health, blood glucose, electrolytes, and acid-base balance.',
    clinicalRationale: 'Standard health screening and inpatient monitoring panel providing a multi-organ system metabolic overview.',
    includedTestSlugs: [
      'fasting-blood-glucose',
      'sodium',
      'potassium',
      'chloride',
      'bicarbonate',
      'blood-urea-nitrogen',
      'serum-creatinine',
      'alanine-aminotransferase',
      'aspartate-aminotransferase',
      'alkaline-phosphatase',
      'total-bilirubin',
      'serum-albumin',
      'total-protein',
      'serum-calcium'
    ]
  },
  {
    id: 'bmp-panel',
    name: 'Basic Metabolic Panel (BMP)',
    slug: 'basic-metabolic-panel',
    category: 'Clinical Chemistry & Biochemistry',
    description: '8 core analytes evaluating blood sugar, hydration, kidney filtration, and electrolyte equilibrium.',
    clinicalRationale: 'Routine screening for acute illness, dehydration, kidney disease, and fluid/electrolyte disturbances.',
    includedTestSlugs: [
      'fasting-blood-glucose',
      'sodium',
      'potassium',
      'chloride',
      'bicarbonate',
      'blood-urea-nitrogen',
      'serum-creatinine',
      'serum-calcium'
    ]
  },
  {
    id: 'lipid-panel',
    name: 'Standard Lipid Profile Panel',
    slug: 'lipid-profile-panel',
    category: 'Lipid Profile & Cardiovascular Risk',
    description: 'Comprehensive blood lipid assessment evaluating total cholesterol, HDL, LDL, and triglycerides.',
    clinicalRationale: 'Cardiovascular disease risk stratification and therapeutic response monitoring for lipid-lowering therapies.',
    includedTestSlugs: [
      'total-cholesterol',
      'high-density-lipoprotein',
      'low-density-lipoprotein',
      'triglycerides',
      'apolipoprotein-b'
    ]
  },
  {
    id: 'thyroid-panel',
    name: 'Complete Thyroid Assessment Panel',
    slug: 'thyroid-panel',
    category: 'Endocrinology & Hormones',
    description: 'Hormonal panel evaluating pituitary TSH feedback and free circulating thyroid hormones (Free T4 and Free T3).',
    clinicalRationale: 'Comprehensive evaluation of unexplained weight changes, fatigue, palpitations, hypothyroidism, or hyperthyroidism.',
    includedTestSlugs: [
      'thyroid-stimulating-hormone-tsh',
      'free-thyroxine-ft4',
      'free-triiodothyronine-ft3',
      'total-thyroxine-tt4'
    ]
  },
  {
    id: 'liver-panel',
    name: 'Liver Function Panel (LFTs)',
    slug: 'liver-function-panel',
    category: 'Liver Function (Hepatic)',
    description: 'Targeted liver panel measuring transaminases (ALT, AST), biliary enzymes (ALP, GGT), bilirubin, and albumin.',
    clinicalRationale: 'Investigates jaundice, abdominal pain, medication hepatotoxicity, hepatitis, or biliary obstruction.',
    includedTestSlugs: [
      'alanine-aminotransferase',
      'aspartate-aminotransferase',
      'alkaline-phosphatase',
      'gamma-glutamyl-transferase',
      'total-bilirubin',
      'direct-bilirubin',
      'serum-albumin',
      'total-protein',
      'lactate-dehydrogenase'
    ]
  },
  {
    id: 'kidney-panel',
    name: 'Renal Function Panel',
    slug: 'renal-function-panel',
    category: 'Urinalysis & Kidney Diagnostics',
    description: 'Assessment of serum urea, creatinine, eGFR, uric acid, electrolytes, and urine albumin-to-creatinine ratio.',
    clinicalRationale: 'Screening and staging for acute kidney injury (AKI), chronic kidney disease (CKD), and diabetic nephropathy.',
    includedTestSlugs: [
      'blood-urea-nitrogen',
      'serum-creatinine',
      'estimated-gfr',
      'uric-acid',
      'serum-phosphate',
      'urine-albumin-to-creatinine-ratio',
      'urinalysis-dipstick-micro'
    ]
  },
  {
    id: 'anemia-panel',
    name: 'Anemia & Iron Workup Panel',
    slug: 'anemia-iron-panel',
    category: 'Hematology',
    description: 'Combines complete blood count, RBC indices, reticulocytes, ferritin, iron, TIBC, vitamin B12, and folate.',
    clinicalRationale: 'Differential diagnosis of microcytic, normocytic, or macrocytic anemia and iron deficiency.',
    includedTestSlugs: [
      'complete-blood-count',
      'rbc-indices',
      'reticulocyte-count',
      'serum-iron',
      'serum-ferritin',
      'total-iron-binding-capacity',
      'vitamin-b12',
      'serum-folate'
    ]
  },
  {
    id: 'cardiac-panel',
    name: 'Acute Cardiac Biomarker Panel',
    slug: 'cardiac-biomarker-panel',
    category: 'Cardiac Biomarkers',
    description: 'STAT cardiac panel containing high-sensitivity Troponin I/T, CK-MB, BNP, and hs-CRP.',
    clinicalRationale: 'Rapid triage for suspected acute coronary syndrome (ACS), myocardial infarction, and congestive heart failure.',
    includedTestSlugs: [
      'high-sensitivity-troponin',
      'creatine-kinase-mb',
      'b-type-natriuretic-peptide',
      'nt-probnp',
      'c-reactive-protein'
    ]
  }
];
