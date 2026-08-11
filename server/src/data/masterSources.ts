import { MedicalSource } from '../../../shared/types';

export const MASTER_SOURCES: MedicalSource[] = [
  {
    id: 'src-medlineplus',
    title: 'MedlinePlus Medical Test Information & Clinical Summaries',
    organization: 'U.S. National Library of Medicine (NIH)',
    url: 'https://medlineplus.gov/lab-tests/',
    sourceType: 'government',
    tier: 1,
    authorityLevel: 1.0,
    accessedDate: '2026-08-01',
    lastVerified: '2026-08-11',
    contentHash: 'a1b2c3d4e5f67890123456789abcdef0',
    status: 'verified',
    claimsSupported: [
      'CBC baseline component specifications and cell indices',
      'BMP & CMP metabolic baseline target ranges',
      'Thyroid TSH feedback mechanism principles',
      'Urinalysis dipstick physical and microscopic limits'
    ]
  },
  {
    id: 'src-cdc',
    title: 'Laboratory Testing and Surveillance Guidelines',
    organization: 'Centers for Disease Control and Prevention (CDC)',
    url: 'https://www.cdc.gov/labquality/',
    sourceType: 'government',
    tier: 1,
    authorityLevel: 1.0,
    accessedDate: '2026-08-01',
    lastVerified: '2026-08-11',
    contentHash: 'b2c3d4e5f67890123456789abcdef01a',
    status: 'verified',
    claimsSupported: [
      'Infectious disease serology 4th generation antigen/antibody timing',
      'Blood culture sepsis detection protocols',
      'STDs nucleic acid amplification testing guidelines'
    ]
  },
  {
    id: 'src-who',
    title: 'WHO Model List of Essential In Vitro Diagnostics',
    organization: 'World Health Organization (WHO)',
    url: 'https://www.who.int/medical_devices/diagnostics/',
    sourceType: 'government',
    tier: 1,
    authorityLevel: 1.0,
    accessedDate: '2026-08-01',
    lastVerified: '2026-08-11',
    contentHash: 'c3d4e5f67890123456789abcdef012ab',
    status: 'verified',
    claimsSupported: [
      'Global diagnostic thresholds for HbA1c and diabetes screening',
      'Essential diagnostic test list standardization'
    ]
  },
  {
    id: 'src-aacc',
    title: 'Association for Diagnostics & Laboratory Medicine (ADLM/AACC)',
    organization: 'American Association for Clinical Chemistry',
    url: 'https://www.myadlm.org/',
    sourceType: 'society',
    tier: 2,
    authorityLevel: 0.95,
    accessedDate: '2026-08-01',
    lastVerified: '2026-08-11',
    contentHash: 'd4e5f67890123456789abcdef01234bc',
    status: 'verified',
    claimsSupported: [
      'High-sensitivity Troponin acute myocardial infarction cutoffs',
      'eGFR CKD-EPI formula calculation standards',
      'Immunoassay biotin interference mechanisms'
    ]
  },
  {
    id: 'src-mayo',
    title: 'Mayo Clinic Laboratories Test Catalog & Interpretation',
    organization: 'Mayo Clinic Laboratories',
    url: 'https://www.mayocliniclabs.com/',
    sourceType: 'academic',
    tier: 2,
    authorityLevel: 0.92,
    accessedDate: '2026-08-01',
    lastVerified: '2026-08-11',
    contentHash: 'e5f67890123456789abcdef0123456cd',
    status: 'verified',
    claimsSupported: [
      'Autoantibodies ANA pattern interpretations and anti-CCP specificity',
      'Endocrine hormone circadian variability standards',
      'Tumor marker CEA and CA-125 monitoring intervals'
    ]
  },
  {
    id: 'src-cleveland',
    title: 'Cleveland Clinic Diagnostic & Health Information Library',
    organization: 'Cleveland Clinic',
    url: 'https://my.clevelandclinic.org/health/diagnostics',
    sourceType: 'academic',
    tier: 2,
    authorityLevel: 0.90,
    accessedDate: '2026-08-01',
    lastVerified: '2026-08-11',
    contentHash: 'f67890123456789abcdef012345678de',
    status: 'verified',
    claimsSupported: [
      'Lipid profile optimal cutoffs and apolipoprotein B target levels',
      'Cardiac BNP and NT-proBNP ventricular stretch markers'
    ]
  },
  {
    id: 'src-nejm',
    title: 'The New England Journal of Medicine Clinical Practice Review',
    organization: 'Massachusetts Medical Society (NEJM)',
    url: 'https://www.nejm.org/',
    sourceType: 'peer_reviewed',
    tier: 3,
    authorityLevel: 0.88,
    accessedDate: '2026-08-01',
    lastVerified: '2026-08-11',
    contentHash: '0123456789abcdef0123456789abcdef',
    status: 'verified',
    claimsSupported: [
      'D-Dimer age-adjusted cutoffs in pulmonary embolism exclusion',
      'Sepsis biomarker CRP vs ESR acute phase temporal dynamics'
    ]
  }
];
