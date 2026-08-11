# SCEC — Production Hospital Platform Improvement Specification

**Project:** SCEC
**Architecture:** MERN + AI
**Target:** Production-grade Hospital Information & Clinical Support Platform
**Status:** Development → Production Roadmap
**Version:** 1.0

---

## 1. Project Vision

SCEC should evolve from a medical-test AI application into a production-grade hospital platform.

The core principle is:

> **Hospital workflows and deterministic clinical rules remain the source of truth. AI provides controlled clinical-support functionality and must never independently make diagnoses, prescribe treatment, or replace qualified healthcare professionals.**

### Target platform

```text
Patient Portal
      │
Doctor Portal
      │
Staff Portal
      │
Admin Portal
      │
      ▼
Hospital Core
      │
      ├── Patient Management
      ├── Appointment
      ├── OPD
      ├── IPD
      ├── Emergency
      ├── EMR
      ├── Laboratory
      ├── Radiology
      ├── Pharmacy
      ├── Inventory
      ├── Billing
      ├── Insurance
      ├── Bed Management
      └── Notifications
             │
             ▼
       Clinical AI Layer
             │
             ├── Lab Explanation
             ├── Document Extraction
             ├── Clinical Summarization
             ├── RAG
             └── Doctor AI Assistant
```

---

## 2. Core Engineering Principle

The platform must follow:

```text
                 DATA
                   │
                   ▼
           DETERMINISTIC RULES
                   │
                   ▼
             CLINICAL WORKFLOW
                   │
                   ▼
               AI SUPPORT
                   │
                   ▼
             HUMAN REVIEW
                   │
                   ▼
             FINAL ACTION
```

Not:

```text
Patient → AI → Diagnosis
```
