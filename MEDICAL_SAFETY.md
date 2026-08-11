# Medical Safety & Non-Diagnostic Guardrails Specification

## 1. Core Clinical Safety Principles

The **Medical Test Analysis Platform** is an educational research and decision-support tool. It MUST operate with extreme safety to prevent patient harm, medical misinterpretation, or unauthorized clinical decision-making.

---

## 2. Six Mandatory Safety Directives

### 1. Mandatory Legal Disclaimer Display
Every page, report interpretation, search result, and AI chat output MUST display a prominent medical disclaimer:

> [!IMPORTANT]
> **Educational & Decision Support Information Only**: This platform is designed solely for educational research and decision support. It does not provide medical diagnoses, treatment plans, or clinical recommendations. Laboratory results must always be interpreted by a qualified healthcare professional in light of clinical history, physical examination, and complementary diagnostics.

---

### 2. Lab-Specific Reference Range Boundary
- Generic population reference ranges MUST NEVER override the reference range printed on the patient's actual laboratory report.
- Analytical methods, reagent kits, and local population baselines vary significantly between diagnostic laboratories. The system MUST evaluate results strictly against the report's provided interval.

---

### 3. Non-Diagnostic Phrasing Enforcement
The system's NLP and RAG text generators are constrained by strict phrase substitution rules:

| Prohibited Clinical Phrase | Required Safe Alternative |
| :--- | :--- |
| ❌ *"You have Diabetes."* | ✅ *"This fasting glucose value is above the laboratory's indicated reference range, which is commonly evaluated for metabolic or glycemic conditions."* |
| ❌ *"This proves you have Kidney Failure."* | ✅ *"An elevated serum creatinine may reflect altered kidney filtration capacity and warrants clinical evaluation."* |
| ❌ *"You must start taking statins."* | ✅ *"Discuss these lipid results and overall cardiovascular risk factors with your healthcare provider."* |
| ❌ *"Stop taking your medication immediately."* | ✅ *"Never alter prescribed medications without consulting your prescribing physician."* |

---

### 4. False Positive & False Negative Warnings
For every test interpretation, the platform MUST list recognized confounding factors:
- **False Positive Drivers**: Dietary factors, acute exercise, dehydration, cross-reacting immunoglobulins, heterophile antibodies.
- **False Negative Drivers**: Early window period (infections), high-dose biotin interference, dilute urine specimen, hemolysis.

---

### 5. Deterministic Emergency Alert System
If a quantitative result crosses an established critical threshold (e.g., Potassium < 2.5 or > 6.5 mEq/L, Troponin I > 0.5 ng/mL, Platelets < 20,000 /µL), an immediate urgent alert is rendered:

```markdown
> [!CAUTION]
> ⚠️ **POTENTIALLY CRITICAL VALUE DETECTED**: This value is flagged as critical based on established clinical alert thresholds. Please contact your healthcare provider or seek urgent medical evaluation promptly.
```

---

### 6. Grounding & Zero-Fabrication Rule
If a test or laboratory result lacks sufficient verified Tier 1–3 source backing, the engine MUST output:

*"Insufficient verified medical data is available to interpret this specific result safely."*
