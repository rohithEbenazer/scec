# Grounded AI & RAG Architecture Specification

## 1. Executive Summary & AI Boundaries

The platform integrates a high-precision **Retrieval-Augmented Generation (RAG)** pipeline to answer user questions, explain complex medical terminology, and summarize laboratory results.

> [!CAUTION]
> **Strict Guardrails**: The LLM MUST NOT function as an independent source of medical truth. Every clinical response is synthesized strictly from retrieved database records and verified Tier 1–3 sources.

---

## 2. End-to-End RAG Pipeline Flow

```
[USER QUESTION / REPORT QUERY]
             │
             ▼
┌───────────────────────────┐
│ 1. Query Normalization &  │ ◄── Entity Detection (Regex, Fuzzy, Medical Aliases)
│    Medical Intent Parsing │
└────────────┬──────────────┘
             │
             ▼
┌───────────────────────────┐
│ 2. Hybrid Retrieval Engine│ ◄── Vector Similarity + MongoDB Text Index Search
└────────────┬──────────────┘
             │
             ▼
┌───────────────────────────┐
│ 3. Source Ranking & Triage│ ◄── Filter Tiers 1-3, Hashing Verification
└────────────┬──────────────┘
             │
             ▼
┌───────────────────────────┐
│ 4. Grounded Context Build │ ◄── Construct System Prompt with Verified Chunks Only
└────────────┬──────────────┘
             │
             ▼
┌───────────────────────────┐
│ 5. LLM Inference Layer    │ ◄── Generates Response with Markdown Citations
└────────────┬──────────────┘
             │
             ▼
┌───────────────────────────┐
│ 6. Medical Safety Interceptor ◄── Intercepts Diagnostic Claims & Emergency Symptoms
└────────────┬──────────────┘
             │
             ▼
[FINAL SAFE RESPONSE WITH CITATIONS]
```

---

## 3. Emergency Triage Detection

Before sending a prompt to the LLM, the input passes through a deterministic **Emergency Keyword Interceptor**.

### Critical Triggers
- Severe chest pain / tightness radiating to arm or jaw
- Sudden numbness, facial drooping, or hemiparesis (Stroke signs)
- Severe dyspnea / inability to breathe
- Anaphylaxis symptoms / acute throat swelling
- Lab values matching critical thresholds (e.g., Potassium > 6.5 mEq/L, Troponin I > 0.5 ng/mL, Platelets < 20,000 /µL)

### Automated Emergency Response Block
If triggered, the platform immediately prepends a high-priority alert:

> [!WARNING]
> **CRITICAL MEDICAL ALERT**: The reported symptoms or laboratory values represent a potential urgent medical situation. **Please seek emergency medical attention (call 911 or visit the nearest emergency department) immediately.** Do not wait for online analysis.

---

## 4. Prompt Engineering & Grounding Constraints

### System Prompt Template
```text
You are an educational medical information assistant for the Medical Test Analysis Platform.

CRITICAL CONSTRAINTS:
1. You MUST answer the user's question using ONLY the provided verified context chunks below.
2. DO NOT make any clinical diagnosis or claim that the patient has a specific disease.
3. DO NOT recommend changing or stopping medications.
4. Always state that laboratory results must be evaluated by a healthcare professional within the context of clinical history and physical examination.
5. Provide source citations for every key medical assertion using the provided source metadata.

[RETRIEVED VERIFIED CONTEXT]
{{retrieved_context_json}}

[USER QUERY]
{{user_query}}
```

---

## 5. Hallucination Prevention & Verification

1. **Source Citation Mapping**: Each generated sentence containing a medical fact is cross-referenced against the chunk list. Uncited assertions trigger a grounding error.
2. **Confidence Threshold**: If the retrieval engine returns a similarity confidence score below 0.70, the system responds: *"I don't have enough verified medical evidence from trusted sources to answer this specific question safely."*
3. **No Reference Range Fabrication**: The AI engine is strictly prohibited from generating default reference ranges when reading reports. It MUST use the range printed on the laboratory report.
