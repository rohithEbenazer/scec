import { Category } from '../../../shared/types';

export const MASTER_CATEGORIES: Category[] = [
  {
    id: 'hematology',
    name: 'Hematology',
    slug: 'hematology',
    description: 'Cellular blood components including red cells, white cells, platelets, hemoglobin, indices, and coagulation pathways.',
    subcategories: ['Complete Blood Count', 'Red Cell Indices', 'Coagulation & Hemostasis', 'Bone Marrow'],
    icon: 'Droplet',
    testCount: 14
  },
  {
    id: 'clinical-chemistry',
    name: 'Clinical Chemistry & Biochemistry',
    slug: 'clinical-chemistry',
    description: 'Metabolic panels, blood glucose, electrolytes, proteins, enzymes, renal function, and fluid balance markers.',
    subcategories: ['Metabolic Panels', 'Electrolytes', 'Renal Function', 'Glycemic Markers'],
    icon: 'Activity',
    testCount: 15
  },
  {
    id: 'liver',
    name: 'Liver Function (Hepatic)',
    slug: 'liver',
    description: 'Hepatocellular injury enzymes, biliary excretion markers, synthetic proteins, and bilirubin fractionations.',
    subcategories: ['Transaminases', 'Biliary Enzymes', 'Synthetic Proteins', 'Bilirubin'],
    icon: 'HeartPulse',
    testCount: 10
  },
  {
    id: 'lipid-profile',
    name: 'Lipid Profile & Cardiovascular Risk',
    slug: 'lipid-profile',
    description: 'Circulating lipids, atherogenic lipoproteins, apolipoproteins, and cardiovascular risk screening markers.',
    subcategories: ['Cholesterol Fractionation', 'Triglycerides', 'Apolipoproteins'],
    icon: 'ShieldAlert',
    testCount: 8
  },
  {
    id: 'endocrinology',
    name: 'Endocrinology & Hormones',
    slug: 'endocrinology',
    description: 'Thyroid, adrenal, pituitary, pancreatic, and reproductive hormone assays.',
    subcategories: ['Thyroid Panel', 'Adrenal Axis', 'Reproductive Hormones', 'Pituitary Hormones'],
    icon: 'Flame',
    testCount: 16
  },
  {
    id: 'vitamins-minerals',
    name: 'Vitamins, Minerals & Micronutrients',
    slug: 'vitamins-minerals',
    description: 'Essential micronutrients, fat-soluble & water-soluble vitamins, serum electrolytes, and iron storage markers.',
    subcategories: ['Vitamins', 'Iron Studies', 'Serum Minerals', 'Trace Elements'],
    icon: 'Sun',
    testCount: 12
  },
  {
    id: 'immunology',
    name: 'Immunology & Serology',
    slug: 'immunology',
    description: 'Autoantibodies, systemic inflammation proteins, rheumatoid markers, and immunoglobulin quantitations.',
    subcategories: ['Autoimmune Markers', 'Inflammatory Markers', 'Immunoglobulins'],
    icon: 'ShieldCheck',
    testCount: 10
  },
  {
    id: 'microbiology',
    name: 'Microbiology & Pathogens',
    slug: 'microbiology',
    description: 'Bacterial, fungal, and viral cultures, antibiotic susceptibility testing, and molecular diagnostic panels.',
    subcategories: ['Blood Cultures', 'Urine Cultures', 'Swab Cultures', 'Susceptibility Testing'],
    icon: 'Bug',
    testCount: 10
  },
  {
    id: 'infectious-disease',
    name: 'Infectious Diseases',
    slug: 'infectious-disease',
    description: 'Serological antibody/antigen testing, viral PCR assays, hepatitis panels, HIV 4th gen, and STD screens.',
    subcategories: ['Viral Serology', 'Hepatitis Panel', 'STDs', 'Parasitic Assays'],
    icon: 'Thermometer',
    testCount: 12
  },
  {
    id: 'urinalysis',
    name: 'Urinalysis & Kidney Diagnostics',
    slug: 'urinalysis',
    description: 'Physical, chemical dipstick, microscopic urinalysis, microalbuminuria ratios, and 24-hour urine clearance.',
    subcategories: ['Chemical Dipstick', 'Urine Microscopy', 'Microalbuminuria', '24-Hour Clearance'],
    icon: 'TestTube',
    testCount: 8
  },
  {
    id: 'tumor-markers',
    name: 'Tumor Markers & Oncology',
    slug: 'tumor-markers',
    description: 'Circulating oncofetal antigens, glycoprotein tumor markers, hormone-producing neoplasm markers, and biopsies.',
    subcategories: ['Prostate Markers', 'GI Oncofetal Antigens', 'Gynecological Markers', 'Biopsy Stains'],
    icon: 'Target',
    testCount: 8
  },
  {
    id: 'cardiac',
    name: 'Cardiac Biomarkers',
    slug: 'cardiac',
    description: 'High-sensitivity myocardial necrosis troponins, ventricular stretch natriuretic peptides, and cardiac enzymes.',
    subcategories: ['Myocardial Necrosis', 'Heart Failure Markers', 'Cardiac Enzymes'],
    icon: 'Heart',
    testCount: 6
  },
  {
    id: 'genetics',
    name: 'Genetics & Molecular Diagnostics',
    slug: 'genetics',
    description: 'Karyotype analysis, germline mutation PCR assays, hereditary cancer risk panels, and thrombophilia genetics.',
    subcategories: ['Cytogenetics', 'Hereditary Panels', 'Thrombophilia PCR'],
    icon: 'Dna',
    testCount: 6
  },
  {
    id: 'diagnostics-imaging',
    name: 'Diagnostic Procedures & Imaging',
    slug: 'diagnostics-imaging',
    description: 'Non-blood diagnostic modalities including ECG, echocardiograms, CXR, CT scans, MRI, EGD, and biopsies.',
    subcategories: ['Cardiopulmonary Procedures', 'Radiographic Imaging', 'Endoscopy & Biopsy', 'Neurological Studies'],
    icon: 'FileText',
    testCount: 12
  }
];
