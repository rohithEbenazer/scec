# Medical Test Analysis & Research Platform — Project Requirements

## 1. Executive Summary & Objective

The **Medical Test Analysis & Research Platform** is an enterprise-grade, cloud-native full-stack MERN (MongoDB, Express, React, Node.js) application designed for researching, analyzing, comparing, organizing, and interpreting medical laboratory and diagnostic tests.

The system serves as an **EDUCATIONAL AND DECISION-SUPPORT INFORMATION PLATFORM** for patients, healthcare professionals, researchers, and lab administrators. 

> [!IMPORTANT]
> **Strict Non-Diagnostic Boundary**: The application is strictly an educational information and decision-support tool. It MUST NOT claim to diagnose a patient, replace a physician, prescribe medications, or independently make clinical decisions.

---

## 2. Core Functional Requirements

### 2.1 Medical Test Catalog & Knowledge Base
- **Universal Test Coverage**: Support for 100+ diagnostic tests across 14 major categories (Hematology, Biochemistry, Endocrinology, Immunology, Microbiology, Infectious Disease, Cardiac, Liver, Kidney, Urinalysis, Genetics, Oncology, Vitamins/Minerals, Procedures & Imaging).
- **Structured Test Profile**: Canonical name, abbreviations, synonyms, category/subcategory hierarchy, specimen type, collection method, fasting/preparation instructions, turnaround times, reference ranges (by age, sex, lab method, pregnancy), clinical uses (screening, diagnostic, monitoring), false positives/negatives, factors affecting results, limitations, related tests, reflex tests, and disease associations.
- **Dual Explanations**: Provide both patient-friendly (accessible, non-intimidating) and clinician-oriented (detailed pathophysiological) explanations for every test.

### 2.2 Intelligent Search & Filtering
- **Multi-attribute Search**: Support search by canonical name, abbreviation (e.g., "CBC", "TSH", "ALT"), synonym ("blood sugar", "thyroid panel"), analyte, disease association, specimen, or panel.
- **Fuzzy & Phonetic Matching**: Handle informal names, misspellings, and regional medical terminology with automated canonical entity resolution.

### 2.3 Medical Report Upload & Extraction (OCR & PDF Parsing)
- **Multi-Format Upload**: Accept PDF documents, JPG, JPEG, and PNG lab report files.
- **Automated Extraction Pipeline**: Extract patient identifiers (if present), lab name, specimen info, test names, quantitative/qualitative results, units, lab reference ranges, flags, and report dates.
- **Verification Engine**: Display extracted table data with confidence scores and mandatory "Extracted from report — please verify" prompt for human review before analysis.

### 2.4 Patient Result Interpretation & Analysis
- **Lab-Specific Range Comparison**: Compare patient values strictly against the uploaded report's lab reference interval (never overriding with generic population ranges).
- **Classification & Flagging**: Flag results as Low, Normal, High, Critical, Positive, Negative, or Inconclusive.
- **Abnormal Result Breakdown**: Provide possible explanations, physiological mechanisms, non-disease factors (medications, diet, hydration), and suggested questions for healthcare providers.

### 2.5 Historical Trend Analysis
- **Dynamic Trend Engine**: Support longitudinal tracking of any numeric analyte across multiple uploaded reports over time.
- **Interactive Visualizations**: Render multi-axis trend charts displaying historical values, direction of change, date-to-date delta, and target reference bands.

### 2.6 Medical Test & Panel Comparison
- **Test-by-Test Comparison**: Side-by-side comparison of 2+ tests evaluating purpose, specimen, fasting, clinical utility, advantages, limitations, and follow-up paths.
- **Panel Builder**: Interactive construction and review of custom diagnostic panels (e.g., Lipid Panel, Comprehensive Metabolic Panel, Thyroid Health Panel) with evidence-backed rationale.

### 2.7 AI-Assisted Educational Assistant (RAG Pipeline)
- **Grounded AI Answers**: Retrieval-Augmented Generation (RAG) using verified MongoDB test data and Tier 1–3 sources as the ground truth.
- **Source Citation Engine**: Trace every AI statement to trusted sources with explicit organization name, title, verification date, and official URL.
- **Safety Filtering**: Intercept hallucinated diagnoses, unsafe treatment advice, or unsupported claims.

### 2.8 Content Management & Administration
- **Source Verification & Versioning**: Audit trail and lifecycle tracking for medical sources (Verified, Outdated, Disputed, Deprecated).
- **Test Content Management**: Admin interface for merging duplicates, managing alias maps, defining panels, and auditing extraction errors.

---

## 3. Non-Functional Requirements

| Category | Requirement | Standard / Target |
| :--- | :--- | :--- |
| **Security & Privacy** | HIPAA & GDPR Compliance | AES-256 encryption at rest, TLS 1.3 in transit, tenant isolation, zero PHI in application logs. |
| **Authentication** | OAuth2 / JWT | Short-lived RS256 JWTs (15 min) with HTTP-only rotating refresh tokens, RBAC permissions. |
| **Performance** | Response Time | API endpoints < 200ms; search < 100ms; OCR processing < 3.0s per page. |
| **Scalability** | Architecture | Stateless Node.js API instances behind load balancer; MongoDB replica sets; Redis caching layer. |
| **Availability** | Uptime | 99.9% uptime SLA with automated multi-region backup and failover. |
| **Accessibility** | UI Standard | WCAG 2.1 AA compliant, dark/light theme, high-contrast indicators for critical values. |

---

## 4. Multi-Tenancy & Global Localization
- **Multi-Tenant Isolation**: Row-level tenant filtering (`tenantId`) on all database queries ensuring data isolation for individual healthcare networks or clinical tenants.
- **Unit System Localization**: Support standard SI units (mmol/L, g/L) and US conventional units (mg/dL, g/dL) with validated, analyte-specific unit conversion algorithms.
- **Multi-Language Support**: Extensible schema supporting localized test descriptions and patient explanations.

---

## 5. Medical Reliability & Source Tiers
The platform enforces a strict 5-tier source reliability hierarchy:
- **Tier 1 (Highest)**: WHO, CDC, NIH, MedlinePlus, FDA, National Library of Medicine, Official National Health Authorities.
- **Tier 2**: Major Academic Hospitals, Mayo Clinic, Cleveland Clinic, Accredited Laboratories (CAP/CLIA), Professional Medical Societies (AACC, ADA, ATA).
- **Tier 3**: Peer-reviewed PubMed-indexed journals, Clinical Guidelines (Lancet, NEJM, JAMA).
- **Tier 4**: Reputable medical reference websites.
- **Tier 5**: General web content (Excluded for clinical claims).
