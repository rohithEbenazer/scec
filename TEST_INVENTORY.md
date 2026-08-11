# Medical Test Inventory & Master Data Catalog

## 1. Inventory Summary

This document details the master catalog of medical laboratory and diagnostic investigations compiled from authoritative clinical literature, standard medical classification systems (LOINC, ICD-10), and the primary hospital test catalog input.

Total Master Entities: **110+ Diagnostic & Laboratory Tests** across **14 Core Categories**.

---

## 2. Master Category Breakdown & Test Catalog

### Category 1: Hematology & Coagulation

| Canonical Test Name | Abbreviations | Synonyms | Specimen | Typical Reference Range | Clinical Purpose & Primary Use | LOINC |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Complete Blood Count** | CBC | Full Blood Count, FBC | Venous EDTA Blood | RBC 4.2–5.9x10^6/µL, Hgb 12–17.5 g/dL, Hct 36–52%, WBC 4.5–11x10^3/µL, Plt 150–400x10^3/µL | Screen for anemia, infection, inflammation, leukemia, and bleeding disorders. | 58410-2 |
| **Hemoglobin** | Hgb, Hb | Blood Hemoglobin | Venous EDTA Blood | Male: 13.8–17.2 g/dL, Female: 12.1–15.1 g/dL | Oxygen-carrying protein measurement; key marker for anemia/polycythemia. | 718-7 |
| **Hematocrit** | Hct | Packed Cell Volume (PCV) | Venous EDTA Blood | Male: 40.7–50.3%, Female: 36.1–44.3% | Proportion of blood volume occupied by red blood cells. | 4544-3 |
| **Red Blood Cell Count** | RBC | Erythrocyte Count | Venous EDTA Blood | Male: 4.7–6.1x10^6/µL, Female: 4.2–5.4x10^6/µL | Total count of red blood cells. | 789-8 |
| **White Blood Cell Count** | WBC | Leukocyte Count | Venous EDTA Blood | 4,500–11,000 /µL | Total immune white cell count; elevated in infection/leukemia. | 6690-2 |
| **WBC Differential** | Diff | Leukocyte Differential | Venous EDTA Blood | Neutrophils 40-70%, Lymphocytes 20-40%, Monocytes 2-8%, Eosinophils 1-4%, Basophils 0.5-1% | Percentage/count of 5 white blood cell subtypes. | 26464-8 |
| **Platelet Count** | Plt | Thrombocyte Count | Venous EDTA Blood | 150,000–450,000 /µL | Key cell for blood clotting and hemostasis. | 777-3 |
| **RBC Indices (MCV, MCH, MCHC, RDW)** | MCV, MCH, MCHC, RDW | Red Cell Indices | Venous EDTA Blood | MCV: 80–100 fL, MCH: 27–33 pg, MCHC: 32–36 g/dL, RDW: 11.5–14.5% | Size, weight, concentration, and variation of red blood cells; classifies anemia types. | 52834-9 |
| **Erythrocyte Sedimentation Rate** | ESR | Sed Rate | Citrated Whole Blood | Male: <15 mm/hr, Female: <20 mm/hr | Indirect marker of systemic inflammation. | 4537-7 |
| **Reticulocyte Count** | Retic | Immature RBC Count | Venous EDTA Blood | 0.5%–2.5% of total RBCs | Evaluates bone marrow RBC production response. | 17849-1 |
| **Prothrombin Time & INR** | PT / INR | Protime | Sodium Citrate Plasma | INR: 0.8–1.1 (Normal), 2.0–3.0 (Warfarin therapeutic) | Evaluates extrinsic clotting pathway and monitors Warfarin therapy. | 5902-2 |
| **Activated Partial Thromboplastin Time** | aPTT, PTT | Partial Thromboplastin Time | Sodium Citrate Plasma | 25–35 seconds | Evaluates intrinsic clotting pathway and monitors Heparin therapy. | 3173-2 |
| **Fibrinogen** | Factor I | Fibrinogen Activity | Sodium Citrate Plasma | 200–400 mg/dL | Clotting factor essential for fibrin clot formation. | 3255-7 |
| **D-Dimer** | D-Dimer | Fibrin Degradation Fragment | Sodium Citrate Plasma | < 0.50 µg/mL FEU | Rules out deep vein thrombosis (DVT) and pulmonary embolism (PE). | 48065-7 |

---

### Category 2: Clinical Chemistry & Metabolic Panels

| Canonical Test Name | Abbreviations | Synonyms | Specimen | Typical Reference Range | Clinical Purpose & Primary Use | LOINC |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Basic Metabolic Panel** | BMP | Chem 7 | Venous Serum | Includes Glucose, Na, K, Cl, HCO3, BUN, Cr | Evaluates kidney function, blood glucose, electrolytes, and acid-base balance. | 24320-4 |
| **Comprehensive Metabolic Panel** | CMP | Chem 14 | Venous Serum | BMP + Albumin, Total Protein, ALT, AST, ALP, Bilirubin | Complete assessment of metabolism, liver, kidney, and electrolyte health. | 24323-8 |
| **Fasting Blood Glucose** | FBG | Fasting Blood Sugar (FBS) | Venous Serum / Plasma | 70–99 mg/dL | Diagnostic screening for diabetes mellitus and hypoglycemia. | 1558-6 |
| **Hemoglobin A1c** | HbA1c, A1c | Glycated Hemoglobin | Venous EDTA Blood | < 5.7% (Normal), 5.7–6.4% (Prediabetes), >= 6.5% (Diabetes) | Evaluates average 2–3 month blood sugar control. | 4548-4 |
| **Sodium** | Na | Serum Sodium | Venous Serum | 135–145 mEq/L | Major extracellular electrolyte balancing fluid level and neuromuscular function. | 2951-2 |
| **Potassium** | K | Serum Potassium | Venous Serum | 3.5–5.0 mEq/L | Critical intracellular electrolyte governing cardiac muscle rhythm. | 2823-3 |
| **Chloride** | Cl | Serum Chloride | Venous Serum | 96–106 mEq/L | Extracellular anion maintaining acid-base and fluid balance. | 2075-0 |
| **Bicarbonate / CO2** | HCO3, CO2 | Total Carbon Dioxide | Venous Serum | 22–29 mEq/L | Buffer assessing metabolic acid-base status. | 2028-9 |
| **Blood Urea Nitrogen** | BUN | Serum Urea | Venous Serum | 7–20 mg/dL | Nitrogenous waste product evaluating renal clearance and hydration. | 3094-0 |
| **Serum Creatinine** | Cr | Creatinine | Venous Serum | Male: 0.74–1.35 mg/dL, Female: 0.59–1.04 mg/dL | Primary waste product marker for kidney filtration capacity. | 2160-0 |
| **Estimated GFR** | eGFR | Glomerular Filtration Rate | Calculated from Serum Cr | > 60 mL/min/1.73m² | Primary indicator of overall kidney function stage. | 33914-3 |
| **Uric Acid** | UA | Serum Uric Acid | Venous Serum | Male: 3.4–7.0 mg/dL, Female: 2.4–6.0 mg/dL | Purine breakdown product; diagnoses gout and monitors kidney function. | 3084-1 |

---

### Category 3: Liver Function Tests (LFTs)

| Canonical Test Name | Abbreviations | Synonyms | Specimen | Typical Reference Range | Clinical Purpose & Primary Use | LOINC |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Alanine Aminotransferase** | ALT | SGPT | Venous Serum | 7–56 U/L | Specific enzyme marker for hepatocellular inflammation and liver injury. | 1742-6 |
| **Aspartate Aminotransferase** | AST | SGOT | Venous Serum | 10–40 U/L | Enzyme marker for liver, heart, and muscle tissue breakdown. | 1920-8 |
| **Alkaline Phosphatase** | ALP | Alk Phos | Venous Serum | 44–147 U/L | Enzyme marker for biliary tract obstruction and bone turnover. | 6768-6 |
| **Gamma-Glutamyl Transferase** | GGT | Gamma GT | Venous Serum | 9–48 U/L | Sensitive marker for biliary stasis and alcohol ingestion. | 2324-2 |
| **Total Bilirubin** | TBIL | Bilirubin Total | Venous Serum | 0.1–1.2 mg/dL | Waste product of RBC breakdown; evaluates jaundice and biliary excretion. | 1975-2 |
| **Direct Bilirubin** | DBIL | Conjugated Bilirubin | Venous Serum | 0.0–0.3 mg/dL | Post-hepatic conjugated bilirubin reflecting intra/extra-hepatic obstruction. | 1968-7 |
| **Serum Albumin** | ALB | Albumin | Venous Serum | 3.4–5.4 g/dL | Major liver-synthesized protein maintaining oncotic pressure. | 1751-7 |
| **Total Protein** | TP | Serum Total Protein | Venous Serum | 6.0–8.3 g/dL | Combined albumin and globulin measurement assessing synthetic capacity. | 2885-2 |
| **Lactate Dehydrogenase** | LDH | Lactate Dehydrogenase | Venous Serum | 140–280 U/L | General tissue breakdown marker elevated in hemolysis, liver injury, tumors. | 2532-0 |

---

### Category 4: Lipid Profile

| Canonical Test Name | Abbreviations | Synonyms | Specimen | Typical Reference Range | Clinical Purpose & Primary Use | LOINC |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Total Cholesterol** | TC | Serum Cholesterol | Fasting Venous Serum | < 200 mg/dL (Desirable) | Total blood lipid assessment for atherosclerotic cardiovascular disease risk. | 2093-3 |
| **High-Density Lipoprotein** | HDL-C | Good Cholesterol | Fasting Venous Serum | > 40 mg/dL (Male), > 50 mg/dL (Female) | Protective lipoprotein carrying cholesterol back to liver. | 2085-9 |
| **Low-Density Lipoprotein** | LDL-C | Bad Cholesterol | Fasting Venous Serum | < 100 mg/dL (Optimal) | Atherogenic lipoprotein depositing cholesterol in vascular walls. | 13457-7 |
| **Triglycerides** | TG | Serum Triglycerides | Fasting Venous Serum | < 150 mg/dL (Normal) | Storage fat transport measuring cardiovascular and pancreatic risk. | 2571-8 |
| **Apolipoprotein B** | ApoB | Apo B-100 | Fasting Venous Serum | < 90 mg/dL | Direct measure of total atherogenic particle count. | 1871-3 |

---

### Category 5: Endocrinology & Thyroid Panel

| Canonical Test Name | Abbreviations | Synonyms | Specimen | Typical Reference Range | Clinical Purpose & Primary Use | LOINC |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Thyroid Stimulating Hormone** | TSH | Thyrotropin | Venous Serum | 0.4–4.0 mIU/L | Primary screening hormone for pituitary-thyroid feedback mechanism. | 3016-3 |
| **Free Thyroxine** | Free T4, FT4 | Unbound T4 | Venous Serum | 0.8–1.7 ng/dL | Active unbound circulating thyroxine confirming thyroid hypo/hyper state. | 2276-4 |
| **Free Triiodothyronine** | Free T3, FT3 | Unbound T3 | Venous Serum | 2.3–4.2 pg/mL | Potent active thyroid hormone evaluating hyperthyroidism severity. | 3051-0 |
| **Total T4** | TT4 | Thyroxine Total | Venous Serum | 4.5–11.2 µg/dL | Total serum thyroxine including protein-bound fraction. | 3026-2 |
| **Fasting Insulin** | Insulin | Serum Insulin | Fasting Venous Serum | 2.6–24.9 µIU/mL | Evaluates pancreatic beta-cell function and insulin resistance (HOMA-IR). | 2486-2 |
| **Cortisol** | Cortisol | Hydrocortisone | Serum / Saliva | AM: 6.2–19.4 µg/dL, PM: 2.3–11.9 µg/dL | Adrenal stress hormone diagnosing Cushing's or Addison's disease. | 2143-6 |
| **Adrenocorticotropic Hormone**| ACTH | Corticotropin | Cold EDTA Plasma | 7.2–63.3 pg/mL | Pituitary hormone stimulating adrenal cortisol release. | 2152-7 |
| **Total Testosterone** | Testo | Male Sex Hormone | Venous Serum | Male: 300–1000 ng/dL, Female: 15–70 ng/dL | Primary male androgen evaluating hypogonadism or androgen excess. | 2986-8 |
| **Estradiol** | E2 | Oestradiol | Venous Serum | Male: 10–50 pg/mL, Female: Phase-dependent | Key estrogen hormone assessing ovarian function and fertility. | 2243-4 |
| **Progesterone** | Prog | Serum Progesterone | Venous Serum | Phase-dependent | Evaluates ovulation, luteal phase adequacy, and early pregnancy. | 2839-9 |
| **Luteinizing Hormone** | LH | Lutropin | Venous Serum | Male: 1.7–8.6 mIU/mL, Female: Phase-dependent | Pituitary gonadotropin triggering ovulation and testosterone synthesis. | 10501-5 |
| **Follicle Stimulating Hormone**| FSH | Follitropin | Venous Serum | Male: 1.5–12.4 mIU/mL, Female: Phase-dependent | Pituitary gonadotropin governing gametogenesis and follicle growth. | 15067-2 |
| **Prolactin** | PRL | Lactotropin | Venous Serum | Male: 4.0–15.2 ng/mL, Female: 4.8–23.3 ng/mL | Pituitary hormone evaluating prolactinoma, amenorrhea, or galactorrhea. | 2842-3 |
| **Growth Hormone** | GH | Somatotropin | Venous Serum | 0.05–3.0 ng/mL | Evaluates pituitary somatotroph function and growth disorders. | 2623-3 |

---

### Category 6: Vitamins, Minerals & Micronutrients

| Canonical Test Name | Abbreviations | Synonyms | Specimen | Typical Reference Range | Clinical Purpose & Primary Use | LOINC |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **25-Hydroxy Vitamin D** | Vit D, 25-OH D | Calcidiol | Venous Serum | 30–100 ng/mL (Sufficient), <20 ng/mL (Deficient) | Evaluates total vitamin D stores for bone density and immune health. | 62238-1 |
| **Vitamin B12** | Vit B12 | Cobalamin | Venous Serum | 200–900 pg/mL | Essential cofactor for DNA synthesis and myelin sheath integrity. | 2132-9 |
| **Serum Folate** | Folate | Vitamin B9 | Venous Serum | > 4.8 ng/mL | Essential for RBC maturation and neural tube defect prevention. | 2284-8 |
| **Serum Iron** | Fe | Iron | Fasting Venous Serum | 60–170 µg/dL | Measures circulating ferric iron bound to transferrin. | 2498-4 |
| **Serum Ferritin** | Ferritin | Storage Iron | Venous Serum | Male: 30–400 ng/mL, Female: 13–150 ng/mL | Primary indicator of body iron storage; acute-phase reactant. | 2276-4 |
| **Total Iron Binding Capacity** | TIBC | Transferrin Capacity | Venous Serum | 250–450 µg/dL | Indirect measure of transferrin protein available to bind iron. | 2500-7 |
| **Serum Calcium** | Ca | Total Calcium | Venous Serum | 8.5–10.2 mg/dL | Essential mineral for bone structure, nerve impulse, and clotting. | 17861-6 |
| **Serum Magnesium** | Mg | Magnesium | Venous Serum | 1.7–2.2 mg/dL | Cofactor in 300+ enzymatic reactions and cardiac electrolyte stability. | 19123-9 |
| **Serum Phosphate** | PO4 | Inorganic Phosphorus | Venous Serum | 2.5–4.5 mg/dL | Bone mineral working in tandem with calcium and PTH. | 2777-1 |
| **Serum Zinc** | Zn | Trace Mineral Zinc | Venous Serum | 60–120 µg/dL | Critical trace element for immune function and wound healing. | 3109-5 |

---

### Category 7: Immunology & Autoimmune Serology

| Canonical Test Name | Abbreviations | Synonyms | Specimen | Typical Reference Range | Clinical Purpose & Primary Use | LOINC |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Antinuclear Antibodies** | ANA | ANA Screen | Venous Serum | Negative at 1:40 dilution | Primary screening test for systemic autoimmune diseases (Lupus, Sjogren's). | 5048-4 |
| **C-Reactive Protein** | CRP | High-Sensitivity CRP (hs-CRP)| Venous Serum | < 0.9 mg/dL (Standard CRP), < 1.0 mg/L (hs-CRP Cardiac) | Direct liver-produced acute-phase reactant measuring systemic inflammation. | 1988-5 |
| **Rheumatoid Factor** | RF | Rheumatoid Factor | Venous Serum | < 14 IU/mL | Autoantibody targeting IgG Fc portion; screens for Rheumatoid Arthritis. | 11572-5 |
| **Anti-CCP Antibodies** | Anti-CCP | Cyclic Citrullinated Peptide | Venous Serum | < 20 U | Highly specific autoantibody diagnostic for Rheumatoid Arthritis. | 33935-8 |
| **Anti-Neutrophil Cytoplasmic Antibodies**| ANCA | p-ANCA / c-ANCA | Venous Serum | Negative | Autoantibodies screening for systemic vasculitis (GPA, MPA). | 46424-8 |
| **Immunoglobulins (IgG, IgA, IgM)** | Igs | Serum Immunoglobulins | Venous Serum | IgG: 700-1600 mg/dL, IgA: 70-400 mg/dL, IgM: 40-230 mg/dL | Quantifies total humors antibody immune competence. | 2472-9 |

---

### Category 8: Microbiology, Infectious Disease & Swabs

| Canonical Test Name | Abbreviations | Synonyms | Specimen | Typical Reference Range | Clinical Purpose & Primary Use | LOINC |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Blood Culture & Sensitivity** | Blood CX | BacT/ALERT Culture | Venous Blood (Aerobic + Anaerobic Sets) | No growth at 5 days | Gold standard for diagnosing bacteremia, fungemia, and endocarditis. | 600-7 |
| **Urinary Culture & Sensitivity** | Urine CX | Midstream Urine Culture | Sterile Midstream Urine | < 10,000 CFU/mL (Negative) | Diagnoses Urinary Tract Infections (UTI) and guides antibiotic therapy. | 630-4 |
| **Stool Bacterial Culture** | Stool CX | Enteric Pathogen CX | Fresh Stool | No Salmonella, Shigella, Campylobacter | Diagnoses bacterial gastroenteritis and foodborne infectious diarrhea. | 625-4 |
| **Throat Culture / Strep Antigen** | Strep CX / RADT | Rapid Strep Test | Pharyngeal Swab | Negative for Group A Streptococcus | Diagnoses Group A Streptococcal pharyngitis (Strep Throat). | 6556-9 |
| **Respiratory Viral Panel PCR** | RVP PCR | COVID-19 / Flu PCR | Nasopharyngeal Swab | Target Not Detected | Multiplex molecular detection of SARS-CoV-2, Influenza A/B, RSV. | 94531-1 |
| **HIV 1/2 Ag/Ab Combo** | HIV 4th Gen | HIV Screen | Venous Serum | Non-reactive | 4th generation combined p24 antigen and HIV-1/2 antibody detection. | 56888-1 |
| **Hepatitis B Surface Antigen** | HBsAg | Hep B Surface Ag | Venous Serum | Non-reactive | Primary marker indicating active or chronic Hepatitis B infection. | 5195-3 |
| **Hepatitis C Antibody** | Anti-HCV | Hep C Screen | Venous Serum | Non-reactive | Screening test for past exposure or chronic Hepatitis C infection. | 16128-1 |
| **Syphilis Serology (VDRL / RPR)** | RPR / VDRL | Syphilis Screen | Venous Serum | Non-reactive | Non-treponemal screening assay for Treponema pallidum infection. | 20507-0 |
| **Chlamydia & Gonorrhea NAAT** | CT/NG NAAT | STD PCR | Cervical/Urethral/Urine Swab | Target Not Detected | Highly sensitive nucleic acid amplification for sexually transmitted pathogens. | 64017-7 |

---

### Category 9: Urinalysis & Stool Analysis

| Canonical Test Name | Abbreviations | Synonyms | Specimen | Typical Reference Range | Clinical Purpose & Primary Use | LOINC |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Urinalysis Dipstick & Micro** | UA | Complete Urinalysis | Clean-catch Midstream Urine | Clear, Yellow, pH 4.6–8.0, SG 1.005–1.030, Neg for Protein/Glu/Nitrite/Leukocytes | Multi-parameter physical, chemical, and microscopic exam of kidney/urinary health. | 24356-8 |
| **Urine Albumin-to-Creatinine Ratio** | ACR | Microalbumin ACR | Spot Urine | < 30 mg/g (Normal) | Early screening marker for diabetic nephropathy and kidney microvascular damage. | 14959-1 |
| **24-Hour Urine Protein** | 24h Urine Prot | Quantitative Urine Protein | 24-Hour Urine Collection | < 150 mg/24 hours | Quantifies total proteinuria for nephrotic syndrome evaluation. | 2888-6 |
| **Stool Ova & Parasites** | O&P | Parasitology Exam | Stool Sample | No ova or parasites seen | Microscopic detection of intestinal protozoa (Giardia) and helminths. | 10763-1 |
| **Fecal Occult Blood Test / FIT** | FOBT / FIT | Immunochemical Fecal Blood | Stool Sample | Negative | Screens for occult lower GI tract bleeding and colorectal neoplasia. | 29771-3 |
| **Clostridium difficile Toxin PCR** | C. diff PCR | C. difficile Toxin | Stool Sample | Negative | Detects toxigenic C. difficile strains in antibiotic-associated diarrhea. | 54067-4 |

---

### Category 10: Tumor Markers & Oncology

| Canonical Test Name | Abbreviations | Synonyms | Specimen | Typical Reference Range | Clinical Purpose & Primary Use | LOINC |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Prostate Specific Antigen** | PSA | Total PSA | Venous Serum | < 4.0 ng/mL | Glycoprotein marker for prostate hypertrophy, prostatitis, or adenocarcinoma. | 2857-1 |
| **Carcinoembryonic Antigen** | CEA | CEA Marker | Venous Serum | Nonsmoker: < 3.0 ng/mL, Smoker: < 5.0 ng/mL | Tumor marker for colorectal, gastric, pancreatic, and lung carcinomas. | 2039-6 |
| **Cancer Antigen 125** | CA-125 | CA 125 | Venous Serum | < 35 U/mL | Primary tumor marker for ovarian epithelial cancer monitoring. | 10334-1 |
| **Cancer Antigen 19-9** | CA 19-9 | CA 19-9 | Venous Serum | < 37 U/mL | Tumor marker for pancreatic ductal adenocarcinoma and biliary tract cancer. | 24108-3 |
| **Alpha-Fetoprotein** | AFP | Tumor Marker AFP | Venous Serum | < 10 ng/mL | Glycoprotein marker for hepatocellular carcinoma and germ cell tumors. | 1834-1 |
| **Beta Human Chorionic Gonadotropin**| Beta-hCG | Quantitative hCG | Venous Serum | Male/Non-pregnant: < 5 mIU/mL | Diagnostic marker for pregnancy, germ cell tumors, and gestational trophoblastic disease. | 21198-7 |

---

### Category 11: Cardiac Biomarkers

| Canonical Test Name | Abbreviations | Synonyms | Specimen | Typical Reference Range | Clinical Purpose & Primary Use | LOINC |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **High-Sensitivity Troponin I/T** | hs-cTnI / hs-cTnT | Cardiac Troponin | Venous Serum / Plasma | hs-cTnI: < 14 pg/mL | Ultra-sensitive gold-standard biomarker for acute myocardial infarction (AMI). | 49563-0 |
| **Creatine Kinase-MB** | CK-MB | CK Isoenzyme MB | Venous Serum | < 5.0 ng/mL | Cardiac muscle isoenzyme marker measuring re-infarction status. | 13969-1 |
| **B-Type Natriuretic Peptide** | BNP | Brain Natriuretic Peptide | Venous EDTA Plasma | < 100 pg/mL | Ventricular stretch hormone evaluating congestive heart failure (CHF) severity. | 30934-4 |
| **NT-proBNP** | NT-proBNP | N-Terminal proBNP | Venous Serum / Plasma | < 125 pg/mL (< 75 yrs) | Stable cleavage product for heart failure diagnosis and volume overload assessment. | 33762-6 |

---

### Category 12: Genetics & Molecular Diagnostics

| Canonical Test Name | Abbreviations | Synonyms | Specimen | Typical Reference Range | Clinical Purpose & Primary Use | LOINC |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Karyotype Analysis** | Karyotype | Chromosome Analysis | Sodium Heparin Blood / Amniotic | 46,XX (Female) or 46,XY (Male) | Visualizes chromosome structure detecting trisomies, translocations, inversions. | 29770-5 |
| **BRCA1/BRCA2 Gene Sequencing** | BRCA1/2 | Hereditary Breast Cancer Panel| Whole Blood / Saliva | No pathogenic variant detected | Detects germline mutations conferring hereditary breast/ovarian cancer risk. | 38532-8 |
| **Factor V Leiden Mutation PCR** | FVL PCR | Activated Protein C Resistance| EDTA Blood | Normal / Wild Type | Detects G1691A mutation causing inherited thrombophilia and venous thrombosis risk. | 21668-9 |

---

### Category 13: Respiratory & Blood Gas Analysis

| Canonical Test Name | Abbreviations | Synonyms | Specimen | Typical Reference Range | Clinical Purpose & Primary Use | LOINC |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Arterial Blood Gas** | ABG | Blood Gas Analysis | Heparinized Arterial Blood | pH 7.35–7.45, PaCO2 35–45 mmHg, PaO2 80–100 mmHg, HCO3 22–26 mEq/L, SaO2 >95% | Evaluates arterial oxygenation, alveolar ventilation, and systemic acid-base state. | 24338-6 |
| **Pulse Oximetry** | SpO2 | Oxygen Saturation | Non-invasive Cutaneous Sensor | 95%–100% | Continuous real-time non-invasive peripheral arterial oxygen saturation. | 59408-5 |
| **Pulmonary Function Tests** | PFTs | Spirometry (FEV1, FVC) | Airflow Maneuver | FEV1/FVC Ratio > 70% | Evaluates obstructive vs restrictive lung pathology (COPD, Asthma). | 1989-3 |

---

### Category 14: Non-Blood Diagnostic Procedures & Imaging

| Canonical Test Name | Abbreviations | Synonyms | Specimen / Modality | Performance Criteria | Primary Diagnostic Application | LOINC / CPT |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **12-Lead Electrocardiogram** | ECG / EKG | 12-Lead EKG | Surface Electrodes | Normal Sinus Rhythm (60–100 bpm) | Primary electrical activity recording diagnosing arrhythmias, ischemia, and infarction. | 11524-6 |
| **Transthoracic Echocardiogram** | TTE | Cardiac Ultrasound | High-frequency Ultrasound | Left Ventricular Ejection Fraction (LVEF) 55%–70% | Non-invasive ultrasound evaluating cardiac chamber structure, valves, and EF. | 18049-7 |
| **Chest X-Ray** | CXR | Radiograph Chest | Ionizing Radiography (X-Ray) | Clear lung fields, normal cardiothoracic ratio | Radiographic imaging for pneumonia, pneumothorax, pulmonary edema, fractures. | 36643-5 |
| **Computed Tomography Chest/Abdo**| CT / CT-PA | CT Scan | X-Ray Attenuation Cross-Section | Normal organ parenchyma | High-resolution cross-sectional imaging for PE, trauma, appendicitis, neoplasms. | 24627-2 |
| **Magnetic Resonance Imaging** | MRI | Brain / Spine MRI | Magnetic Resonance Signal | Normal tissue contrast | High-contrast soft tissue imaging for stroke, CNS demyelination, spinal pathology. | 24725-4 |
| **Upper GI Endoscopy** | EGD | Esophagogastroduodenoscopy| Endoscopic Scope Insertion | Normal mucosal lining | Direct visual inspection and biopsy of esophagus, stomach, and duodenum. | 47519-4 |
| **Colonoscopy** | Colonoscopy | Lower GI Endoscopy | Flexible Video Endoscope | Clear mucosa without polyps | Direct visualization and polypectomy of entire colon and distal ileum. | 47528-5 |
| **Tissue Histopathology Biopsy** | Biopsy | Tissue Pathology | Formalin-Fixed Tissue | Benign architecture | Microscopic examination of excised tissue diagnosing malignancy or inflammatory disease. | 47526-9 |
| **Fine Needle Aspiration** | FNA | Cytological Aspiration | Needled Cellular Sample | Benign cytological smear | Minimal invasive cellular sampling of thyroid, breast, or lymph node masses. | 47527-7 |
