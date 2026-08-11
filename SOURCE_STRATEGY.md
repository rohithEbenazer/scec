# Medical Source Verification & Attribution Strategy

## 1. Executive Strategy & Medical Integrity

In an educational decision-support platform, information reliability is paramount. The **Source Strategy** governs how medical data is collected, verified, weighted, hashed, versioned, and cited.

Every clinical explanation, reference interval baseline, false positive/negative factor, and disease association displayed to users MUST be explicitly traceable to an authoritative source stored in the platform's database.

---

## 2. 5-Tier Source Reliability Hierarchy

Medical information is categorized into five distinct tiers. Only Tiers 1 through 3 are accepted for clinical claim grounding.

```
+-----------------------------------------------------------------------+
| TIER 1: Official International & Government Public Health Authorities |
| (CDC, WHO, NIH, MedlinePlus, FDA, NLM, NHS, EU Health Authorities)   |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| TIER 2: Major Academic Medical Centers & Professional Societies        |
| (Mayo Clinic, Cleveland Clinic, AACC, ADA, ATA, CAP, CLIA Labs)       |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| TIER 3: Peer-Reviewed Scientific Journals & Clinical Guidelines       |
| (NEJM, Lancet, JAMA, PubMed-Indexed Peer-Reviewed Literature)         |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| TIER 4: Reputable Medical Reference Portals                           |
| (UpToDate, WebMD/Medscape, Healthline Medical Review Board)           |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| TIER 5: General Websites & Unverified Web Content (EXCLUDED)          |
| (Personal Blogs, Non-Peer Reviewed Forums, General Social Media)       |
+-----------------------------------------------------------------------+
```

### Tier Descriptions & Weightings

| Tier | Category | Weight Factor | Acceptable For Clinical Claims | Example Organizations |
| :--- | :--- | :--- | :--- | :--- |
| **Tier 1** | Primary Health Authorities | `1.00` | YES (Gold Standard) | CDC, WHO, NIH, MedlinePlus, FDA, NLM |
| **Tier 2** | Academic & Professional Societies | `0.90` | YES | Mayo Clinic, Cleveland Clinic, AACC, ADA, ATA |
| **Tier 3** | Peer-Reviewed Publications | `0.85` | YES | NEJM, Lancet, JAMA, BMJ, PubMed |
| **Tier 4** | Commercial Reference Sites | `0.60` | Secondary Context Only | WebMD, Medscape, EMedicine |
| **Tier 5** | General / Unverified Content | `0.00` | STRICTLY REJECTED | Unverified blogs, forums, news outlets |

---

## 3. Source Collection & Verification Model

### 3.1 Database Document Schema: `Source`
```typescript
interface ISource {
  _id: Types.ObjectId;
  title: string;
  organization: string;
  url: string;
  sourceType: 'government' | 'academic' | 'society' | 'peer_reviewed' | 'reference' | 'laboratory';
  tier: 1 | 2 | 3 | 4 | 5;
  authorityLevel: number; // 0.0 to 1.0
  publicationDate?: Date;
  accessedDate: Date;
  lastVerified: Date;
  contentHash: string; // SHA-256 hash of scraped content chunk
  status: 'verified' | 'outdated' | 'disputed' | 'deprecated';
  relatedTests: Types.ObjectId[]; // Links to Test IDs
  claimsSupported: string[]; // List of specific claim strings
  version: number;
}
```

### 3.2 Content Hashing & Change Detection
- **SHA-256 Content Fingerprinting**: When a source page is ingested, its textual body is cleaned, normalized, and hashed using SHA-256.
- **Automated Staleness Checks**: Periodic background Cron jobs fetch source URLs every 30 days. If the hash changes, the source status changes to `needs_reverification` and an alert is logged for medical reviewers.

---

## 4. Citation & Attribution Format

When medical information or AI-generated RAG answers are presented to the user, citations are rendered in a standardized, transparent block:

```markdown
---
### 📚 Verified Source Attribution

- **Organization**: U.S. National Library of Medicine (MedlinePlus / NIH)
- **Title**: Complete Blood Count (CBC) Test Overview
- **Verification Status**: ✅ Verified Tier 1 Source (Last Checked: August 2026)
- **Reference Link**: [Official MedlinePlus Documentation](https://medlinePlus.gov/lab-tests/complete-blood-count-cbc/)
---
```

---

## 5. Conflict Resolution Protocol

When two authoritative sources provide conflicting information (e.g., varying dietary guidelines or diagnostic cut-offs):

1. **Preserve Both Claims**: Neither claim is deleted automatically.
2. **Tier-Based Preference**: Prefer the higher-tier source (e.g., Tier 1 CDC over Tier 3 study).
3. **Clinical Context Annotation**: Annotate the entity with explicit conflict context (e.g., *"ADA guidelines recommend HbA1c threshold of 6.5%, whereas certain international guidelines evaluate fasting glucose context"*).
4. **Audit Log Recording**: Record the resolution rationale in `auditLogs` signed by a medical reviewer.
