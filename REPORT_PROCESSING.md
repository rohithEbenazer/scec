# Medical Report Ingestion & OCR Processing Pipeline

## 1. End-to-End Processing Workflow

```
[UPLOAD FILE: PDF / PNG / JPG / JPEG]
                │
                ▼
┌───────────────────────────────┐
│ 1. File Validation & Virus Scan│ ◄── Max size 15MB, Mime check, Magic bytes
└───────────────┬───────────────┘
                │
                ▼
┌───────────────────────────────┐
│ 2. Text Extraction / OCR      │ ◄── pdf-parse for digital PDFs / Tesseract OCR for scans
└───────────────┬───────────────┘
                │
                ▼
┌───────────────────────────────┐
│ 3. Table Structure Detection  │ ◄── Bounding box alignment & column identification
└───────────────┬───────────────┘
                │
                ▼
┌───────────────────────────────┐
│ 4. Test Entity Normalization  │ ◄── Maps raw text strings to Canonical Tests (LOINC)
└───────────────┬───────────────┘
                │
                ▼
┌───────────────────────────────┐
│ 5. Value, Unit & Range Parsing│ ◄── Regex & NLP extraction of Numeric, Unit, Low-High
└───────────────┬───────────────┘
                │
                ▼
┌───────────────────────────────┐
│ 6. Confidence Scoring Engine  │ ◄── Assigns score (0.00 to 1.00) per extracted line
└───────────────┬───────────────┘
                │
                ▼
┌───────────────────────────────┐
│ 7. Human Verification UI Modal│ ◄── MANDATORY User review ("Extracted from report - verify")
└───────────────┬───────────────┘
                │
                ▼
[VERIFIED DATA SAVED TO DATABASE]
```

---

## 2. Extraction Pipeline Details

### 2.1 File Validation Rules
- **Supported File Types**: PDF (`application/pdf`), PNG (`image/png`), JPEG (`image/jpeg`).
- **File Size Limit**: 15 MB per file.
- **Sanitization**: Strips embedded scripts, sanitizes metadata, assigns SHA-256 content key.

### 2.2 Table Column Pattern Matching
Medical reports present lab results in multi-column tables. The extraction engine uses pattern heuristics to identify:
1. **Analyte / Test Name**: Standard medical text (e.g., "Hemoglobin", "TSH 3rd Gen", "Serum Creatinine").
2. **Result Value**: Quantitative float (`13.5`, `1.2`, `145`) or qualitative text (`Negative`, `Reactive`).
3. **Measurement Unit**: `g/dL`, `mg/dL`, `mIU/L`, `mmol/L`, `uIU/mL`, `10^3/uL`.
4. **Laboratory Reference Range**: Range strings such as `12.0 - 16.0`, `< 200`, `70 - 99`, `0.4 - 4.0`.
5. **Flag**: Indicators such as `H`, `L`, `HIGH`, `LOW`, `*`, `CRITICAL`.

---

## 3. Test Normalization Engine

The normalization engine maps noisy OCR output to canonical entities:

```typescript
const ALIAS_MAP: Record<string, string> = {
  "fbg": "Fasting Blood Glucose",
  "fasting blood sugar": "Fasting Blood Glucose",
  "fbs": "Fasting Blood Glucose",
  "blood sugar": "Fasting Blood Glucose",
  "glucose fasting": "Fasting Blood Glucose",
  "tsh": "Thyroid Stimulating Hormone",
  "thyrotropin": "Thyroid Stimulating Hormone",
  "hb": "Hemoglobin",
  "hgb": "Hemoglobin",
  "cbc": "Complete Blood Count",
  "fbc": "Complete Blood Count",
  "s. creatinine": "Serum Creatinine",
  "cr": "Serum Creatinine",
  "sgpt": "Alanine Aminotransferase",
  "alt": "Alanine Aminotransferase",
  "sgot": "Aspartate Aminotransferase",
  "ast": "Aspartate Aminotransferase"
};
```

---

## 4. Line Extraction Confidence Scoring

Each extracted result line receives a confidence score between `0.00` and `1.00`:

| Condition | Score Impact |
| :--- | :--- |
| **Exact Alias Match** | +0.40 |
| **Fuzzy Alias Match (>80% similarity)** | +0.25 |
| **Valid Numeric Value Extracted** | +0.20 |
| **Recognized Unit (e.g., mg/dL)** | +0.20 |
| **Valid Reference Range Format** | +0.20 |
| **Unrecognized Test Name** | -0.30 |
| **Missing Reference Range** | -0.20 |

---

## 5. Mandatory User Verification Interface

If confidence for any line item is `< 0.85`, or as a global safety rule:
- The UI presents an interactive verification table.
- Highlighting shows extracted vs original snippet bounding boxes.
- Banner displays: **"Extracted from report — please verify these values before proceeding."**
- Users can edit test names, values, units, or reference ranges prior to final analysis.
