# Medical Platform REST & GraphQL API Specification

## 1. API Architecture & Standards

The backend service presents a RESTful JSON API alongside a GraphQL endpoint.

### Global Conventions
- **Base URL**: `/api/v1`
- **Protocol**: HTTPS (TLS 1.3 mandated)
- **Format**: JSON (`Content-Type: application/json`)
- **Authentication**: HTTP Bearer Token (`Authorization: Bearer <access_token>`) or secure HTTP-Only `jwt` cookie.
- **Tenant Context**: Header `X-Tenant-ID: <tenant_id>` (Defaults to `global`).

---

## 2. Authorization & RBAC Matrix

| Role | Catalog View | Report Upload | Run Analysis | Edit Tests | Manage Sources | Audit Access |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **GUEST / PUBLIC** | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **PATIENT / USER** | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| **CLINICIAN / REVIEWER**| ✅ | ✅ | ✅ | 📝 Edit Draft | 📝 Propose | ❌ |
| **ADMIN / SYSTEM** | ✅ | ✅ | ✅ | ✅ Full | ✅ Full | ✅ Full |

---

## 3. Core REST Endpoints Table

### 3.1 Authentication & Profile

| Method | Endpoint | Description | Auth Required | Rate Limit |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/register` | Register new user account | Public | 10 req/min |
| `POST` | `/api/v1/auth/login` | Authenticate user & issue JWT | Public | 5 req/min |
| `POST` | `/api/v1/auth/logout` | Revoke session & clear cookie | Bearer Token | 30 req/min |
| `GET` | `/api/v1/auth/me` | Fetch active user profile | Bearer Token | 60 req/min |

### 3.2 Medical Test Catalog & Search

| Method | Endpoint | Description | Auth Required | Rate Limit |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/tests` | List tests (paginated, category filter) | Public | 100 req/min |
| `GET` | `/api/v1/tests/search` | Search tests (fuzzy match by name, abbreviation, synonym) | Public | 120 req/min |
| `GET` | `/api/v1/tests/:slug` | Fetch complete test detail by slug | Public | 100 req/min |
| `POST` | `/api/v1/tests/compare` | Compare 2+ tests side-by-side | Public | 60 req/min |
| `GET` | `/api/v1/categories` | List all 14 test categories & subcategories | Public | 100 req/min |
| `GET` | `/api/v1/panels` | List predefined test panels | Public | 100 req/min |
| `GET` | `/api/v1/panels/:slug` | Fetch panel members and rationale | Public | 100 req/min |

### 3.3 Patient Report Ingestion & OCR

| Method | Endpoint | Description | Auth Required | Rate Limit |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/reports/upload` | Upload PDF/Image lab report file | User / Admin | 20 req/min |
| `POST` | `/api/v1/reports/:id/extract` | Trigger OCR & table detection pipeline | User / Admin | 20 req/min |
| `GET` | `/api/v1/reports/:id` | Fetch report status & extracted results | User / Admin | 60 req/min |
| `PUT` | `/api/v1/reports/:id/verify` | User manual verification of extracted values | User / Admin | 30 req/min |
| `DELETE` | `/api/v1/reports/:id` | Securely delete medical report & file | User / Admin | 30 req/min |

### 3.4 Medical Analysis & Trend Engine

| Method | Endpoint | Description | Auth Required | Rate Limit |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/reports/:id/analyze` | Execute clinical decision-support interpretation | User / Admin | 30 req/min |
| `GET` | `/api/v1/reports/trends` | Fetch longitudinal trend time-series for analytes | User / Admin | 60 req/min |

### 3.5 AI Educational RAG Assistant

| Method | Endpoint | Description | Auth Required | Rate Limit |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/ai/explain` | Grounded RAG answer for test or result query | User / Admin | 20 req/min |
| `POST` | `/api/v1/ai/compare` | AI-assisted comparative test breakdown | User / Admin | 20 req/min |

### 3.6 Sources & Admin Endpoints

| Method | Endpoint | Description | Auth Required | Rate Limit |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/sources` | List verified medical sources and tiers | Public | 60 req/min |
| `POST` | `/api/v1/admin/tests` | Create new medical test document | Admin | 30 req/min |
| `PUT` | `/api/v1/admin/tests/:id` | Update test document (version increment) | Admin | 30 req/min |
| `POST` | `/api/v1/admin/sources` | Register or update medical source | Admin | 30 req/min |
| `GET` | `/api/v1/admin/audit-logs` | Fetch immutable HIPAA audit logs | Admin | 30 req/min |

---

## 4. Request / Response Contracts

### 4.1 Test Search Request
`GET /api/v1/tests/search?q=thyroid&category=Endocrinology&limit=10`

**Response (`200 OK`)**:
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": "64f1a2b3c4d5e6f7a8b9c0d1",
      "canonicalName": "Thyroid Stimulating Hormone",
      "slug": "thyroid-stimulating-hormone-tsh",
      "abbreviations": ["TSH"],
      "category": "Endocrinology",
      "specimenType": ["Venous Serum"],
      "purpose": "Primary screening test for pituitary-thyroid feedback mechanism.",
      "relevanceScore": 0.98
    }
  ]
}
```

### 4.2 Report Analysis Output Request
`POST /api/v1/reports/64f1a2b3c4d5e6f7a8b9c0d2/analyze`

**Response (`200 OK`)**:
```json
{
  "success": true,
  "reportId": "64f1a2b3c4d5e6f7a8b9c0d2",
  "analysisTimestamp": "2026-08-15T10:30:00Z",
  "disclaimer": "EDUCATIONAL DECISION SUPPORT ONLY. CONSULT A QUALIFIED PHYSICIAN.",
  "analyteInterpretations": [
    {
      "testName": "Hemoglobin",
      "reportedValue": 10.2,
      "unit": "g/dL",
      "labReferenceRange": "12.0 - 16.0 g/dL",
      "status": "low",
      "statusLabel": "Below Laboratory Reference Interval",
      "explanation": "Hemoglobin level is 10.2 g/dL, which is below the laboratory's indicated lower threshold of 12.0 g/dL.",
      "possibleNonDiagnosticFactors": [
        "Iron deficiency anemia",
        "Recent blood donation or menstrual blood loss",
        "Dilution due to fluid overload"
      ],
      "questionsForClinician": [
        "Would an iron panel or serum ferritin test be appropriate to evaluate iron stores?",
        "Should dietary or supplemental iron intake be evaluated?"
      ],
      "sources": [
        {
          "organization": "MedlinePlus / NIH",
          "title": "Hemoglobin Test Information",
          "url": "https://medlineplus.gov/lab-tests/hemoglobin-test/",
          "tier": 1
        }
      ]
    }
  ]
}
```
