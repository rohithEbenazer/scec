# Frontend Architecture & UI Component Design

## 1. Executive Framework & Design Principles

The frontend client is built with **React**, **TypeScript**, and **Vite** for fast HMR and optimized production bundles.

### Key Design Pillars
1. **Medical Trust Aesthetics**: Deep slate blues (`#0f172a`, `#1e293b`), emerald greens (`#059669` for normal ranges), amber/coral badges (`#d97706` for abnormal/critical), clean typography (Inter / Outfit fonts), glassmorphism subtle overlays, and high-contrast accessibility.
2. **Zero Generic Placeholders**: Dynamic visual elements, SVG anatomical diagrams, medical icons (Lucide React), and clean chart visualizations.
3. **Responsive Design**: Flawless user experience across Mobile (320px+), Tablet (768px+), and Desktop (1024px–1920px+).

---

## 2. Directory & Component Hierarchy

```
client/
├── index.html
├── package.json
├── vite.config.ts
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css                    # Design Tokens, Tailwind/CSS Variables
│   ├── assets/                      # Icons, SVG Diagrams
│   ├── api/                         # Axios / Fetch HTTP API Clients
│   │   ├── client.ts                # Axios Instance with Interceptors
│   │   ├── testsApi.ts              # Catalog & Search API
│   │   ├── reportsApi.ts            # Upload, Extraction & Analysis
│   │   └── aiApi.ts                 # RAG Stream & Assistant APIs
│   ├── components/                  # Design System UI Components
│   │   ├── common/                  # Navbar, Footer, LoadingSpinner, DisclaimerBanner
│   │   ├── cards/                   # TestCard, CategoryCard, ResultCard, SourceCard
│   │   ├── modal/                   # VerificationModal, SecurityModal
│   │   ├── search/                  # GlobalSearchBar, FilterSidebar
│   │   ├── tables/                  # ResultTable, RangeTable, ComparisonTable
│   │   ├── charts/                  # TrendLineChart, RangeGaugeChart
│   │   └── ai/                      # RAGChatWindow, CitationBox, SafetyAlert
│   ├── features/                    # State & Custom Feature Hooks
│   │   ├── auth/                    # AuthContext, ProtectedRoute
│   │   ├── upload/                  # UseReportUpload, FileDropzone
│   │   ├── trends/                  # UseTrendData
│   │   └── compare/                 # UseTestComparison
│   ├── pages/                       # Application Views
│   │   ├── HomePage.tsx             # Modern Medical Research Dashboard
│   │   ├── TestCatalogPage.tsx      # Multi-category Test Directory
│   │   ├── TestDetailPage.tsx       # 23-Section Comprehensive Test Profile
│   │   ├── CategoryPage.tsx         # Category Hierarchy Explorer
│   │   ├── TestComparePage.tsx      # Side-by-Side Test Comparison Engine
│   │   ├── PanelBuilderPage.tsx     # Custom Diagnostic Panel Builder
│   │   ├── ReportUploadPage.tsx     # Upload & Manual OCR Verification
│   │   ├── ReportAnalysisPage.tsx   # Detailed Lab Result Interpretation
│   │   ├── TrendDashboardPage.tsx   # Longitudinal Analyte Tracking Charts
│   │   ├── SourcesPage.tsx          # 5-Tier Verified Medical Sources Directory
│   │   ├── AdminDashboardPage.tsx   # Content Management & Audit Log Dashboard
│   │   ├── LoginPage.tsx            # Secure User Login
│   │   └── RegisterPage.tsx         # User Registration
│   ├── types/                       # Shared TypeScript Interfaces
│   │   ├── test.ts
│   │   ├── report.ts
│   │   └── source.ts
│   └── utils/                       # Helper Functions & Unit Conversion
│       ├── unitConverter.ts
│       ├── rangeEvaluator.ts
│       └── sanitize.ts
```

---

## 3. Frontend Route Map

| Path | View Component | Description | Access Level |
| :--- | :--- | :--- | :--- |
| `/` | `HomePage` | Medical Research Hub, Search, Upload CTA | Public |
| `/tests` | `TestCatalogPage` | Searchable Test Catalog (110+ Tests) | Public |
| `/tests/:slug` | `TestDetailPage` | 23-section complete test breakdown | Public |
| `/categories` | `CategoryExplorerPage` | 14 Diagnostic Category Cards | Public |
| `/categories/:slug` | `CategoryDetailPage` | Category-specific test lists | Public |
| `/compare` | `TestComparePage` | Side-by-side comparison engine | Public |
| `/panels` | `PanelBuilderPage` | Pre-built & Custom Diagnostic Panels | Public |
| `/upload` | `ReportUploadPage` | Report dropzone & OCR table verification | Public / Auth |
| `/reports` | `ReportsListPage` | Patient report history list | User Auth |
| `/reports/:id` | `ReportAnalysisPage` | Result analysis & non-diagnostic breakdown | User Auth |
| `/reports/:id/trends`| `TrendDashboardPage` | Interactive analyte trend charts | User Auth |
| `/sources` | `SourcesPage` | Verified Source Directory & Tiers | Public |
| `/admin` | `AdminDashboardPage` | Content CRUD, Source Verification, Audit Logs | Admin Auth |

---

## 4. State Management Architecture

- **Server State**: Managed via **TanStack Query (React Query v5)** for automatic caching, refetching, and optimistic updates.
- **Client App State**: Managed via **Zustand** (or Context API) for persistent upload state, active filters, and comparison basket.
- **Form State**: Managed via **React Hook Form** with **Zod** schema validation.

---

## 5. UI Component Aesthetics & Theme Tokens

```css
:root {
  --color-brand-50: #f0f9ff;
  --color-brand-500: #0284c7;
  --color-brand-900: #0c4a6e;
  
  --color-slate-900: #0f172a;
  --color-slate-800: #1e293b;
  --color-slate-100: #f1f5f9;
  
  --color-success-600: #059669; /* Normal Range */
  --color-warning-600: #d97706; /* Outside Range */
  --color-danger-600: #dc2626;  /* Critical Range */
  
  --font-sans: 'Inter', system-ui, -apple-system, sans-serif;
  --font-heading: 'Outfit', sans-serif;
}
```
